import Image from "next/image"
import { ArrowUpRight, MapPin } from "lucide-react"

import { buttonVariants } from "@workspace/ui/components/button"
import { cn } from "@workspace/ui/lib/utils"

import { SectionHeading } from "@/components/landing/section-heading"
import { WhatsAppIcon } from "@/components/landing/whatsapp-icon"
import { projects, whatsappLink } from "@/lib/site"

export function ProjectsSection() {
  return (
    <section id="obras" className="section-pad bg-steel-soft border-y">
      <div className="container-page flex flex-col gap-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Obras realizadas"
            title={
              <>
                Coberturas que já estão{" "}
                <span className="text-brand">de pé e funcionando.</span>
              </>
            }
            description="De galpões logísticos a residências de alto padrão, o material da Mundial está em obras de toda a região. Veja alguns projetos atendidos."
          />
          <a
            href={whatsappLink(
              "Olá! Quero ver mais obras e pedir um orçamento para o meu projeto."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-11 shrink-0 gap-2 px-5 font-semibold"
            )}
          >
            <WhatsAppIcon className="size-4" />
            Quero uma obra assim
          </a>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-steel"
            >
              <Image
                src={project.image}
                alt={`${project.title} em ${project.location}, obra atendida pela Mundial Telhas e Bobinas`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-steel/90 via-steel/20 to-transparent" />

              <span className="absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-[0.68rem] font-bold text-steel shadow-sm">
                {project.product}
              </span>

              <div className="absolute right-4 bottom-4 left-4 flex flex-col gap-1 text-white">
                <div className="flex items-end justify-between gap-3">
                  <h3 className="font-heading text-lg leading-tight font-bold">
                    {project.title}
                  </h3>
                  <span className="text-brand flex items-center gap-1 text-xs font-bold whitespace-nowrap">
                    {project.area}
                    <ArrowUpRight className="size-3.5" />
                  </span>
                </div>
                <p className="flex items-center gap-1.5 text-xs text-white/75">
                  <MapPin className="size-3.5" />
                  {project.location}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
