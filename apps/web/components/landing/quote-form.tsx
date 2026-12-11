"use client"

import * as React from "react"
import { CheckCircle2, Send } from "lucide-react"

import { Button } from "@workspace/ui/components/button"
import { Input } from "@workspace/ui/components/input"
import { Label } from "@workspace/ui/components/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select"
import { Textarea } from "@workspace/ui/components/textarea"

import { WhatsAppIcon } from "@/components/landing/whatsapp-icon"
import { site, whatsappLink } from "@/lib/site"

const productOptions = [
  "Telha ondulada aluzinco",
  "Telha trapezoidal aluzinco",
  "Bobina de aluzinco",
  "Bobina de galvalume",
  "Cumeeiras e rufos",
  "Calhas e condutores",
  "Ainda não sei / preciso de ajuda",
]

export function QuoteForm() {
  const [product, setProduct] = React.useState(productOptions[0] ?? "")
  const [error, setError] = React.useState<string | null>(null)
  const [submittedHref, setSubmittedHref] = React.useState<string | null>(null)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get("name") ?? "").trim()
    const phone = String(data.get("phone") ?? "").trim()
    const city = String(data.get("city") ?? "").trim()
    const area = String(data.get("area") ?? "").trim()
    const message = String(data.get("message") ?? "").trim()
    const digits = phone.replace(/\D/g, "")

    if (name.length < 2) {
      setError("Informe seu nome completo para continuarmos.")
      return
    }
    if (digits.length < 10) {
      setError("Informe um WhatsApp válido com DDD.")
      return
    }
    if (city.length < 2) {
      setError("Informe a cidade e o estado da obra.")
      return
    }

    setError(null)

    const lines = [
      "Olá! Quero um orçamento com a Mundial Telhas e Bobinas.",
      "",
      `Nome: ${name}`,
      `WhatsApp: ${phone}`,
      `Cidade/UF: ${city}`,
      `Produto: ${product}`,
    ]

    if (area) lines.push(`Metragem aproximada: ${area}`)
    if (message) lines.push(`Detalhes: ${message}`)
    lines.push("", "Aguardo o retorno com valor e prazo de entrega.")

    const href = whatsappLink(lines.join("\n"))
    setSubmittedHref(href)
    window.open(href, "_blank", "noopener,noreferrer")
  }

  return (
    <div className="bg-background text-foreground shadow-soft rounded-2xl p-5 sm:p-7">
      <div className="mb-5 flex flex-col gap-1">
        <p className="text-brand text-xs font-bold tracking-[0.16em] uppercase">
          Orçamento personalizado
        </p>
        <h3 className="text-steel text-xl font-bold sm:text-2xl">
          Seu orçamento em até 2h úteis
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed">
          Preencha os dados e receba o valor com frete e prazo para a sua cidade.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="quote-name">Nome completo</Label>
            <Input
              id="quote-name"
              name="name"
              autoComplete="name"
              placeholder="Seu nome"
              className="h-11"
              required
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="quote-phone">WhatsApp</Label>
            <Input
              id="quote-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="(45) 99999-9999"
              className="h-11"
              required
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="quote-city">Cidade / UF</Label>
            <Input
              id="quote-city"
              name="city"
              autoComplete="address-level2"
              placeholder="Cascavel / PR"
              className="h-11"
              required
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="quote-area">Metragem aproximada</Label>
            <Input
              id="quote-area"
              name="area"
              inputMode="decimal"
              placeholder="Ex.: 320 m²"
              className="h-11"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="quote-product">Produto de interesse</Label>
          <Select value={product} onValueChange={(value) => setProduct(value ?? "")}>
            <SelectTrigger id="quote-product" className="h-11 w-full bg-transparent">
              <SelectValue placeholder="Selecione o produto" />
            </SelectTrigger>
            <SelectContent>
              {productOptions.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="quote-message">
            Detalhes da obra{" "}
            <span className="text-muted-foreground text-xs font-normal">
              (opcional)
            </span>
          </Label>
          <Textarea
            id="quote-message"
            name="message"
            placeholder="Tipo de cobertura, prazo desejado, se já tem projeto..."
            className="min-h-20"
          />
        </div>

        {error ? (
          <p
            role="alert"
            className="rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-xs font-medium text-destructive"
          >
            {error}
          </p>
        ) : null}

        <Button
          type="submit"
          size="lg"
          className="bg-brand text-brand-foreground hover:bg-brand/90 h-12 w-full gap-2 text-base font-semibold"
        >
          <Send className="size-4" />
          Enviar e abrir WhatsApp
        </Button>

        <p className="text-muted-foreground text-center text-[0.7rem] leading-relaxed">
          Ao enviar, você abre uma conversa no WhatsApp da nossa equipe
          comercial. Seus dados não são compartilhados.
        </p>

        {submittedHref ? (
          <div className="border-brand/30 bg-brand-soft/60 flex flex-col gap-1 rounded-lg border p-3 text-xs">
            <p className="text-steel flex items-center gap-1.5 font-semibold">
              <CheckCircle2 className="text-brand size-4" />
              Abrimos o WhatsApp em outra aba.
            </p>
            <p className="text-muted-foreground">
              Não abriu?{" "}
              <a
                href={submittedHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-steel font-semibold underline underline-offset-2"
              >
                Clique aqui para continuar
              </a>
              .
            </p>
          </div>
        ) : null}
      </form>

      <div className="text-muted-foreground mt-4 flex items-center justify-center gap-2 border-t pt-4 text-xs">
        <WhatsAppIcon className="size-3.5 text-brand" />
        {site.hours}
      </div>
    </div>
  )
}
