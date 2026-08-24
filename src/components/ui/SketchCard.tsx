import { motion } from 'framer-motion'
import React from 'react'

interface SketchCardProps {
  children: React.ReactNode
  rotate?: number        // subtle rotation in deg, e.g. -0.5
  className?: string
  style?: React.CSSProperties
  hover?: boolean        // enable lift-on-hover
  paper?: boolean        // use paper bg instead of white
  shadow?: 'sm' | 'md' | 'lg' | 'none'
  onClick?: () => void
  padding?: string
}

export function SketchCard({
  children,
  rotate = 0,
  className = '',
  style,
  hover = true,
  paper = false,
  shadow = 'sm',
  onClick,
  padding,
}: SketchCardProps) {
  const shadowMap = {
    sm: '3px 3px 0px #1a1a1a',
    md: '5px 5px 0px #1a1a1a',
    lg: '7px 7px 0px #1a1a1a',
    none: 'none',
  }

  return (
    <motion.div
      onClick={onClick}
      initial={false}
      animate={{ rotate }}
      whileHover={
        hover
          ? {
              y: -4,
              x: 1,
              rotate: rotate * 0.25,
              boxShadow: '6px 6px 0px #1a1a1a',
            }
          : undefined
      }
      transition={{ duration: 0.18 }}
      style={{
        background: paper ? 'var(--paper)' : 'var(--white)',
        border: 'var(--border-thin)',
        boxShadow: shadowMap[shadow],
        borderRadius: '3px',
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
