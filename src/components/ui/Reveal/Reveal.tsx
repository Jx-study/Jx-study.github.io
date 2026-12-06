import type { ElementType, ReactNode } from 'react'
import { revealDelay } from '@/data'

interface RevealProps {
  children: ReactNode
  index?: number // 同組序號，用來錯開延遲
  as?: ElementType
  className?: string
}

// 只標 data-reveal，時機在 useReveal
export default function Reveal({ children, index = 0, as: Tag = 'div', className }: RevealProps) {
  return (
    <Tag className={className} data-reveal data-reveal-delay={revealDelay(index)}>
      {children}
    </Tag>
  )
}
