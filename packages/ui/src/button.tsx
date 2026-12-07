import type { ButtonHTMLAttributes } from 'react'

import { cn } from './cn'
import { ButtonSize, ButtonVariant } from './ui.interfaces'

interface IButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'variant'> {
  variant?: ButtonVariant
  size?: ButtonSize
  isFullWidth?: boolean
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  [ButtonVariant.Primary]: 'bg-brand text-brand-foreground hover:bg-[#2F1745]',
  [ButtonVariant.Outline]: 'border-hair bg-white text-ink hover:bg-sunk',
  [ButtonVariant.Ghost]: 'bg-transparent font-medium text-muted hover:bg-sunk',
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  [ButtonSize.Medium]: 'h-10 rounded-control px-[18px] text-sm',
  [ButtonSize.Small]: 'h-8 rounded-control-sm px-3 text-[13px]',
}

export function Button({
  variant = ButtonVariant.Primary,
  size = ButtonSize.Medium,
  isFullWidth = false,
  className,
  type = 'button',
  ...props
}: IButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex flex-none items-center justify-center gap-2 whitespace-nowrap border border-transparent font-semibold transition-colors',
        'disabled:cursor-not-allowed disabled:opacity-45',
        SIZE_CLASSES[size],
        VARIANT_CLASSES[variant],
        isFullWidth && 'w-full',
        className,
      )}
      {...props}
    />
  )
}
