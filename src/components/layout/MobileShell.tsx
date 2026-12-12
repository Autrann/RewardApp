import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface MobileShellProps {
  children: ReactNode
  className?: string
}

export function MobileShell({ children, className }: MobileShellProps) {
  return (
    <div className="min-h-dvh w-full bg-obsidian text-ink-primary flex justify-center">
      <div
        className={cn(
          'relative flex flex-col w-full min-h-dvh bg-obsidian',
          'sm:max-w-[430px] sm:border-x sm:border-hairline',
          'pt-safe pb-safe pl-safe pr-safe',
          className,
        )}
      >
        {children}
      </div>
    </div>
  )
}
