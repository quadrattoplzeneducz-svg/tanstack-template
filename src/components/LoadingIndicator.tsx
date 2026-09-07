import { Sparkles } from 'lucide-react'

export const LoadingIndicator = () => (
  <div className="message assistant-message loading-message">
    <div className="message-avatar"><Sparkles className="w-4 h-4" /></div>
    <div className="thinking-copy">
      <span>ToQua přemýšlí</span>
      <i /><i /><i />
    </div>
  </div>
)
