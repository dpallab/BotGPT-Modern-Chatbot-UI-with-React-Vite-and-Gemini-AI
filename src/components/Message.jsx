import React from 'react'
import ReactMarkdown from 'react-markdown'

export default function Message({ role, content }) {
  const isUser = role === 'user'
  const cls = isUser ? 'message user' : 'message ai'

  return (
    <div className={`message-row ${isUser ? 'right' : 'left'}`}>
      <div className={cls}>
        <div className="meta">{isUser ? 'You' : 'BotGPT'}</div>
        <div className="content">
          <ReactMarkdown>{String(content)}</ReactMarkdown>
        </div>
      </div>
    </div>
  )
}
