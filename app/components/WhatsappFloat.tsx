"use client"

import { trackEvent } from "@/app/lib/track";
import { whatsappLink } from "@/app/lib/contact"

export default function WhatsAppFloat() {
    return(
        <a 
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        onClick={()=> trackEvent("whatsapp_click", {location: "floating"})}
        className="fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-(--G1) text-white transition-transform duration-300 hover:scale-110"
        >
            <i className="bi bi-whatsapp text-xl"></i>
        </a>
    )
}