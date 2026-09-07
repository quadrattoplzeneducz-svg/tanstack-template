import { Edit2, MessageCircle, Plus, Sparkles, Trash2 } from 'lucide-react'

interface SidebarProps {
  conversations: Array<{ id: string; title: string }>
  currentConversationId: string | null
  handleNewChat: () => void
  setCurrentConversationId: (id: string) => void
  handleDeleteChat: (id: string) => void
  editingChatId: string | null
  setEditingChatId: (id: string | null) => void
  editingTitle: string
  setEditingTitle: (title: string) => void
  handleUpdateChatTitle: (id: string, title: string) => void
}

export const Sidebar = ({
  conversations,
  currentConversationId,
  handleNewChat,
  setCurrentConversationId,
  handleDeleteChat,
  editingChatId,
  setEditingChatId,
  editingTitle,
  setEditingTitle,
  handleUpdateChatTitle,
}: SidebarProps) => (
  <aside className="sidebar glass-panel">
    <div className="brand-lockup">
      <span className="brand-mark"><Sparkles className="w-4 h-4" /></span>
      <span className="brand-name">ToQua <strong>AI</strong></span>
    </div>

    <button onClick={handleNewChat} className="new-chat-button">
      <Plus className="w-4 h-4" />
      <span>Nový chat</span>
    </button>

    <div className="sidebar-label">Konverzace</div>
    <div className="chat-list">
      {conversations.length === 0 && (
        <div className="empty-history">
          <MessageCircle className="w-5 h-5" />
          <span>Vaše nápady začínají tady.</span>
        </div>
      )}
      {conversations.map((chat) => (
        <div
          key={chat.id}
          className={`chat-row ${chat.id === currentConversationId ? 'is-current' : ''}`}
          onClick={() => setCurrentConversationId(chat.id)}
        >
          <span className="chat-row-icon"><MessageCircle className="w-4 h-4" /></span>
          {editingChatId === chat.id ? (
            <input
              type="text"
              value={editingTitle}
              onChange={(event) => setEditingTitle(event.target.value)}
              onFocus={(event) => event.target.select()}
              onBlur={() => {
                if (editingTitle.trim()) handleUpdateChatTitle(chat.id, editingTitle)
                setEditingChatId(null)
                setEditingTitle('')
              }}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && editingTitle.trim()) handleUpdateChatTitle(chat.id, editingTitle)
                if (event.key === 'Escape') {
                  setEditingChatId(null)
                  setEditingTitle('')
                }
              }}
              className="chat-title-input"
              autoFocus
            />
          ) : <span className="chat-title">{chat.title}</span>}
          <div className="chat-actions">
            <button onClick={(event) => {
              event.stopPropagation()
              setEditingChatId(chat.id)
              setEditingTitle(chat.title)
            }} aria-label="Přejmenovat chat"><Edit2 className="w-3.5 h-3.5" /></button>
            <button onClick={(event) => {
              event.stopPropagation()
              handleDeleteChat(chat.id)
            }} aria-label="Smazat chat"><Trash2 className="w-3.5 h-3.5" /></button>
          </div>
        </div>
      ))}
    </div>

    <div className="sidebar-footer">
      <span className="status-dot" />
      <span>Připravená tvořit</span>
    </div>
  </aside>
)
