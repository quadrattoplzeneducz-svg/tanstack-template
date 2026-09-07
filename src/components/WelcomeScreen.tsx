import { ArrowUp, BrainCircuit, Lightbulb, PenLine, Sparkles } from 'lucide-react'

interface WelcomeScreenProps {
  input: string
  setInput: (value: string) => void
  handleSubmit: (e: React.FormEvent) => Promise<void>
  isLoading: boolean
}

const ideas = [
  { icon: PenLine, label: 'Napiš mi text', prompt: 'Pomoz mi napsat poutavý text o ' },
  { icon: Lightbulb, label: 'Rozviň nápad', prompt: 'Mám tento nápad, pomoz mi ho rozvinout: ' },
  { icon: BrainCircuit, label: 'Vysvětli téma', prompt: 'Vysvětli mi jednoduše ' },
]

export const WelcomeScreen = ({ input, setInput, handleSubmit, isLoading }: WelcomeScreenProps) => (
  <div className="welcome-screen">
    <div className="welcome-copy">
      <div className="welcome-symbol"><Sparkles className="w-8 h-8" /></div>
      <span className="eyebrow">Váš prostor pro myšlenky</span>
      <h1>Nápad dovnitř.<br /><span>Kouzlo ven.</span></h1>
      <p>ToQua AI přemýšlí s vámi — podle vašich pravidel, vaším tónem a přesně pro váš další krok.</p>
    </div>

    <form onSubmit={handleSubmit} className="hero-composer glass-panel">
      <textarea
        value={input}
        onChange={(event) => setInput(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault()
            handleSubmit(event)
          }
        }}
        placeholder="Co dnes společně vytvoříme?"
        rows={3}
        autoFocus
      />
      <div className="hero-composer-footer">
        <span>ToQua rozumí česky i dalším jazykům</span>
        <button type="submit" disabled={!input.trim() || isLoading}>
          Odeslat <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </form>

    <div className="idea-chips">
      {ideas.map(({ icon: Icon, label, prompt }) => (
        <button key={label} onClick={() => setInput(prompt)}>
          <Icon className="w-4 h-4" /> {label}
        </button>
      ))}
    </div>
  </div>
)
