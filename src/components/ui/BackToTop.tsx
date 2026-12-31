import { ArrowUp } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useContent } from '../../context/useContent'

/** Aparece tras bajar una pantalla. El desplazamiento suave (o no) lo decide el CSS de <html>. */
export function BackToTop() {
  const { uiNav } = useContent()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null

  return (
    <button
      type="button"
      aria-label={uiNav.backToTopLabel}
      title={uiNav.backToTopLabel}
      onClick={() => window.scrollTo({ top: 0 })}
      className="fixed right-4 bottom-4 z-30 grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-divider bg-surface/90 text-accent shadow-[var(--shadow-pop)] backdrop-blur transition-colors hover:border-accent/60 sm:right-6 sm:bottom-6"
    >
      <ArrowUp size={18} aria-hidden="true" />
    </button>
  )
}
