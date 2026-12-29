/** Official domainfit WhatsApp number (+91 82819 80653) */
export const WHATSAPP_NUMBER = '918281980653'
export const WHATSAPP_DISPLAY = '+91 82819 80653'

export function buildWhatsAppBookingUrl(name: string, phone: string, address: string): string {
  const text = [
    'Hello domainfit team, I’d like to book my free 15-minute online orientation.',
    '',
    `Name: ${name.trim()}`,
    `Phone: ${phone.trim()}`,
    `Location: ${address.trim()}`,
    '',
    'Please let me know a convenient time to connect.',
  ].join('\n')
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}

/** Optional external logo image override — defaults to inline domainfit SVG wordmark. */
export const LOGO_SRC: string = ''
