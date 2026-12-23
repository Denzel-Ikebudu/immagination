export const WHATSAPP_NUMBER = "2348027472551"
const message = "Hello Immagination, I saw your website and I'd like to make an enquiry";
export const whatsappLink: string = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
