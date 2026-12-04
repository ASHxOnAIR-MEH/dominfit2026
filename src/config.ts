/** Official Domain Fit WhatsApp number (+91 82819 80653) */
export const WHATSAPP_NUMBER = '918281980653'
export const WHATSAPP_DISPLAY = '+91 82819 80653'

export function buildWhatsAppBookingUrl(name: string, phone: string, address: string): string {
  const text = [
    'Hello Domain Fit, I would like to book my free 15-minute online orientation.',
    '',
    `Name: ${name.trim()}`,
    `Phone: ${phone.trim()}`,
    `Address: ${address.trim()}`,
  ].join('\n')
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}

/** Supplied Domain Fit logo. NOT FOUND in the project — header uses a plain wordmark. */
export const LOGO_SRC: string = ''
