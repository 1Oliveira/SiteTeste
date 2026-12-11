"use client"

import * as React from "react"
import { Clock, MapPin, Menu, Phone, Truck } from "lucide-react"

import { buttonVariants } from "@workspace/ui/components/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@workspace/ui/components/sheet"
import { cn } from "@workspace/ui/lib/utils"

import { BrandLogo } from "@/components/landing/brand-logo"
import { WhatsAppIcon } from "@/components/landing/whatsapp-icon"
import { navLinks, site, whatsappLink } from "@/lib/site"

export function SiteHeader() {
  const [open, setOpen] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <div className="sticky top-0 z-40">
      <div className="bg-steel text-steel-foreground">
        <div className="container-page flex h-9 items-center justify-between gap-4 text-[0.7rem] sm:text-xs">
          <p className="flex min-w-0 items-center gap-1.5">
            <Truck className="text-brand size-3.5 shrink-0" />
            <span className="truncate">
              Entrega em até 48h
              <span className="hidden sm:inline"> na região Oeste do PR</span>
            </span>
          </p>
          <div className="flex shrink-0 items-center gap-4">
            <span className="hidden items-center gap-1.5 text-white/70 sm:flex">
              <Clock className="size-3.5" />
              {site.hours}
            </span>
            <a
              href={`tel:+${site.phoneRaw}`}
              className="flex items-center gap-1.5 font-semibold transition-colors hover:text-brand"
            >
              <Phone className="size-3.5" />
              {site.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      <header
        className={cn(
          "border-b border-border/70 bg-background/95 backdrop-blur-md transition-shadow",
          scrolled && "shadow-[0_10px_30px_-24px_rgba(15,23,42,0.55)]"
        )}
      >
        <div className="container-page flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]">
          <a
            href="#inicio"
            aria-label={`${site.name} — início`}
            className="shrink-0"
          >
            <BrandLogo />
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-1 lg:flex"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-muted-foreground hover:text-steel rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-muted"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={whatsappLink(
                "Olá! Vim pelo site da Mundial Telhas e Bobinas e gostaria de um orçamento."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-brand text-brand-foreground hover:bg-brand/90 hidden h-10 gap-2 px-4 text-sm font-semibold shadow-sm sm:inline-flex"
              )}
            >
              <WhatsAppIcon className="size-4" />
              Pedir orçamento
            </a>

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger
                render={
                  <button
                    type="button"
                    aria-label="Abrir menu"
                    className="text-steel hover:bg-muted inline-flex size-10 items-center justify-center rounded-lg border transition-colors lg:hidden"
                  />
                }
              >
                <Menu className="size-5" />
              </SheetTrigger>
              <SheetContent side="right" className="w-[85%] max-w-sm">
                <SheetHeader className="border-b pb-4">
                  <SheetTitle>
                    <BrandLogo />
                  </SheetTitle>
                  <SheetDescription className="sr-only">
                    Menu de navegação do site
                  </SheetDescription>
                </SheetHeader>

                <nav className="flex flex-col gap-1 px-4">
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="text-steel hover:bg-muted flex items-center justify-between rounded-lg px-3 py-3 text-base font-medium transition-colors"
                    >
                      {link.label}
                      <span aria-hidden="true" className="text-muted-foreground">
                        →
                      </span>
                    </a>
                  ))}
                </nav>

                <div className="mt-2 flex flex-col gap-3 px-4">
                  <a
                    href={whatsappLink(
                      "Olá! Vim pelo site da Mundial Telhas e Bobinas e gostaria de um orçamento."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "bg-brand text-brand-foreground hover:bg-brand/90 h-11 gap-2 font-semibold"
                    )}
                  >
                    <WhatsAppIcon className="size-4" />
                    Falar no WhatsApp
                  </a>
                  <a
                    href={`tel:+${site.phoneRaw}`}
                    className={cn(
                      buttonVariants({ variant: "outline", size: "lg" }),
                      "h-11 gap-2"
                    )}
                  >
                    <Phone className="size-4" />
                    {site.phoneDisplay}
                  </a>
                  <div className="text-muted-foreground mt-2 space-y-2 text-sm">
                    <p className="flex items-start gap-2">
                      <MapPin className="mt-0.5 size-4 shrink-0" />
                      {site.address}
                    </p>
                    <p className="flex items-start gap-2">
                      <Clock className="mt-0.5 size-4 shrink-0" />
                      {site.hours}
                    </p>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </div>
  )
}
