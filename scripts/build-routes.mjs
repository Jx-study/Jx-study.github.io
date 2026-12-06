// 把 Strava 匯出的 GPX 轉成 MOVE 頁首背景用的路線形狀
// 用法：node scripts/build-routes.mjs [GPX 檔或資料夾] [--out 輸出路徑]
// 只輸出正規化到 0–100 的相對座標，不含經緯度、時間、心率
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { basename, join, extname } from 'node:path'

const TRIM_M = 300 // 起訖點各裁掉的距離，避免暴露住處
const MIN_M = 1500 // 裁切後太短的路線跳過
const MAX_POINTS = 120 // 每條路線的點數上限
const BOX = 100 // 輸出座標範圍

const TYPE_MAP = { running: 'run', cycling: 'ride' }

const args = process.argv.slice(2)
const outIndex = args.indexOf('--out')
const out = outIndex >= 0 ? args[outIndex + 1] : 'src/data/routes.json'
const input = args.find((a, i) => !a.startsWith('--') && (outIndex < 0 || i !== outIndex + 1)) ?? 'gpx'

function listGpx(path) {
  if (statSync(path).isFile()) return [path]
  return readdirSync(path)
    .filter((f) => extname(f).toLowerCase() === '.gpx')
    .sort()
    .map((f) => join(path, f))
}

// 沒有 <type> 的檔案（例如 Zepp 匯出）從活動名稱或檔名判斷
function guessType(xml, file) {
  const name = (xml.match(/<name>(?:<!\[CDATA\[)?([^<\]]+)/)?.[1] ?? '') + ' ' + basename(file)
  if (/騎|骑|ride|cycling/i.test(name)) return 'cycling'
  if (/跑|run/i.test(name)) return 'running'
  return undefined
}

function parse(xml, file) {
  const type = xml.match(/<type>([^<]+)<\/type>/)?.[1].trim().toLowerCase() ?? guessType(xml, file)
  const pts = []
  for (const m of xml.matchAll(/<trkpt\s+lat="([-\d.]+)"\s+lon="([-\d.]+)"/g)) {
    pts.push([Number(m[1]), Number(m[2])])
  }
  return { type, pts }
}

// 等距投影成公尺，y 朝下對齊 SVG
function project(pts) {
  const lat0 = pts.reduce((s, p) => s + p[0], 0) / pts.length
  const lon0 = pts.reduce((s, p) => s + p[1], 0) / pts.length
  const kx = 111320 * Math.cos((lat0 * Math.PI) / 180)
  return pts.map(([lat, lon]) => [(lon - lon0) * kx, -(lat - lat0) * 110540])
}

// 去掉靜止時重複的點，回傳點與累積距離
function dedupe(pts) {
  const kept = [pts[0]]
  const dist = [0]
  for (const p of pts.slice(1)) {
    const q = kept[kept.length - 1]
    const d = Math.hypot(p[0] - q[0], p[1] - q[1])
    if (d < 1) continue
    kept.push(p)
    dist.push(dist[dist.length - 1] + d)
  }
  return { pts: kept, dist }
}

function trim({ pts, dist }) {
  const total = dist[dist.length - 1]
  if (total - 2 * TRIM_M < MIN_M) return null
  return pts.filter((_, i) => dist[i] >= TRIM_M && dist[i] <= total - TRIM_M)
}

function segDist(p, a, b) {
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  const len = dx * dx + dy * dy
  const t = len ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / len)) : 0
  return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy)
}

// Douglas-Peucker，用堆疊避免長路線遞迴過深
function simplify(pts, tol) {
  const keep = new Uint8Array(pts.length)
  keep[0] = keep[pts.length - 1] = 1
  const stack = [[0, pts.length - 1]]
  while (stack.length) {
    const [s, e] = stack.pop()
    let max = 0
    let idx = -1
    for (let i = s + 1; i < e; i++) {
      const d = segDist(pts[i], pts[s], pts[e])
      if (d > max) {
        max = d
        idx = i
      }
    }
    if (max > tol) {
      keep[idx] = 1
      stack.push([s, idx], [idx, e])
    }
  }
  return pts.filter((_, i) => keep[i])
}

// 長邊縮放到 BOX 並置中
function normalize(pts) {
  const xs = pts.map((p) => p[0])
  const ys = pts.map((p) => p[1])
  const minX = Math.min(...xs)
  const minY = Math.min(...ys)
  const w = Math.max(...xs) - minX
  const h = Math.max(...ys) - minY
  const s = BOX / Math.max(w, h)
  const ox = (BOX - w * s) / 2
  const oy = (BOX - h * s) / 2
  return pts.map(([x, y]) => [ox + (x - minX) * s, oy + (y - minY) * s])
}

function toPath(pts) {
  return 'M' + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')
}

const routes = []
for (const file of listGpx(input)) {
  const { type, pts } = parse(readFileSync(file, 'utf8'), file)
  const kind = TYPE_MAP[type]
  if (!kind || pts.length < 2) {
    console.warn(`略過 ${file}：類型 ${type ?? '未知'}`)
    continue
  }
  const trimmed = trim(dedupe(project(pts)))
  if (!trimmed) {
    console.warn(`略過 ${file}：裁切後太短`)
    continue
  }
  const xs = trimmed.map((p) => p[0])
  const ys = trimmed.map((p) => p[1])
  const diag = Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys))

  // 容差從對角線的 0.2% 起跳，點數超過上限就加倍
  let tol = diag * 0.002
  let simple = simplify(trimmed, tol)
  while (simple.length > MAX_POINTS) {
    tol *= 2
    simple = simplify(trimmed, tol)
  }
  const d = toPath(normalize(simple))
  if (routes.some((r) => r.d === d)) {
    console.warn(`略過 ${file}：與前面的路線重複`)
    continue
  }
  routes.push({ type: kind, d })
}

writeFileSync(out, JSON.stringify({ routes }, null, 2) + '\n')
console.log(`輸出 ${routes.length} 條路線到 ${out}`)
