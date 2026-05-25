'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { motion } from 'framer-motion'
import { Plus, Trash2, ChevronDown } from 'lucide-react'
import { toast } from 'react-hot-toast'

export function ResumeForm({ resume, onResumeChange, onTitleChange }: any) {
  const supabase = createClient()
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    personal: true,
    education: false,
    experience: false,
    skills: false,
  })

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const updatePersonalInfo = async (updates: any) => {
    try {
      const { error } = await supabase
        .from('resume_personal_info')
        .update(updates)
        .eq('id', resume.personal_info?.id)

      if (error) throw error
      onResumeChange({
        ...resume,
        personal_info: {
          ...resume.personal_info,
          ...updates,
        },
      })
      toast.success('Personal info updated')
    } catch (error) {
      toast.error('Failed to update personal info')
    }
  }

  const addEducation = async () => {
    try {
      const { data, error } = await supabase
        .from('resume_education')
        .insert([
          {
            resume_id: resume.id,
            school: 'School Name',
            degree: 'Degree',
            field_of_study: 'Field',
            order_index: resume.education?.length || 0,
          },
        ])
        .select()

      if (error) throw error
      if (data) {
        onResumeChange({
          ...resume,
          education: [...(resume.education || []), ...data],
        })
        toast.success('Education entry added')
      }
    } catch (error) {
      toast.error('Failed to add education')
    }
  }

  const deleteEducation = async (id: string) => {
    try {
      const { error } = await supabase
        .from('resume_education')
        .delete()
        .eq('id', id)

      if (error) throw error
      onResumeChange({
        ...resume,
        education: resume.education.filter((e: any) => e.id !== id),
      })
      toast.success('Education entry deleted')
    } catch (error) {
      toast.error('Failed to delete education')
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Resume Title */}
      <div>
        <label className="block text-sm font-semibold mb-2">Resume Title</label>
        <input
          type="text"
          defaultValue={resume.title}
          onBlur={(e) => onTitleChange(e.target.value)}
          className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-slate-900/50 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
        />
      </div>

      {/* Personal Information Section */}
      <motion.div
        className="border border-slate-800 rounded-lg overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <button
          onClick={() => toggleSection('personal')}
          className="w-full flex items-center justify-between p-4 bg-slate-900/50 hover:bg-slate-900 transition-colors"
        >
          <h3 className="font-semibold">Personal Information</h3>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${
              expandedSections.personal ? 'rotate-180' : ''
            }`}
          />
        </button>

        {expandedSections.personal && (
          <div className="p-4 border-t border-slate-800 space-y-4 bg-background">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  defaultValue={resume.personal_info?.full_name || ''}
                  onBlur={(e) =>
                    updatePersonalInfo({ full_name: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-slate-900/50 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/50"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Email
                </label>
                <input
                  type="email"
                  defaultValue={resume.personal_info?.email || ''}
                  onBlur={(e) => updatePersonalInfo({ email: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-slate-900/50 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/50"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  defaultValue={resume.personal_info?.phone || ''}
                  onBlur={(e) => updatePersonalInfo({ phone: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-slate-900/50 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/50"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Location
                </label>
                <input
                  type="text"
                  defaultValue={resume.personal_info?.location || ''}
                  onBlur={(e) =>
                    updatePersonalInfo({ location: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-slate-900/50 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/50"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Professional Summary
              </label>
              <textarea
                defaultValue={resume.personal_info?.summary || ''}
                onBlur={(e) => updatePersonalInfo({ summary: e.target.value })}
                rows={4}
                className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-slate-900/50 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/50 resize-none"
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Website
                </label>
                <input
                  type="url"
                  defaultValue={resume.personal_info?.website || ''}
                  onBlur={(e) => updatePersonalInfo({ website: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-slate-900/50 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/50 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">
                  LinkedIn
                </label>
                <input
                  type="url"
                  defaultValue={resume.personal_info?.linkedin || ''}
                  onBlur={(e) => updatePersonalInfo({ linkedin: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-slate-900/50 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/50 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">
                  GitHub
                </label>
                <input
                  type="url"
                  defaultValue={resume.personal_info?.github || ''}
                  onBlur={(e) => updatePersonalInfo({ github: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-slate-900/50 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/50 text-sm"
                />
              </div>
            </div>
          </div>
        )}
      </motion.div>

      {/* Education Section */}
      <motion.div
        className="border border-slate-800 rounded-lg overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <button
          onClick={() => toggleSection('education')}
          className="w-full flex items-center justify-between p-4 bg-slate-900/50 hover:bg-slate-900 transition-colors"
        >
          <h3 className="font-semibold">Education</h3>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${
              expandedSections.education ? 'rotate-180' : ''
            }`}
          />
        </button>

        {expandedSections.education && (
          <div className="p-4 border-t border-slate-800 space-y-4 bg-background">
            {resume.education && resume.education.length > 0 ? (
              resume.education.map((edu: any) => (
                <div key={edu.id} className="p-4 rounded-lg bg-slate-900/30 border border-slate-800">
                  <div className="flex justify-between mb-3">
                    <input
                      type="text"
                      defaultValue={edu.school}
                      placeholder="School/University"
                      className="flex-1 px-3 py-2 rounded-lg border border-slate-800 bg-slate-900/50 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/50 text-sm"
                    />
                    <button
                      onClick={() => deleteEducation(edu.id)}
                      className="ml-2 p-2 text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      defaultValue={edu.degree}
                      placeholder="Degree"
                      className="px-3 py-2 rounded-lg border border-slate-800 bg-slate-900/50 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/50 text-sm"
                    />
                    <input
                      type="text"
                      defaultValue={edu.field_of_study}
                      placeholder="Field of Study"
                      className="px-3 py-2 rounded-lg border border-slate-800 bg-slate-900/50 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/50 text-sm"
                    />
                  </div>
                </div>
              ))
            ) : (
              <p className="text-muted-foreground text-sm">
                No education entries yet
              </p>
            )}
            <button
              onClick={addEducation}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 border border-dashed border-slate-800 rounded-lg text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Education
            </button>
          </div>
        )}
      </motion.div>

      {/* Experience Section */}
      <motion.div
        className="border border-slate-800 rounded-lg overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <button
          onClick={() => toggleSection('experience')}
          className="w-full flex items-center justify-between p-4 bg-slate-900/50 hover:bg-slate-900 transition-colors"
        >
          <h3 className="font-semibold">Experience</h3>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${
              expandedSections.experience ? 'rotate-180' : ''
            }`}
          />
        </button>

        {expandedSections.experience && (
          <div className="p-4 border-t border-slate-800 space-y-4 bg-background">
            {resume.experience && resume.experience.length > 0 ? (
              resume.experience.map((exp: any) => (
                <div key={exp.id} className="p-4 rounded-lg bg-slate-900/30 border border-slate-800">
                  <div className="flex justify-between mb-3">
                    <input
                      type="text"
                      defaultValue={exp.company}
                      placeholder="Company"
                      className="flex-1 px-3 py-2 rounded-lg border border-slate-800 bg-slate-900/50 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/50 text-sm"
                    />
                    <button
                      onClick={() => deleteEducation(exp.id)}
                      className="ml-2 p-2 text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <input
                    type="text"
                    defaultValue={exp.position}
                    placeholder="Position"
                    className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-slate-900/50 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/50 text-sm mb-3"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      defaultValue={exp.location}
                      placeholder="Location"
                      className="px-3 py-2 rounded-lg border border-slate-800 bg-slate-900/50 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/50 text-sm"
                    />
                    <select className="px-3 py-2 rounded-lg border border-slate-800 bg-slate-900/50 text-foreground focus:outline-none focus:border-primary/50 text-sm">
                      <option>Full-time</option>
                      <option>Part-time</option>
                      <option>Contract</option>
                      <option>Freelance</option>
                    </select>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-muted-foreground text-sm">
                No experience entries yet
              </p>
            )}
            <button
              onClick={addEducation}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 border border-dashed border-slate-800 rounded-lg text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Experience
            </button>
          </div>
        )}
      </motion.div>

      {/* Customization Section */}
      <motion.div
        className="border border-slate-800 rounded-lg overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <button
          onClick={() => toggleSection('customization')}
          className="w-full flex items-center justify-between p-4 bg-slate-900/50 hover:bg-slate-900 transition-colors"
        >
          <h3 className="font-semibold">Customization</h3>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${
              expandedSections.customization ? 'rotate-180' : ''
            }`}
          />
        </button>

        {expandedSections.customization && (
          <div className="p-4 border-t border-slate-800 space-y-4 bg-background">
            <div>
              <label className="block text-sm font-semibold mb-3">
                Primary Color
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[
                  '#3b82f6',
                  '#8b5cf6',
                  '#ec4899',
                  '#06b6d4',
                  '#10b981',
                  '#f97316',
                  '#ef4444',
                  '#eab308',
                ].map((color) => (
                  <button
                    key={color}
                    onClick={() =>
                      updatePersonalInfo({
                        settings: {
                          ...resume.settings,
                          primary_color: color,
                        },
                      })
                    }
                    className={`w-10 h-10 rounded-lg border-2 transition-all ${
                      resume.settings?.primary_color === color
                        ? 'border-slate-200 ring-2 ring-primary'
                        : 'border-slate-800 hover:border-slate-600'
                    }`}
                    style={{ backgroundColor: color }}
                    title="Color"
                  />
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Font</label>
              <select className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-slate-900/50 text-foreground focus:outline-none focus:border-primary/50 transition-colors text-sm">
                <option>Geist (Default)</option>
                <option>Inter</option>
                <option>Playfair Display</option>
                <option>Poppins</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Spacing
              </label>
              <input
                type="range"
                min="0.8"
                max="1.5"
                step="0.1"
                defaultValue="1"
                className="w-full"
              />
              <p className="text-xs text-muted-foreground mt-1">Adjust section spacing</p>
            </div>
          </div>
        )}
      </motion.div>

      {/* Template selector */}
      <div>
        <label className="block text-sm font-semibold mb-2">Template</label>
        <select
          defaultValue={resume.template_id}
          className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-slate-900/50 text-foreground focus:outline-none focus:border-primary/50 transition-colors"
        >
          <option value="modern">Modern</option>
          <option value="minimal">Minimal</option>
          <option value="creative">Creative</option>
          <option value="executive">Executive</option>
          <option value="technical">Technical</option>
        </select>
      </div>
    </div>
  )
}
