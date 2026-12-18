import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'solid' | 'outline' | 'inverse' | 'ghost'
type Size = 'md' | 'lg'

interface BaseProps {
  children: ReactNode
  variant?: Variant
  size?: Size
  className?: string
  icon?: ReactNode
}

const variants: Record<Variant, string> = {
  solid: 'pill-solid',
  outline: 'pill-outline',
  inverse: 'pill-inverse',
  ghost: 'pill-ghost',
}

const sizes: Record<Size, string> = {
  md: 'pill-md',
  lg: 'pill-lg',
}

const base = 'pill transition-all duration-200 ease-smooth'

export function Button({
  children,
  variant = 'solid',
  size = 'md',
  className = '',
  icon,
  ...rest
}: BaseProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...rest}>
      {children}
      {icon}
    </button>
  )
}

export function ButtonLink({
  to,
  children,
  variant = 'solid',
  size = 'md',
  className = '',
  icon,
  external = false,
}: BaseProps & { to: string; external?: boolean }) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`

  if (external) {
    return (
      <a href={to} className={classes} target="_blank" rel="noopener noreferrer">
        {children}
        {icon}
      </a>
    )
  }

  return (
    <Link to={to} className={classes}>
      {children}
      {icon}
    </Link>
  )
}
