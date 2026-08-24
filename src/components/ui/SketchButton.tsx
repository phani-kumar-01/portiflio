import { motion } from 'framer-motion'
import React from 'react'

interface SketchButtonProps {
  children: React.ReactNode
  variant?: 'default' | 'primary' | 'yellow'
  href?: string
  onClick?: () => void
  target?: string
  rel?: string
  type?: 'button' | 'submit'
  className?: string
  style?: React.CSSProperties
}

export function SketchButton({
  children,
  variant = 'default',
  href,
  onClick,
  target,
  rel,
  type = 'button',
  className = '',
  style,
}: SketchButtonProps) {
  const variantClass = {
    default: 'sketch-btn',
    primary: 'sketch-btn sketch-btn-primary',
    yellow: 'sketch-btn sketch-btn-yellow',
  }[variant]

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        className={`${variantClass} ${className}`}
        style={style}
        whileHover={{ y: -3, x: -1, boxShadow: '5px 5px 0px #1a1a1a' }}
        whileTap={{ y: 0, x: 0, boxShadow: '2px 2px 0px #1a1a1a' }}
        transition={{ duration: 0.15 }}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={`${variantClass} ${className}`}
      style={{ border: 'none', ...style }}
      whileHover={{ y: -3, x: -1, boxShadow: '5px 5px 0px #1a1a1a' }}
      whileTap={{ y: 0, x: 0, boxShadow: '2px 2px 0px #1a1a1a' }}
      transition={{ duration: 0.15 }}
    >
      {children}
    </motion.button>
  )
}
