import Image from "next/image"
import {
  ArrowRight,
  Check,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from "lucide-react"

import { buttonVariants } from "@workspace/ui/components/button"
import { cn } from "@workspace/ui/lib/utils"

import { WhatsAppIcon } from "@/components/landing/whatsapp-icon"
import { stats, whatsappLink } from "@/lib/site"

const heroBullets = [
  "Entrega em até 48h na região",
  "Corte sob medida até 12 m",
  "Garantia de fábrica de até 15 anos",
  "Atendimento técnico especializado",
]

export function Hero() {
  return (
    <section
      id="inicio"
      className="bg-steel text-steel-foreground relative overflow-hidden"
    >
      <div className="bg-blueprint absolute inset-0 opacity-60" />
      <div className="bg-brand/20 absolute -top-40 -right-24 size-[32rem] rounded-full blur-3xl" />
      <div className="absolute -bottom-48 -left-32 size-[28rem] rounded-full bg-white/5 blur-3xl" />

      <div className="container-page relative grid gap-10 pt-12 pb-14 sm:pt-16 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:gap-14 lg:pt-20 lg:pb-20">
        <div className="flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[0.68rem] font-bold tracking-[0.16em] text-white/80 uppercase">
            <Sparkles className="text-brand size-3.5" />
            Distribuidora no Oeste do Paraná
          </span>

          <h1 className="max-w-2xl text-[2.15rem] leading-[1.04] font-bold text-balance text-white sm:text-5xl lg:text-[3.55rem]">
            Telhas e bobinas de aluzinco para a sua obra{" "}
            <span className="text-brand">não parar.</span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-pretty text-white/70 sm:text-lg">
            Telhas onduladas e trapezoidais, bobinas de 0,43 mm e 0,50 mm e
            acessórios sob medida. Direto da distribuidora, com estoque
            permanente e entrega em até 48h em Cascavel e região.
          </p>

          <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={whatsappLink(
                "Olá! Vim pelo site e quero um orçamento de telhas de aluzinco."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-brand text-brand-foreground hover:bg-brand/90 h-12 w-full gap-2 px-6 text-base font-semibold shadow-lg shadow-black/20 sm:w-auto"
              )}
            >
              <WhatsAppIcon className="size-5" />
              Pedir orçamento agora
            </a>
            <a
              href="#produtos"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 w-full gap-2 border-white/25 bg-transparent px-6 text-base text-white hover:bg-white/10 hover:text-white sm:w-auto"
              )}
            >
              Conhecer produtos
              <ArrowRight className="size-4" />
            </a>
          </div>

          <ul className="grid w-full grid-cols-1 gap-x-6 gap-y-2.5 pt-1 sm:grid-cols-2">
            {heroBullets.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-sm text-white/75"
              >
                <span className="bg-brand/15 text-brand grid size-5 shrink-0 place-items-center rounded-full">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div className="relative aspect-[4/3.35] overflow-hidden rounded-2xl ring-1 ring-white/15 sm:aspect-[4/3]">
            <Image
              src="https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=1600&q=85"
              alt="Casa com cobertura em telha metálica aluzinco instalada pela Mundial Telhas e Bobinas"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 46vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-steel/70 via-steel/5 to-transparent" />

            <div className="absolute top-3 right-3 flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-steel shadow-sm sm:top-4 sm:right-4">
              <Truck className="text-brand size-4" />
              Entrega em 48h
            </div>

            <div className="absolute bottom-3 left-3 flex items-center gap-2.5 rounded-xl bg-white px-3 py-2.5 text-steel shadow-lg sm:bottom-5 sm:left-5 sm:px-4 sm:py-3">
              <span className="bg-brand/15 text-brand grid size-9 place-items-center rounded-lg">
                <ShieldCheck className="size-5" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-[0.7rem] font-medium text-muted-foreground">
                  Pronta entrega
                </span>
                <span className="text-sm font-bold">
                  0,43 mm e 0,50 mm · AZ150
                </span>
              </span>
            </div>

            <div className="absolute right-3 bottom-3 hidden items-center gap-1 rounded-lg bg-steel/80 px-2.5 py-1.5 text-[0.7rem] font-semibold text-white backdrop-blur sm:flex sm:right-5 sm:bottom-5">
              <Star className="text-brand size-3.5 fill-current" />
              4,9/5 · 320+ avaliações
            </div>
          </div>

          <div className="bg-brand absolute -top-4 -left-3 hidden size-20 rotate-6 items-center justify-center rounded-2xl text-brand-foreground shadow-xl lg:flex">
            <div className="text-center leading-none">
              <p className="text-2xl font-extrabold">15</p>
              <p className="mt-0.5 text-[0.55rem] font-bold tracking-wider uppercase">
                anos
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-white/[0.04]">
        <div className="container-page grid grid-cols-2 gap-y-5 py-6 sm:py-8 lg:grid-cols-4 lg:gap-y-0 lg:divide-x lg:divide-white/10">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex min-w-0 flex-col gap-1 px-3 py-1 first:pl-0 last:pr-0 sm:px-6"
            >
              <span className="font-heading text-2xl font-bold text-white sm:text-3xl">
                {stat.value}
              </span>
              <span className="text-[0.7rem] leading-snug text-white/55 sm:text-xs">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
