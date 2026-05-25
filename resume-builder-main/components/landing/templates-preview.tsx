'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const templates = [
  {
    id: 'modern',
    name: 'Modern',
    description: 'Clean and professional with a modern aesthetic',
    colors: ['#3b82f6', '#0f172a'],
    previewLines: [
      'Sophia Carter',
      'Product Designer',
      'Lead UX at Atlas',
      'Figma · React · Motion',
    ],
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Minimalist design with focus on content',
    colors: ['#64748b', '#0f172a'],
    previewLines: [
      'Elliot Moore',
      'Marketing Manager',
      'NYU Graduate',
      'Content strategy · Copywriting',
    ],
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'Stands out with creative layout',
    colors: ['#8b5cf6', '#0f172a'],
    previewLines: [
      'Aria Lee',
      'Creative Strategist',
      'Brand campaigns for startups',
      'Storytelling · Visual design',
    ],
  },
  {
    id: 'executive',
    name: 'Executive',
    description: 'Professional executive-level design',
    colors: ['#ec4899', '#0f172a'],
    previewLines: [
      'Nathan King',
      'Operations Director',
      'Growth strategy leader',
      'Board-level planning · KPIs',
    ],
  },
  {
    id: 'technical',
    name: 'Technical',
    description: 'Perfect for developers and tech roles',
    colors: ['#06b6d4', '#0f172a'],
    previewLines: [
      'Alex Patel',
      'Full-stack Engineer',
      'Built scalable APIs',
      'React · Node · AWS · Docker',
    ],
  },
]

export function TemplatesPreview() {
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
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-background to-slate-900">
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
            Professional Templates
          </h2>
          <p className="text-xl text-muted-foreground">
            Choose from our collection of carefully designed templates
          </p>
        </motion.div>

        {/* Templates grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {templates.map((template) => (
            <motion.div
              key={template.id}
              className="group cursor-pointer"
              variants={itemVariants}
              whileHover={{ y: -8 }}
            >
              <div className="rounded-lg overflow-hidden border border-slate-800 bg-slate-900/50 hover:border-primary/50 transition-all duration-300 p-4">
                {/* Template preview */}
                <div className="w-full h-48 bg-linear-to-br from-slate-800 to-slate-900 rounded-md mb-4 flex items-center justify-center relative overflow-hidden">
                  {/* Animated gradient background */}
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      background: `linear-gradient(135deg, ${template.colors[0]} 0%, ${template.colors[1]} 100%)`,
                    }}
                  />
                  {/* Mock resume content */}
                  <div className="relative z-10 w-full h-full p-3 text-[10px] text-white flex flex-col justify-between">
                    <div className="space-y-1">
                      <p className="truncate uppercase tracking-[0.18em] opacity-80 text-[9px]">
                        {template.previewLines[0]}
                      </p>
                      <p className="truncate font-semibold text-[11px]">
                        {template.previewLines[1]}
                      </p>
                      <p className="truncate opacity-75 text-[9px]">
                        {template.previewLines[2]}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="truncate opacity-60 text-[8.5px]">
                        {template.previewLines[3]}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Template info */}
                <h3 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
                  {template.name}
                </h3>
                <p className="text-sm text-muted-foreground">{template.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
