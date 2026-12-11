import Image from "next/image"
import { ArrowRight, Check, MapPin } from "lucide-react"

import { buttonVariants } from "@workspace/ui/components/button"
import { cn } from "@workspace/ui/lib/utils"

import { SectionHeading } from "@/components/landing/section-heading"
import { WhatsAppIcon } from "@/components/landing/whatsapp-icon"
import { whatsappLink } from "@/lib/site"

const checkpoints = [
  "Mais de 12 mil m² de telhas em estoque permanente.",
  "Bobinas de aluzinco e galvalume com laudo de qualidade.",
  "Frota própria para entrega em toda a região Oeste do PR.",
  "Equipe técnica para dimensionar cobertura e estrutura.",
]

export function AboutSection() {
  return (
    <section id="sobre" className="section-pad bg-cream border-y">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative order-2 lg:order-1">
          <div className="relative aspect-[4/3.2] overflow-hidden rounded-2xl shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1626885930974-4b69aa21bbf9?auto=format&fit=crop&w=1400&q=85"
              alt="Equipe de engenharia acompanhando uma obra atendida pela Mundial Telhas e Bobinas"
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-steel/45 to-transparent" />
            <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-4 rounded-xl bg-white/95 px-4 py-3 shadow-lg backdrop-blur">
              <div>
                <p className="font-heading text-steel text-2xl font-bold">
                  15 anos
                </p>
                <p className="text-muted-foreground text-xs">
                  construindo coberturas que duram
                </p>
              </div>
              <div className="border-l pl-4 text-right">
                <p className="font-heading text-steel text-2xl font-bold">
                  4.200+
                </p>
                <p className="text-muted-foreground text-xs">obras atendidas</p>
              </div>
            </div>
          </div>

          <div className="bg-brand text-brand-foreground absolute -top-4 -right-3 hidden max-w-[13rem] rotate-2 items-start gap-2 rounded-xl p-3 shadow-lg sm:flex">
            <MapPin className="mt-0.5 size-4 shrink-0" />
            <p className="text-xs leading-snug font-semibold">
              Cascavel/PR — atendendo todo o Oeste do Paraná
            </p>
          </div>
        </div>

        <div className="order-1 flex flex-col gap-6 lg:order-2">
          <SectionHeading
            eyebrow="A Mundial"
            title={
              <>
                Cobertura metálica é o nosso negócio{" "}
                <span className="text-brand">há 15 anos.</span>
              </>
            }
          />
          <div className="text-muted-foreground flex flex-col gap-4 text-sm leading-relaxed sm:text-base">
            <p>
              Desde 2009, a Mundial Telhas e Bobinas abastece obras de pequeno,
              médio e grande porte em Cascavel e em toda a região Oeste do
              Paraná. São mais de 15 anos ao lado de construtoras, arquitetos,
              serralheiros e famílias que querem uma cobertura que dure décadas.
            </p>
            <p>
              Trabalhamos com aço aluzinco e galvalume de procedência
              certificada, estoque próprio e corte sob medida. Assim, você compra
              a quantidade exata, reduz o desperdício e recebe o material pronto
              para instalar.
            </p>
          </div>

          <ul className="grid gap-2.5">
            {checkpoints.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm">
                <span className="bg-brand/15 text-brand mt-0.5 grid size-5 shrink-0 place-items-center rounded-full">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                <span className="text-steel font-medium">{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-2 sm:flex-row">
            <a
              href="#produtos"
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-steel text-steel-foreground hover:bg-steel/90 h-11 gap-2 px-5 font-semibold"
              )}
            >
              Ver linha de produtos
              <ArrowRight className="size-4" />
            </a>
            <a
              href={whatsappLink(
                "Olá! Quero conhecer o estoque da Mundial Telhas e Bobinas."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-11 gap-2 px-5 font-semibold"
              )}
            >
              <WhatsAppIcon className="size-4" />
              Falar com a equipe
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
