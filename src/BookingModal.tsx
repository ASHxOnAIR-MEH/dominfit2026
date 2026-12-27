import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { buildWhatsAppBookingUrl, WHATSAPP_DISPLAY } from './config'

interface Props {
  open: boolean
  onClose: () => void
}

export function BookingModal({ open, onClose }: Props) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [error, setError] = useState('')
  const nameRef = useRef<HTMLInputElement>(null)
  const prevFocusRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!open) {
      setError('')
      return
    }
    prevFocusRef.current = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusTimer = window.setTimeout(() => nameRef.current?.focus(), 40)

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)

    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      prevFocusRef.current?.focus?.()
    }
  }, [open, onClose])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !phone.trim() || !address.trim()) {
      setError('Please enter your name, phone number, and address.')
      return
    }
    setError('')
    const url = buildWhatsAppBookingUrl(name, phone, address)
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
          transition={{ duration: 0.22 }}
          onClick={onClose}
        >
          <motion.div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            aria-describedby="modal-desc"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal__head">
              <div>
                <h2 id="modal-title" className="modal__title">Book 15 min free Orientation</h2>
                <p id="modal-desc" className="modal__sub">
                  Share your details to open a ready-to-send WhatsApp message to {WHATSAPP_DISPLAY}.
                </p>
              </div>
              <button
                type="button"
                className="modal__close"
                onClick={onClose}
                aria-label="Close booking popup"
              >
                ×
              </button>
            </div>

            <form className="modal__form" onSubmit={handleSubmit} noValidate>
              <label className="field">
                <span className="field__label">Name</span>
                <input
                  ref={nameRef}
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="Your full name"
                  value={name}
                  onChange={(e) => { setName(e.target.value); if (error) setError('') }}
                  required
                />
              </label>

              <label className="field">
                <span className="field__label">Phone number</span>
                <input
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  placeholder="Your mobile number"
                  value={phone}
                  onChange={(e) => { setPhone(e.target.value); if (error) setError('') }}
                  required
                />
              </label>

              <label className="field">
                <span className="field__label">Address</span>
                <textarea
                  name="address"
                  rows={3}
                  autoComplete="street-address"
                  placeholder="Your city / street address"
                  value={address}
                  onChange={(e) => { setAddress(e.target.value); if (error) setError('') }}
                  required
                />
              </label>

              {error && <p className="modal__error" role="alert">{error}</p>}

              <div className="modal__actions">
                <button type="submit" className="btn modal__submit">
                  Send via WhatsApp
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
