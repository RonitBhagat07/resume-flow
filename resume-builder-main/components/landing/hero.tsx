'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import Link from 'next/link'
import { useState, type MouseEvent } from 'react'

export function Hero() {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 })
  const [cursor, setCursor] = useState({ x: 50, y: 50, active: false })

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    const px = (x / rect.width - 0.5) * 2
    const py = (y / rect.height - 0.5) * 2
    const rotateY = px * 12
    const rotateX = -py * 8

    setTilt({ rotateX, rotateY })
    setCursor({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      active: true,
    })
  }

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 })
    setCursor({ x: 50, y: 50, active: false })
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-linear-to-b from-slate-900 via-background to-background pt-20">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary opacity-20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-secondary opacity-20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 transition-all duration-300"
          style={{
            background: cursor.active
              ? `radial-gradient(circle at ${cursor.x}% ${cursor.y}%, rgba(255,255,255,0) 0%, rgba(255,255,255,0) 14%, rgba(15,23,42,0.9) 20%, rgba(15,23,42,0.98) 42%)`
              : 'rgba(15,23,42,0.96)',
          }}
        />
      </div>

      <motion.div
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div
          className="transform-gpu transition-transform duration-300 ease-out"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            transform: `perspective(1200px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
            transformStyle: 'preserve-3d',
          }}
        >
        {/* Badge */}
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-primary/30 mb-8"
          variants={itemVariants}
        >
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm text-primary">Professional Resume Building Made Easy</span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6"
          variants={itemVariants}
        >
          <span className="bg-linear-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Build Your Perfect Resume
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed"
          variants={itemVariants}
        >
          Create a stunning, ATS-friendly resume in minutes. Choose from professional templates, customize colors and fonts, and download as PDF instantly.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          variants={itemVariants}
        >
          <Link
            href="/auth/sign-up"
            className="group relative px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 flex items-center gap-2"
          >
            Get Started Free
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="#features"
            className="px-8 py-4 border border-primary/50 text-primary font-semibold rounded-lg hover:bg-primary/10 transition-colors duration-300"
          >
            Learn More
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-3 gap-8 mt-16 pt-16 border-t border-slate-800"
          variants={itemVariants}
        >
          {[
            { value: '10K+', label: 'Resumes Created' },
            { value: '5', label: 'Premium Templates' },
            { value: '100%', label: 'ATS-Friendly' },
          ].map((stat, i) => (
            <div key={i}>
              <p className="text-3xl font-bold text-primary mb-2">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
