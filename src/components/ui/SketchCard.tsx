import { motion } from 'framer-motion'
import React from 'react'

interface SketchCardProps {
  children: React.ReactNode
  rotate?: number        // ignored in Swiss instrument layout, kept for API compat
  className?: string
  style?: React.CSSProperties
  hover?: boolean        // enable border/lift on hover
  paper?: boolean        // use secondary surface bg
  shadow?: 'sm' | 'md' | 'lg' | 'none'
  onClick?: () => void
  padding?: string
}

export function SketchCard({
  children,
  className = '',
  style,
  hover = true,
  paper = false,
  onClick,
  padding,
}: SketchCardProps) {
  return (
    <motion.div
      onClick={onClick}
      initial={false}
      whileHover={
        hover
          ? {
              y: -3,
              borderColor: 'rgba(255, 0, 0, 0.55)',
            }
          : undefined
      }
      transition={{ duration: 0.18, ease: 'easeOut' }}
      style={{
        background: paper ? 'var(--surface-2)' : 'var(--surface)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        borderRadius: '6px',
        position: 'relative',
        padding: padding ?? undefined,
        cursor: onClick ? 'pointer' : 'default',
        ...style,
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
