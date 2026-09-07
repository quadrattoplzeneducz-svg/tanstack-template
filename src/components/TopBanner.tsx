import { useCallback } from 'react'
import { ShieldCheck, X } from 'lucide-react'
import { useAppState } from '../store'

export function TopBanner() {
  const { isBannerVisible, setBannerVisible } = useAppState()
  const handleCloseBanner = useCallback(() => setBannerVisible(false), [setBannerVisible])

  if (!isBannerVisible) return null

  return (
    <div className="gateway-banner glass-panel">
      <ShieldCheck className="w-4 h-4" />
      <p><strong>Soukromý režim.</strong> Použijte Netlify AI Gateway, nebo vložte vlastní klíč v nastavení.</p>
      <button onClick={handleCloseBanner} aria-label="Zavřít upozornění"><X className="w-4 h-4" /></button>
    </div>
  )
}
