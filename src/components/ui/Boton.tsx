import { cn } from '@/lib/utils'
import { ButtonHTMLAttributes, forwardRef } from 'react'

interface BotonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: 'primario' | 'secundario' | 'outline' | 'fantasma'
  tamano?: 'sm' | 'md' | 'lg'
  cargando?: boolean
}

const Boton = forwardRef<HTMLButtonElement, BotonProps>(
  ({ variante = 'primario', tamano = 'md', cargando, className, children, disabled, ...props }, ref) => {
    const base = 'inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed'

    const variantes = {
      primario: 'bg-blue-600 text-white hover:bg-blue-700 active:scale-[0.98]',
      secundario: 'bg-gray-900 text-white hover:bg-gray-800 active:scale-[0.98]',
      outline: 'border border-gray-300 text-gray-700 hover:bg-gray-50 active:scale-[0.98]',
      fantasma: 'text-gray-600 hover:bg-gray-100 active:scale-[0.98]',
    }

    const tamanos = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-4 py-2.5 text-sm',
      lg: 'px-6 py-3.5 text-base',
    }

    return (
      <button
        ref={ref}
        disabled={disabled || cargando}
        className={cn(base, variantes[variante], tamanos[tamano], className)}
        {...props}
      >
        {cargando ? (
          <>
            <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
            Cargando...
          </>
        ) : children}
      </button>
    )
  }
)

Boton.displayName = 'Boton'
export default Boton