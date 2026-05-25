'use client'

import { motion } from 'framer-motion'
import { Check, Edit2, FileText, Palette, Download, Lock } from 'lucide-react'

const features = [
  {
    icon: Edit2,
    title: 'Easy to Use Editor',
    description: 'Intuitive drag-and-drop interface with live preview. Build your resume in minutes, not hours.',
  },
  {
    icon: Palette,
    title: 'Customizable Templates',
    description: 'Choose from 5 professionally-designed templates and customize colors, fonts, and spacing.',
  },
  {
    icon: FileText,
    title: 'Multiple Formats',
    description: 'Export your resume as PDF or share a link. Perfect for emails, job applications, and portfolios.',
  },
  {
    icon: Lock,
    title: 'Secure & Private',
    description: 'Your data is encrypted and stored securely. Only you can access your resume.',
  },
  {
    icon: Download,
    title: 'One-Click Export',
    description: 'Download your resume as a beautifully formatted PDF in seconds.',
  },
  {
    icon: Check,
    title: 'ATS-Optimized',
    description: 'All templates are optimized for Applicant Tracking Systems to pass through filters.',
  },
]

export function Features() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="features" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Everything You Need
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Powerful features designed to help you create the perfect resume
          </p>
        </motion.div>

        {/* Features grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                className="relative overflow-hidden p-6 rounded-3xl border border-slate-800 bg-slate-900/50 hover:border-primary/50 transition-all duration-300 group"
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 160, damping: 18 }}
              >
                <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/10 blur-2xl opacity-70" />
                <div className="pointer-events-none absolute left-6 top-1/2 h-16 w-16 rounded-full border border-primary/20" />
                <div className="relative z-10">
                  <motion.div
                    className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors"
                    whileHover={{ rotate: 15 }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                  >
                    <Icon className="w-6 h-6 text-primary" />
                  </motion.div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
