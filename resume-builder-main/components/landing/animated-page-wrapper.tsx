'use client'

import { motion } from 'framer-motion'
import { ReactNode, useState, type MouseEvent } from 'react'

export function AnimatedPageWrapper({ children }: { children: ReactNode }) {
  const [pageState, setPageState] = useState({ x: 50, y: 50, rotateX: 0, rotateY: 0, active: false })

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    const px = (x / rect.width - 0.5) * 2
    const py = (y / rect.height - 0.5) * 2

    setPageState({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      rotateX: -py * 4,
      rotateY: px * 4,
      active: true,
    })
  }

  const handleMouseLeave = () => {
    setPageState({ x: 50, y: 50, rotateX: 0, rotateY: 0, active: false })
  }

  return (
    <div
      className="relative overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="pointer-events-none absolute inset-0 bg-slate-950/90" />

      <motion.div
        className="pointer-events-none absolute inset-0"
        animate={{
          x: pageState.rotateY * -2,
          y: pageState.rotateX * 2,
          opacity: pageState.active ? 1 : 0.5,
        }}
        transition={{ ease: 'easeOut', duration: 0.4 }}
      >
        <div className="absolute left-10 top-20 w-72 h-72 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute right-16 bottom-14 w-64 h-64 rounded-full bg-secondary/20 blur-3xl" />
        <div className="absolute left-1/2 top-1/3 -translate-x-1/2 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />
      </motion.div>

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at ${pageState.x}% ${pageState.y}%, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.03) 18%, rgba(15,23,42,0.96) 40%, rgba(15,23,42,1) 100%)`,
          mixBlendMode: 'screen',
          opacity: pageState.active ? 1 : 0,
          transition: 'opacity 0.4s ease-out',
        }}
      />

      <motion.div
        className="relative z-10"
        animate={{
          rotateX: pageState.rotateX,
          rotateY: pageState.rotateY,
          scale: pageState.active ? 1.008 : 1,
        }}
        transition={{ ease: 'easeOut', duration: 0.3 }}
        style={{ transformStyle: 'preserve-3d', perspective: 1400 }}
      >
        {children}
      </motion.div>
    </div>
  )
}
