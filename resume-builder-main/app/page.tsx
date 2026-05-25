import { AnimatedPageWrapper } from '@/components/landing/animated-page-wrapper'
import { Hero } from '@/components/landing/hero'
import { Features } from '@/components/landing/features'
import { TemplatesPreview } from '@/components/landing/templates-preview'
import { CTA } from '@/components/landing/cta'
import { Footer } from '@/components/landing/footer'

export default function Home() {
  return (
    <main>
      <AnimatedPageWrapper>
        <Hero />
        <Features />
        <TemplatesPreview />
        <CTA />
        <Footer />
      </AnimatedPageWrapper>
    </main>
  )
}
