'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { DashboardHeader } from '@/components/dashboard/header'
import { FileText, Trash2, Copy, Edit2 } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { toast } from 'react-hot-toast'

interface Resume {
  id: string
  title: string
  template_id: string
  created_at: string
  updated_at: string
}

export default function Dashboard() {
  const [resumes, setResumes] = useState<Resume[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isCreating, setIsCreating] = useState(false)
  const supabase = createClient()

  useEffect(() => {
    loadResumes()
  }, [])

  const loadResumes = async () => {
    try {
      setIsLoading(true)
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) return

      const { data, error } = await supabase
        .from('resumes')
        .select('*')
        .eq('user_id', user.id)
        .order('updated_at', { ascending: false })

      if (error) throw error
      setResumes(data || [])
    } catch (error) {
      toast.error('Failed to load resumes')
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  const createNewResume = async () => {
    try {
      setIsCreating(true)
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) return

      const { data, error } = await supabase
        .from('resumes')
        .insert([
          {
            user_id: user.id,
            title: 'Untitled Resume',
            template_id: 'modern',
          },
        ])
        .select()

      if (error) throw error

      if (data && data[0]) {
        toast.success('Resume created!')
        // Initialize personal info for the new resume
        await supabase.from('resume_personal_info').insert([
          {
            resume_id: data[0].id,
          },
        ])
        // Initialize settings
        await supabase.from('resume_settings').insert([
          {
            resume_id: data[0].id,
          },
        ])
        loadResumes()
      }
    } catch (error) {
      toast.error('Failed to create resume')
      console.error(error)
    } finally {
      setIsCreating(false)
    }
  }

  const duplicateResume = async (resume: Resume) => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) return

      const { data, error } = await supabase
        .from('resumes')
        .insert([
          {
            user_id: user.id,
            title: `${resume.title} (Copy)`,
            template_id: resume.template_id,
          },
        ])
        .select()

      if (error) throw error
      toast.success('Resume duplicated!')
      loadResumes()
    } catch (error) {
      toast.error('Failed to duplicate resume')
      console.error(error)
    }
  }

  const deleteResume = async (id: string) => {
    if (!confirm('Are you sure you want to delete this resume?')) return

    try {
      const { error } = await supabase.from('resumes').delete().eq('id', id)

      if (error) throw error
      toast.success('Resume deleted!')
      loadResumes()
    } catch (error) {
      toast.error('Failed to delete resume')
      console.error(error)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  }

  return (
    <>
      <DashboardHeader />
      <main className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Welcome section */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-2">My Resumes</h2>
            <p className="text-muted-foreground">
              Manage and create your professional resumes
            </p>
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center min-h-96">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary"></div>
            </div>
          ) : resumes.length === 0 ? (
            <motion.div
              className="text-center py-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <FileText className="w-16 h-16 mx-auto text-muted-foreground mb-4 opacity-50" />
              <h3 className="text-xl font-semibold mb-2">No resumes yet</h3>
              <p className="text-muted-foreground mb-6">
                Create your first resume to get started
              </p>
              <button
                onClick={createNewResume}
                disabled={isCreating}
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 disabled:opacity-50"
              >
                Create Resume
              </button>
            </motion.div>
          ) : (
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ staggerChildren: 0.1 }}
            >
              {resumes.map((resume) => (
                <motion.div
                  key={resume.id}
                  className="group rounded-xl border border-slate-800 bg-slate-900/50 hover:border-primary/50 transition-all duration-300 overflow-hidden"
                  whileHover={{ y: -4 }}
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <FileText className="w-6 h-6 text-primary" />
                      </div>
                    </div>

                    <h3 className="text-lg font-semibold mb-1 truncate">
                      {resume.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Updated {formatDate(resume.updated_at)}
                    </p>

                    {/* Action buttons */}
                    <div className="flex gap-2 pt-4 border-t border-slate-800">
                      <Link
                        href={`/dashboard/editor/${resume.id}`}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 bg-primary text-primary-foreground font-semibold rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 text-sm"
                      >
                        <Edit2 className="w-4 h-4" />
                        Edit
                      </Link>

                      <button
                        onClick={() => duplicateResume(resume)}
                        className="p-2 text-muted-foreground hover:text-foreground border border-slate-800 rounded-lg transition-colors duration-300"
                        title="Duplicate resume"
                      >
                        <Copy className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => deleteResume(resume.id)}
                        className="p-2 text-muted-foreground hover:text-destructive border border-slate-800 rounded-lg transition-colors duration-300"
                        title="Delete resume"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Create new resume card */}
              <motion.button
                onClick={createNewResume}
                disabled={isCreating}
                className="rounded-xl border-2 border-dashed border-slate-800 bg-slate-900/25 hover:border-primary/50 hover:bg-slate-900/50 transition-all duration-300 p-6 flex flex-col items-center justify-center min-h-80 group disabled:opacity-50"
                whileHover={{ y: -4 }}
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Plus className="w-6 h-6 text-primary" />
                </div>
                <span className="font-semibold">New Resume</span>
                <span className="text-xs text-muted-foreground mt-1">
                  {isCreating ? 'Creating...' : 'Click to start'}
                </span>
              </motion.button>
            </motion.div>
          )}
        </div>
      </main>
    </>
  )
}

import { Plus } from 'lucide-react'
