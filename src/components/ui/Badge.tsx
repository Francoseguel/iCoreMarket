import { cn } from '@/lib/utils'

interface BadgeProps {
  variante?: 'success' | 'danger' | 'warning' | 'info' | 'neutral'
  children: React.ReactNode
  className?: string
}

export default function Badge({ variante = 'neutral', children, className }: BadgeProps) {
  const variantes = {
    success: 'bg-green-100 text-green-800',
    danger: 'bg-red-100 text-red-800',
    warning: 'bg-amber-100 text-amber-800',
    info: 'bg-blue-100 text-blue-800',
    neutral: 'bg-gray-100 text-gray-700',
  }

  return (
    <span className={cn(
      'inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium',
      variantes[variante],
      className
    )}>
      {children}
    </span>
  )
}