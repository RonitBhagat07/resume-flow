'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useParams, useRouter } from 'next/navigation'
import { DashboardHeader } from '@/components/dashboard/header'
import { ResumeForm } from '@/components/editor/resume-form'
import { ResumePreview } from '@/components/editor/resume-preview'
import { exportResumeToPDF } from '@/lib/pdf-export'
import { ErrorBoundary } from '@/components/error-boundary'
import { toast } from 'react-hot-toast'
import { Download } from 'lucide-react'

interface ResumeData {
  id: string
  title: string
  template_id: string
  personal_info?: any
  education?: any[]
  experience?: any[]
  skills?: any[]
  projects?: any[]
  languages?: any[]
  certifications?: any[]
  settings?: any
}

export default function ResumeEditor() {
  const params = useParams()
  const router = useRouter()
  const resumeId = params.id as string
  const supabase = createClient()

  const [resume, setResume] = useState<ResumeData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    loadResume()
  }, [resumeId])

  const loadResume = async () => {
    try {
      setIsLoading(true)
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        router.push('/auth/login')
        return
      }

      // Load resume
      const { data: resumeData, error: resumeError } = await supabase
        .from('resumes')
        .select('*')
        .eq('id', resumeId)
        .eq('user_id', user.id)
        .single()

      if (resumeError) throw resumeError

      // Load personal info
      const { data: personalInfo } = await supabase
        .from('resume_personal_info')
        .select('*')
        .eq('resume_id', resumeId)
        .single()

      // Load other sections
      const { data: education } = await supabase
        .from('resume_education')
        .select('*')
        .eq('resume_id', resumeId)
        .order('order_index')

      const { data: experience } = await supabase
        .from('resume_experience')
        .select('*')
        .eq('resume_id', resumeId)
        .order('order_index')

      const { data: skills } = await supabase
        .from('resume_skills')
        .select('*')
        .eq('resume_id', resumeId)
        .order('order_index')

      const { data: projects } = await supabase
        .from('resume_projects')
        .select('*')
        .eq('resume_id', resumeId)
        .order('order_index')

      const { data: languages } = await supabase
        .from('resume_languages')
        .select('*')
        .eq('resume_id', resumeId)
        .order('order_index')

      const { data: certifications } = await supabase
        .from('resume_certifications')
        .select('*')
        .eq('resume_id', resumeId)
        .order('order_index')

      const { data: settings } = await supabase
        .from('resume_settings')
        .select('*')
        .eq('resume_id', resumeId)
        .single()

      setResume({
        ...resumeData,
        personal_info: personalInfo,
        education: education || [],
        experience: experience || [],
        skills: skills || [],
        projects: projects || [],
        languages: languages || [],
        certifications: certifications || [],
        settings: settings,
      })
    } catch (error) {
      toast.error('Failed to load resume')
      console.error(error)
      router.push('/dashboard')
    } finally {
      setIsLoading(false)
    }
  }

  const updateResumeTitle = async (title: string) => {
    if (!resume) return
    try {
      setIsSaving(true)
      const { error } = await supabase
        .from('resumes')
        .update({ title })
        .eq('id', resumeId)

      if (error) throw error
      setResume({ ...resume, title })
      toast.success('Title updated')
    } catch (error) {
      toast.error('Failed to update title')
    } finally {
      setIsSaving(false)
    }
  }

  const exportPDF = async () => {
    try {
      await exportResumeToPDF(resume.title, 'resume-preview')
      toast.success('Resume exported as PDF!')
    } catch (error) {
      toast.error('Failed to export PDF')
      console.error(error)
    }
  }

  if (isLoading) {
    return (
      <>
        <DashboardHeader />
        <div className="flex items-center justify-center min-h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary"></div>
        </div>
      </>
    )
  }

  if (!resume) {
    return (
      <>
        <DashboardHeader />
        <div className="flex items-center justify-center min-h-96">
          <p className="text-muted-foreground">Resume not found</p>
        </div>
      </>
    )
  }

  return (
    <>
      <DashboardHeader />
      <ErrorBoundary>
        <main className="min-h-screen bg-background">
          <div className="flex flex-col lg:flex-row">
            {/* Editor panel */}
            <div className="w-full lg:w-1/2 border-r border-slate-800 overflow-auto max-h-screen">
              <ResumeForm
                resume={resume}
                onResumeChange={setResume}
                onTitleChange={updateResumeTitle}
              />
            </div>

            {/* Preview panel */}
            <div className="w-full lg:w-1/2 bg-slate-900/50 overflow-auto max-h-screen">
              <div className="sticky top-0 z-20 bg-background border-b border-slate-800 p-4 flex justify-end">
                <button
                  onClick={exportPDF}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground font-semibold rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all duration-300"
                >
                  <Download className="w-4 h-4" />
                  Export PDF
                </button>
              </div>
              <ResumePreview resume={resume} />
            </div>
          </div>
        </main>
      </ErrorBoundary>
    </>
  )
}
