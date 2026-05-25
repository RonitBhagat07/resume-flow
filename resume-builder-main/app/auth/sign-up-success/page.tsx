'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle2, Mail } from 'lucide-react'
import Link from 'next/link'

export default function Page() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <div className="flex flex-col gap-6">
          <Card>
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <CheckCircle2 className="w-12 h-12 text-primary" />
              </div>
              <CardTitle className="text-2xl">Welcome!</CardTitle>
              <CardDescription>Your account has been created successfully</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-6">
                <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
                  <div className="flex gap-3">
                    <Mail className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="font-semibold text-sm mb-1">Verify your email</p>
                      <p className="text-sm text-muted-foreground">
                        We've sent a verification link to your email address. Please check your inbox and click the link to verify your account.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    Once verified, you can log in and start building your professional resume.
                  </p>
                  <div className="flex gap-3">
                    <Link href="/auth/login" className="flex-1">
                      <Button variant="outline" className="w-full">
                        Back to Login
                      </Button>
                    </Link>
                    <Link href="/" className="flex-1">
                      <Button className="w-full">
                        Go Home
                      </Button>
                    </Link>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <p className="text-xs text-muted-foreground text-center">
                    Didn't receive an email? Check your spam folder or{' '}
                    <Link href="/auth/sign-up" className="text-primary hover:underline">
                      try signing up again
                    </Link>
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
