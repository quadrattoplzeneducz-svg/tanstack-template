import { useState } from 'react'
import {
  Check,
  Eye,
  EyeOff,
  KeyRound,
  Plus,
  ShieldCheck,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react'
import { useAppState } from '../store/hooks'

interface SettingsDialogProps {
  isOpen: boolean
  onClose: () => void
  apiKey: string
  setApiKey: (value: string) => void
}

export function SettingsDialog({
  isOpen,
  onClose,
  apiKey,
  setApiKey,
}: SettingsDialogProps) {
  const [promptForm, setPromptForm] = useState({ name: '', content: '' })
  const [isAddingPrompt, setIsAddingPrompt] = useState(false)
  const [showApiKey, setShowApiKey] = useState(false)
  const { prompts, createPrompt, deletePrompt, setPromptActive } = useAppState()

  const handleAddPrompt = () => {
    if (!promptForm.name.trim() || !promptForm.content.trim()) return
    createPrompt(promptForm.name.trim(), promptForm.content.trim())
    setPromptForm({ name: '', content: '' })
    setIsAddingPrompt(false)
  }

  const handleClose = () => {
    onClose()
    setIsAddingPrompt(false)
    setPromptForm({ name: '', content: '' })
  }

  if (!isOpen) return null

  return (
    <div
      className="dialog-backdrop"
      onClick={(event) => event.target === event.currentTarget && handleClose()}
    >
      <section className="settings-dialog" onClick={(event) => event.stopPropagation()}>
        <div className="dialog-header">
          <div>
            <span className="eyebrow"><Sparkles className="w-3.5 h-3.5" /> Studio ToQua</span>
            <h2>Nastavení AI</h2>
            <p>Dejte ToQua vlastní styl, znalosti a přístup.</p>
          </div>
          <button onClick={handleClose} className="dialog-close" aria-label="Zavřít nastavení">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="settings-grid">
          <div className="settings-section">
            <div className="section-heading">
              <span className="section-icon"><KeyRound className="w-4 h-4" /></span>
              <div>
                <h3>Vlastní Anthropic API klíč</h3>
                <p>Volitelné — bez něj se použije Netlify AI Gateway.</p>
              </div>
            </div>

            <label className="field-label" htmlFor="api-key">API klíč</label>
            <div className="secret-field">
              <input
                id="api-key"
                type={showApiKey ? 'text' : 'password'}
                value={apiKey}
                onChange={(event) => setApiKey(event.target.value)}
                placeholder="sk-ant-…"
                autoComplete="off"
                spellCheck={false}
              />
              <button
                type="button"
                onClick={() => setShowApiKey((value) => !value)}
                aria-label={showApiKey ? 'Skrýt API klíč' : 'Zobrazit API klíč'}
              >
                {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <div className="security-note">
              <ShieldCheck className="w-4 h-4" />
              <span>Klíč zůstává jen v této kartě prohlížeče a po jejím zavření se smaže.</span>
            </div>
          </div>

          <div className="settings-section prompts-section">
            <div className="section-heading section-heading-actions">
              <div className="section-heading-copy">
                <span className="section-icon"><Sparkles className="w-4 h-4" /></span>
                <div>
                  <h3>Vlastní instrukce</h3>
                  <p>Určete roli, tón a pravidla odpovědí.</p>
                </div>
              </div>
              <button className="secondary-button" onClick={() => setIsAddingPrompt(true)}>
                <Plus className="w-4 h-4" /> Přidat
              </button>
            </div>

            {isAddingPrompt && (
              <div className="prompt-editor">
                <input
                  type="text"
                  value={promptForm.name}
                  onChange={(event) => setPromptForm((value) => ({ ...value, name: event.target.value }))}
                  placeholder="Např. Můj kreativní parťák"
                  aria-label="Název instrukce"
                />
                <textarea
                  value={promptForm.content}
                  onChange={(event) => setPromptForm((value) => ({ ...value, content: event.target.value }))}
                  placeholder="Odpovídej česky, stručně a vždy nabídni konkrétní další krok…"
                  aria-label="Obsah instrukce"
                />
                <div className="editor-actions">
                  <button className="text-button" onClick={() => setIsAddingPrompt(false)}>Zrušit</button>
                  <button className="primary-button" onClick={handleAddPrompt}>
                    <Check className="w-4 h-4" /> Uložit a zapnout
                  </button>
                </div>
              </div>
            )}

            <div className="prompt-list">
              {prompts.length === 0 && !isAddingPrompt ? (
                <button className="empty-prompt" onClick={() => setIsAddingPrompt(true)}>
                  <span className="empty-prompt-icon"><Plus className="w-5 h-5" /></span>
                  <span><strong>Přidejte první instrukci</strong><small>ToQua se přizpůsobí vašemu způsobu práce.</small></span>
                </button>
              ) : prompts.map((prompt) => (
                <article className={`prompt-card ${prompt.is_active ? 'is-active' : ''}`} key={prompt.id}>
                  <button
                    className="prompt-main"
                    onClick={() => setPromptActive(prompt.id, !prompt.is_active)}
                  >
                    <span className="prompt-check">{prompt.is_active && <Check className="w-3.5 h-3.5" />}</span>
                    <span><strong>{prompt.name}</strong><small>{prompt.content}</small></span>
                  </button>
                  <button
                    className="delete-button"
                    onClick={() => deletePrompt(prompt.id)}
                    aria-label={`Smazat instrukci ${prompt.name}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
