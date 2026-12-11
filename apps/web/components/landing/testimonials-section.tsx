import Image from "next/image"
import { Quote, Star } from "lucide-react"

import { SectionHeading } from "@/components/landing/section-heading"
import { testimonials } from "@/lib/site"

export function TestimonialsSection() {
  return (
    <section className="section-pad bg-background">
      <div className="container-page flex flex-col gap-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Quem já construiu com a gente"
            title={
              <>
                A melhor propaganda é a{" "}
                <span className="text-brand">obra entregue.</span>
              </>
            }
            description="Construtoras, arquitetos e serralherias que voltam a comprar. Veja o que dizem sobre o atendimento e a qualidade do material."
          />
          <div className="flex shrink-0 items-center gap-3 rounded-xl border bg-cream px-4 py-3">
            <div className="flex -space-x-2">
              {testimonials.map((testimonial) => (
                <span
                  key={testimonial.name}
                  className="relative size-9 overflow-hidden rounded-full ring-2 ring-white"
                >
                  <Image
                    src={testimonial.avatar}
                    alt=""
                    fill
                    sizes="36px"
                    className="object-cover"
                  />
                </span>
              ))}
            </div>
            <div>
              <div className="text-brand flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    className="size-3.5 fill-current"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="text-muted-foreground mt-0.5 text-xs">
                <strong className="text-steel">4,9/5</strong> · 320+ avaliações
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.name}
              className="bg-card flex flex-col gap-4 rounded-2xl border p-5 sm:p-6"
            >
              <div className="flex items-center justify-between">
                <div
                  className="text-brand flex items-center gap-0.5"
                  aria-label="Avaliação 5 de 5 estrelas"
                >
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      className="size-4 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <Quote className="text-muted-foreground/30 size-7" />
              </div>
              <blockquote className="text-steel flex-1 text-sm leading-relaxed">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="flex items-center gap-3 border-t pt-4">
                <span className="relative size-10 shrink-0 overflow-hidden rounded-full">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-steel text-sm font-bold">
                    {testimonial.name}
                  </span>
                  <span className="text-muted-foreground text-xs">
                    {testimonial.role}
                  </span>
                  <span className="text-muted-foreground/80 text-[0.7rem]">
                    {testimonial.city}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
