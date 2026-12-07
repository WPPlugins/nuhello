import type { InputHTMLAttributes } from 'react'

import { cn } from './cn'

type IFieldProps = InputHTMLAttributes<HTMLInputElement>

export function Field({ className, ...props }: IFieldProps) {
  return (
    <input
      className={cn(
        'h-10 w-full rounded-control border border-hair bg-white px-3.5 text-sm text-ink',
        'placeholder:text-faint',
        className,
      )}
      {...props}
    />
  )
}
