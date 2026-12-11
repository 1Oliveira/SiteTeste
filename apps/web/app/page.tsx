import { AboutSection } from "@/components/landing/about-section"
import { BenefitsSection } from "@/components/landing/benefits-section"
import { ContactSection } from "@/components/landing/contact-section"
import { FaqSection } from "@/components/landing/faq-section"
import { Hero } from "@/components/landing/hero"
import { ProcessSection } from "@/components/landing/process-section"
import { ProductsSection } from "@/components/landing/products-section"
import { ProjectsSection } from "@/components/landing/projects-section"
import { SiteFooter } from "@/components/landing/site-footer"
import { SiteHeader } from "@/components/landing/site-header"
import { TestimonialsSection } from "@/components/landing/testimonials-section"
import { ThicknessSection } from "@/components/landing/thickness-section"
import { TrustStrip } from "@/components/landing/trust-strip"
import { WhatsAppFab } from "@/components/landing/whatsapp-fab"

export default function Page() {
  return (
    <div className="flex min-h-svh flex-col overflow-x-hidden">
      <a
        href="#conteudo"
        className="bg-brand text-brand-foreground sr-only z-[60] rounded-lg px-4 py-2 text-sm font-semibold focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Pular para o conteúdo
      </a>

      <SiteHeader />

      <main id="conteudo" className="flex-1">
        <Hero />
        <TrustStrip />
        <ProductsSection />
        <ThicknessSection />
        <BenefitsSection />
        <AboutSection />
        <ProcessSection />
        <ProjectsSection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
      </main>

      <SiteFooter />
      <WhatsAppFab />
    </div>
  )
}
