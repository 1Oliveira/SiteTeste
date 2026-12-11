import { Clock, MessageCircle, Phone } from "lucide-react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@workspace/ui/components/accordion"
import { buttonVariants } from "@workspace/ui/components/button"
import { cn } from "@workspace/ui/lib/utils"

import { SectionHeading } from "@/components/landing/section-heading"
import { WhatsAppIcon } from "@/components/landing/whatsapp-icon"
import { faqs, site, whatsappLink } from "@/lib/site"

export function FaqSection() {
  return (
    <section id="faq" className="section-pad bg-cream border-y">
      <div className="container-page grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
        <div className="flex flex-col gap-6">
          <SectionHeading
            eyebrow="Dúvidas frequentes"
            title={
              <>
                Tudo o que você precisa saber{" "}
                <span className="text-brand">antes de comprar.</span>
              </>
            }
            description="Reunimos as perguntas que mais recebemos. Se a sua não estiver aqui, é só chamar no WhatsApp — respondemos de verdade."
          />

          <div className="bg-steel text-steel-foreground flex flex-col gap-4 rounded-2xl p-5">
            <div className="flex items-center gap-2">
              <MessageCircle className="text-brand size-5" />
              <p className="font-heading text-base font-bold">Ainda com dúvida?</p>
            </div>
            <p className="text-sm leading-relaxed text-white/65">
              Um consultor técnico responde em até 2 horas úteis, de segunda a
              sexta. Sem robô, sem fila.
            </p>
            <div className="flex flex-col gap-2">
              <a
                href={whatsappLink(
                  "Olá! Tenho uma dúvida sobre telhas de aluzinco. Podem me ajudar?"
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "bg-brand text-brand-foreground hover:bg-brand/90 h-10 w-full gap-2 font-semibold"
                )}
              >
                <WhatsAppIcon className="size-4" />
                Falar no WhatsApp
              </a>
              <a
                href={`tel:+${site.phoneRaw}`}
                className="flex h-10 items-center justify-center gap-2 rounded-lg border border-white/20 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                <Phone className="size-4" />
                {site.phoneDisplay}
              </a>
            </div>
            <p className="flex items-center gap-1.5 text-xs text-white/50">
              <Clock className="size-3.5" />
              {site.hours}
            </p>
          </div>
        </div>

        <Accordion className="gap-3">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={faq.question}
              value={`faq-${index}`}
              className="bg-background rounded-xl border px-4 not-last:border-b"
            >
              <AccordionTrigger className="py-4 text-left text-[0.95rem] font-semibold hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-4 text-sm leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
