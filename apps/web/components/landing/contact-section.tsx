import {
  Check,
  Clock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react"

import { QuoteForm } from "@/components/landing/quote-form"
import { WhatsAppIcon } from "@/components/landing/whatsapp-icon"
import { coverageCities, site, whatsappLink } from "@/lib/site"

const promises = [
  "Resposta em até 2 horas úteis",
  "Frete calculado para a sua cidade",
  "Pagamento em até 12x no cartão",
  "Nota fiscal, laudo e garantia",
]

export function ContactSection() {
  return (
    <section
      id="contato"
      className="bg-steel text-steel-foreground relative overflow-hidden"
    >
      <div className="bg-blueprint absolute inset-0 opacity-50" />
      <div className="bg-brand/15 absolute -top-32 right-0 size-[26rem] rounded-full blur-3xl" />

      <div className="container-page relative grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
        <div className="flex flex-col gap-6">
          <span className="text-brand inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase">
            <span className="bg-brand h-px w-8" />
            Fale com a gente
          </span>
          <h2 className="max-w-xl text-3xl leading-[1.08] font-bold text-balance text-white sm:text-4xl lg:text-[2.65rem]">
            Sua obra não pode esperar.{" "}
            <span className="text-brand">Seu orçamento também não.</span>
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-pretty text-white/70">
            Conte o que você precisa e receba o valor com frete, prazo e forma de
            pagamento. Sem enrolação, sem compromisso.
          </p>

          <ul className="grid gap-2.5 sm:grid-cols-2">
            {promises.map((promise) => (
              <li
                key={promise}
                className="flex items-center gap-2 text-sm text-white/80"
              >
                <span className="bg-brand/15 text-brand grid size-5 shrink-0 place-items-center rounded-full">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                {promise}
              </li>
            ))}
          </ul>

          <div className="grid gap-2.5 pt-1 sm:grid-cols-2">
            <a
              href={`tel:+${site.phoneRaw}`}
              className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3.5 transition-colors hover:bg-white/[0.08]"
            >
              <Phone className="text-brand mt-0.5 size-4 shrink-0" />
              <span className="flex flex-col">
                <span className="text-[0.68rem] tracking-wide text-white/45 uppercase">
                  Telefone
                </span>
                <span className="text-sm font-semibold text-white">
                  {site.phoneDisplay}
                </span>
              </span>
            </a>
            <a
              href={whatsappLink(
                "Olá! Quero falar com a equipe comercial da Mundial Telhas e Bobinas."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3.5 transition-colors hover:bg-white/[0.08]"
            >
              <WhatsAppIcon className="text-brand mt-0.5 size-4 shrink-0" />
              <span className="flex flex-col">
                <span className="text-[0.68rem] tracking-wide text-white/45 uppercase">
                  WhatsApp
                </span>
                <span className="text-sm font-semibold text-white">
                  Atendimento imediato
                </span>
              </span>
            </a>
            <a
              href={`mailto:${site.email}`}
              className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3.5 transition-colors hover:bg-white/[0.08]"
            >
              <Mail className="text-brand mt-0.5 size-4 shrink-0" />
              <span className="flex min-w-0 flex-col">
                <span className="text-[0.68rem] tracking-wide text-white/45 uppercase">
                  E-mail
                </span>
                <span className="truncate text-sm font-semibold text-white">
                  {site.email}
                </span>
              </span>
            </a>
            <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
              <MapPin className="text-brand mt-0.5 size-4 shrink-0" />
              <span className="flex flex-col">
                <span className="text-[0.68rem] tracking-wide text-white/45 uppercase">
                  Loja e estoque
                </span>
                <span className="text-sm font-semibold text-white">
                  {site.address}
                </span>
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2 border-t border-white/10 pt-5">
            <p className="flex items-center gap-1.5 text-xs text-white/50">
              <ShieldCheck className="text-brand size-3.5" />
              Também atendemos Santa Catarina e Mato Grosso do Sul
            </p>
            <div className="flex flex-wrap gap-1.5">
              {coverageCities.slice(0, 8).map((city) => (
                <span
                  key={city}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[0.7rem] text-white/65"
                >
                  {city}
                </span>
              ))}
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[0.7rem] text-white/65">
                + toda a região
              </span>
            </div>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-white/45">
              <Clock className="size-3.5" />
              {site.hours}
            </p>
          </div>
        </div>

        <div className="relative">
          <QuoteForm />
        </div>
      </div>
    </section>
  )
}
