import { ArrowUp, Paperclip } from 'lucide-react'

interface ChatInputProps {
  input: string
  setInput: (value: string) => void
  handleSubmit: (e: React.FormEvent) => Promise<void>
  isLoading: boolean
}

export const ChatInput = ({ input, setInput, handleSubmit, isLoading }: ChatInputProps) => (
  <div className="chat-composer-wrap">
    <form onSubmit={handleSubmit} className="chat-composer glass-panel">
      <button type="button" className="composer-tool" aria-label="Přiložit soubor" disabled>
        <Paperclip className="w-4 h-4" />
      </button>
      <textarea
        value={input}
        onChange={(event) => setInput(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault()
            handleSubmit(event)
          }
        }}
        placeholder="Napište ToQua, co chcete vytvořit…"
        rows={1}
        onInput={(event) => {
          const target = event.target as HTMLTextAreaElement
          target.style.height = 'auto'
          target.style.height = `${Math.min(target.scrollHeight, 180)}px`
        }}
      />
      <button type="submit" disabled={!input.trim() || isLoading} className="composer-send" aria-label="Odeslat">
        <ArrowUp className="w-4 h-4" />
      </button>
    </form>
    <p className="composer-hint">Enter odešle · Shift + Enter vytvoří nový řádek</p>
  </div>
)
