import {
  ArrowUp,
  Clock,
  Mail,
  MapPin,
  Phone,
} from "lucide-react"

import { BrandLogo } from "@/components/landing/brand-logo"
import { FacebookIcon, InstagramIcon } from "@/components/landing/social-icons"
import { WhatsAppIcon } from "@/components/landing/whatsapp-icon"
import { navLinks, site, whatsappLink } from "@/lib/site"

const productLinks = [
  { label: "Telha ondulada aluzinco", href: "#produtos" },
  { label: "Telha trapezoidal aluzinco", href: "#produtos" },
  { label: "Bobinas de aluzinco", href: "#produtos" },
  { label: "Bobinas de galvalume", href: "#produtos" },
  { label: "Cumeeiras, rufos e calhas", href: "#produtos" },
]

export function SiteFooter() {
  return (
    <footer className="bg-[#111922] text-white/65">
      <div className="container-page grid gap-10 py-14 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr] lg:gap-8">
        <div className="flex flex-col gap-4">
          <BrandLogo variant="light" />
          <p className="max-w-xs text-sm leading-relaxed">
            Telhas de aluzinco, bobinas de aço e acessórios sob medida para obras
            que precisam durar. Distribuição direta em Cascavel e todo o Oeste do
            Paraná.
          </p>
          <div className="flex items-center gap-2">
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da Mundial Telhas e Bobinas"
              className="grid size-9 place-items-center rounded-lg border border-white/10 transition-colors hover:border-white/25 hover:text-white"
            >
              <InstagramIcon className="size-4" />
            </a>
            <a
              href={site.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook da Mundial Telhas e Bobinas"
              className="grid size-9 place-items-center rounded-lg border border-white/10 transition-colors hover:border-white/25 hover:text-white"
            >
              <FacebookIcon className="size-4" />
            </a>
            <a
              href={whatsappLink(
                "Olá! Vim pelo site da Mundial Telhas e Bobinas."
              )}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp da Mundial Telhas e Bobinas"
              className="bg-brand text-brand-foreground grid size-9 place-items-center rounded-lg transition-opacity hover:opacity-90"
            >
              <WhatsAppIcon className="size-4" />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-xs font-bold tracking-[0.16em] text-white uppercase">
            Navegação
          </p>
          <nav aria-label="Links do rodapé" className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contato"
              className="text-sm transition-colors hover:text-white"
            >
              Fale conosco
            </a>
          </nav>
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-xs font-bold tracking-[0.16em] text-white uppercase">
            Produtos
          </p>
          <nav aria-label="Produtos" className="flex flex-col gap-2">
            {productLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-xs font-bold tracking-[0.16em] text-white uppercase">
            Contato
          </p>
          <ul className="flex flex-col gap-2.5 text-sm">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-white/40" />
              <span>{site.address}</span>
            </li>
            <li>
              <a
                href={`tel:+${site.phoneRaw}`}
                className="flex items-center gap-2 transition-colors hover:text-white"
              >
                <Phone className="size-4 shrink-0 text-white/40" />
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                className="flex items-start gap-2 transition-colors hover:text-white"
              >
                <Mail className="mt-0.5 size-4 shrink-0 text-white/40" />
                <span className="break-all">{site.email}</span>
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Clock className="mt-0.5 size-4 shrink-0 text-white/40" />
              <span>{site.hours}</span>
            </li>
          </ul>
          <p className="mt-1 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-[0.7rem] leading-relaxed">
            Atendemos Cascavel, Toledo, Foz do Iguaçu, Marechal C. Rondon,
            Medianeira e toda a região.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-start justify-between gap-3 pt-5 pb-20 text-xs sm:flex-row sm:items-center sm:py-5">
          <p>
            © {new Date().getFullYear()} {site.name}. Todos os direitos
            reservados. CNPJ {site.cnpj}
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="text-white/40">
              Preços e prazos sujeitos a confirmação.
            </span>
            <a
              href="#inicio"
              className="flex items-center gap-1.5 font-medium text-white/70 transition-colors hover:text-white"
            >
              Voltar ao topo
              <ArrowUp className="size-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
