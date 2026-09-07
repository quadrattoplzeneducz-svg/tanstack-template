import ReactMarkdown from 'react-markdown'
import rehypeRaw from 'rehype-raw'
import rehypeSanitize from 'rehype-sanitize'
import rehypeHighlight from 'rehype-highlight'
import { Sparkles, UserRound } from 'lucide-react'
import type { Message } from '../utils/ai'

interface ChatMessageProps {
  message: Message
  isStreaming?: boolean
}

export const ChatMessage = ({ message, isStreaming = false }: ChatMessageProps) => (
  <article className={`message ${message.role === 'assistant' ? 'assistant-message' : 'user-message'}`}>
    <div className="message-avatar">
      {message.role === 'assistant' ? <Sparkles className="w-4 h-4" /> : <UserRound className="w-4 h-4" />}
    </div>
    <div className={`message-content ${isStreaming ? 'streaming-cursor' : ''}`}>
      <span className="message-author">{message.role === 'assistant' ? 'ToQua AI' : 'Vy'}</span>
      <ReactMarkdown className="prose" rehypePlugins={[rehypeRaw, rehypeSanitize, rehypeHighlight]}>
        {message.content}
      </ReactMarkdown>
    </div>
  </article>
)
