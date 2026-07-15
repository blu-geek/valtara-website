import { useEffect, type ReactNode } from 'react'

interface ModalProps {
  open: boolean
  onClose: () => void
  children: ReactNode
}

// Floating glass modal — same gradient-trim/frosted-glass language as
// GlowCard, but with its own classes rather than reusing GlowCard's
// directly: GlowCard's hover-lift/hover-triggered glow are built for grid
// cards, not a popup, and the glow here is permanently on instead of
// hover-triggered since there's no meaningful "hover" state for a modal
// that's already open.
export function Modal({ open, onClose, children }: ModalProps) {
  useEffect(() => {
    if (!open) return
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative my-8 w-full max-w-lg overflow-hidden rounded-2xl bg-gradient-to-br from-accent-purple/60 via-brand-blue/40 to-accent-purple/60 p-px shadow-[0_0_40px_-8px_rgba(56,152,236,0.45),0_0_30px_-10px_rgba(124,77,255,0.4)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative max-h-[85vh] overflow-y-auto rounded-[15px] bg-white/90 p-8 text-black backdrop-blur-xl">
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full text-black/50 transition-colors hover:bg-black/5 hover:text-black"
          >
            ×
          </button>
          {children}
        </div>
      </div>
    </div>
  )
}
