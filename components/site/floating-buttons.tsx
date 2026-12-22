import { WHATSAPP_URL } from './site-data'
import { WhatsAppIcon } from './whatsapp-icon'

export function FloatingButtons() {
  return (
    <div className="fixed bottom-5 right-4 z-50 sm:bottom-6 sm:right-6">
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="flex size-14 items-center justify-center rounded-full bg-[#25D366] text-background shadow-lg shadow-black/25 transition-transform duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40 sm:size-15"
      >
        <WhatsAppIcon className="size-7" />
      </a>
    </div>
  )
}
