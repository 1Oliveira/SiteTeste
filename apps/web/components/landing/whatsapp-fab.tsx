import { WhatsAppIcon } from "@/components/landing/whatsapp-icon"
import { whatsappLink } from "@/lib/site"

export function WhatsAppFab() {
  return (
    <a
      href={whatsappLink(
        "Olá! Vim pelo site da Mundial Telhas e Bobinas e quero um orçamento."
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp com a Mundial Telhas e Bobinas"
      title="Orçamento no WhatsApp"
      className="group fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-50 flex items-center rounded-full bg-[#25D366] p-3.5 text-sm font-semibold text-white ring-4 ring-[#25D366]/20 shadow-[0_12px_30px_-8px_rgba(37,211,102,0.6)] transition-transform hover:scale-105 sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="size-6 shrink-0" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-300 group-hover:ml-1 group-hover:max-w-[170px] group-hover:opacity-100">
        Orçamento no WhatsApp
      </span>
    </a>
  )
}
