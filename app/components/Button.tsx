'use client'

import styles from './Button.module.css'
import { ReactNode } from 'react'

interface ButtonProps {
  children: ReactNode
  variant?: 'primary' | 'secondary'
  size?: 'normal' | 'large'
  onClick?: () => void
}

export default function Button({ 
  children, 
  variant = 'primary', 
  size = 'normal',
  onClick 
}: ButtonProps) {
  const className = [
    variant === 'primary' ? styles.button : styles.buttonSecondary,
    size === 'large' ? styles.buttonLarge : ''
  ].join(' ')

  return (
    <button className={className} onClick={onClick}>
      {children}
    </button>
  )
}
