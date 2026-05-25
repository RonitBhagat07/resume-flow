'use client'

import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { LogOut, Plus } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

export function DashboardHeader() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  const handleLogout = async () => {
    setIsLoading(true)
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/')
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center justify-between px-6 sm:px-8">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-secondary" />
          <h1 className="text-xl font-bold">ResumeFlow</h1>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/dashboard/editor"
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground font-semibold rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all duration-300"
          >
            <Plus className="w-4 h-4" />
            New Resume
          </Link>

          <button
            onClick={handleLogout}
            disabled={isLoading}
            className="inline-flex items-center gap-2 px-4 py-2 text-muted-foreground hover:text-foreground border border-slate-800 rounded-lg transition-colors duration-300 disabled:opacity-50"
          >
            <LogOut className="w-4 h-4" />
            {isLoading ? 'Logging out...' : 'Logout'}
          </button>
        </div>
      </div>
    </header>
  )
}
