import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { buildWhatsAppBookingUrl, WHATSAPP_DISPLAY } from './config'

interface Props {
  open: boolean
  onClose: () => void
}

interface FieldErrors {
  name?: string
  phone?: string
  address?: string
}

function useIsMobileSheet() {
  const [mobile, setMobile] = useState(() =>
    typeof window === 'undefined' ? false : window.matchMedia('(max-width: 820px)').matches,
  )
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 820px)')
    const on = () => setMobile(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return mobile
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'

export function BookingModal({ open, onClose }: Props) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const mobileSheet = useIsMobileSheet()

  const dialogRef = useRef<HTMLDivElement>(null)
  const nameRef = useRef<HTMLInputElement>(null)
  const phoneRef = useRef<HTMLInputElement>(null)
  const addressRef = useRef<HTMLTextAreaElement>(null)
  const prevFocusRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!open) {
      setErrors({})
      return
    }
    prevFocusRef.current = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusTimer = window.setTimeout(() => nameRef.current?.focus(), 60)

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }
      if (e.key !== 'Tab') return
      const dialog = dialogRef.current
      if (!dialog) return
      const focusables = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR))
      if (!focusables.length) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const active = document.activeElement as HTMLElement | null

      if (e.shiftKey) {
        if (!active || active === first || !dialog.contains(active)) {
          e.preventDefault()
          last.focus()
        }
      } else if (!active || active === last || !dialog.contains(active)) {
        e.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = prevOverflow
      prevFocusRef.current?.focus?.()
    }
  }, [open, onClose])

  const clearFieldError = (field: keyof FieldErrors) => {
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const nextErrors: FieldErrors = {}
    const trimmedName = name.trim()
    const trimmedPhone = phone.trim()
    const trimmedAddress = address.trim()
    const phoneDigits = trimmedPhone.replace(/\D/g, '')

    if (!trimmedName) {
      nextErrors.name = 'Please enter your name so our counsellor knows how to greet you.'
    }
    if (!trimmedPhone) {
      nextErrors.phone = 'Please enter a mobile or WhatsApp number where we can reach you.'
    } else if (phoneDigits.length < 8) {
      nextErrors.phone = 'Please check your number and include at least 8 digits (with country code if outside India).'
    }
    if (!trimmedAddress) {
      nextErrors.address = 'Please share your city or address so we can suggest a convenient time.'
    }

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      if (nextErrors.name) nameRef.current?.focus()
      else if (nextErrors.phone) phoneRef.current?.focus()
      else if (nextErrors.address) addressRef.current?.focus()
      return
    }

    setErrors({})
    const url = buildWhatsAppBookingUrl(trimmedName, trimmedPhone, trimmedAddress)
    const win = window.open(url, '_blank', 'noopener,noreferrer')
    if (!win) window.location.assign(url)
    setName('')
    setPhone('')
    setAddress('')
    onClose()
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <motion.div
            ref={dialogRef}
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            aria-describedby="modal-desc"
            initial={mobileSheet ? { opacity: 0, y: 48 } : { opacity: 0, y: 18, scale: 0.985 }}
            animate={mobileSheet ? { opacity: 1, y: 0 } : { opacity: 1, y: 0, scale: 1 }}
            exit={mobileSheet ? { opacity: 0, y: 36 } : { opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal__handle" aria-hidden="true" />
            <div className="modal__head">
              <div>
                <p className="eyebrow modal__eyebrow">Free 15-Minute Orientation</p>
                <h2 id="modal-title" className="modal__title">Let’s arrange your orientation</h2>
                <p id="modal-desc" className="modal__sub">
                  Enter a few details below to open WhatsApp with a message ready for our team at {WHATSAPP_DISPLAY}.
                </p>
              </div>
              <button
                type="button"
                className="modal__close"
                onClick={onClose}
                aria-label="Close booking dialog"
              >
                ×
              </button>
            </div>

            <form className="modal__form" onSubmit={handleSubmit} noValidate>
              <div className="field">
                <label className="field__label" htmlFor="booking-name">Full name</label>
                <input
                  id="booking-name"
                  ref={nameRef}
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="How should we address you?"
                  value={name}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'err-name' : undefined}
                  onChange={(e) => { setName(e.target.value); clearFieldError('name') }}
                  required
                />
                {errors.name && <p id="err-name" className="field__error" role="alert">{errors.name}</p>}
              </div>

              <div className="field">
                <label className="field__label" htmlFor="booking-phone">Mobile or WhatsApp number</label>
                <input
                  id="booking-phone"
                  ref={phoneRef}
                  type="tel"
                  inputMode="tel"
                  name="phone"
                  autoComplete="tel"
                  placeholder="e.g. +91 98765 43210"
                  value={phone}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'err-phone' : undefined}
                  onChange={(e) => { setPhone(e.target.value); clearFieldError('phone') }}
                  required
                />
                {errors.phone && <p id="err-phone" className="field__error" role="alert">{errors.phone}</p>}
              </div>

              <div className="field">
                <label className="field__label" htmlFor="booking-address">City or address</label>
                <textarea
                  id="booking-address"
                  ref={addressRef}
                  name="address"
                  rows={2}
                  autoComplete="street-address"
                  placeholder="Your city, area, or time zone"
                  value={address}
                  aria-invalid={Boolean(errors.address)}
                  aria-describedby={errors.address ? 'err-address' : undefined}
                  onChange={(e) => { setAddress(e.target.value); clearFieldError('address') }}
                  required
                />
                {errors.address && <p id="err-address" className="field__error" role="alert">{errors.address}</p>}
              </div>

              <div className="modal__actions">
                <button type="submit" className="btn btn--primary modal__submit">
                  Continue on WhatsApp
                </button>
                <p className="modal__note">
                  Opens a pre-filled WhatsApp draft to {WHATSAPP_DISPLAY} so you can review before sending. Your details stay private.
                </p>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
