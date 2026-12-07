import { cn } from './cn'

interface ISkeletonProps {
  className?: string
}

export function Skeleton({ className }: ISkeletonProps) {
  return <span aria-hidden="true" className={cn('nh-skeleton block rounded-chip', className)} />
}
