import type { ReactNode } from 'react'

import { cn } from './cn'
import { SurfaceTone } from './ui.interfaces'

interface ISurfaceProps {
  children: ReactNode
  tone?: SurfaceTone
  className?: string
}

const TONE_CLASSES: Record<SurfaceTone, string> = {
  [SurfaceTone.Outlined]: 'border-hair bg-white',
  [SurfaceTone.Sunk]: 'border-transparent bg-sunk',
}

export function Surface({ children, tone = SurfaceTone.Outlined, className }: ISurfaceProps) {
  return <div className={cn('rounded-box border', TONE_CLASSES[tone], className)}>{children}</div>
}
