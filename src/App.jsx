import { useEffect, useMemo, useRef, useState } from 'react'
import Navbar from './components/Navbar'
import Message from './components/Message'
import QuickActions from './components/QuickActions'
import { GoogleGenAI } from '@google/genai'
import { BeatLoader } from 'react-spinners'

export default function App() {
  const [messages, setMessages] = useState(() => {
    try {
      const saved = localStorage.getItem('botgpt:messages')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const listRef = useRef(null)

  // Create client if key exists. If not, aiClient = null and we fallback for demo.
  const aiClient = useMemo(() => {
    const key = import.meta.env.VITE_GEMINI_API_KEY
    return key ? new GoogleGenAI({ apiKey: key }) : null
  }, [])

  useEffect(() => {
    localStorage.setItem('botgpt:messages', JSON.stringify(messages))
    // scroll to bottom
    const el = listRef.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [messages])

  async function sendPrompt(text) {
    const prompt = (text ?? input).trim()
    if (!prompt) return

    setMessages((prev) => [...prev, { role: 'user', content: prompt }])
    setInput('')
    setLoading(true)

    try {
      if (!aiClient) {
        // Fallback mock response when no API key is provided (safe for local testing)
        await new Promise((r) => setTimeout(r, 700))
        setMessages((prev) => [
          ...prev,
          {
            role: 'ai',
            content:
              "No Gemini API key found. Add VITE_GEMINI_API_KEY to your .env (see .env.example). This is a local demo reply."
          }
        ])
      } else {
        const response = await aiClient.models.generateContent({
          model: 'gemini-2.0-flash-001',
          contents: prompt
        })
        const reply = response.text ?? String(response)
        setMessages((prev) => [...prev, { role: 'ai', content: reply }])
      }
    } catch (err) {
      console.error(err)
      setMessages((prev) => [
        ...prev,
        { role: 'ai', content: `⚠️ Error: ${err?.message ?? 'Unknown error'}` }
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-wrapper">
      <Navbar />

      <main className="container">
        {/* Intro / quick actions */}
        {messages.length === 0 && !loading ? (
          <section className="hero">
            <h1>
              Bot<span className="accent">GPT</span>
            </h1>
            <p className="subtitle">
              Ask anything — responses support Markdown. Your chat is stored locally.
            </p>
            <QuickActions onPick={(t) => sendPrompt(t)} />
          </section>
        ) : null}

        {/* Chat window */}
        <section className="chat-area">
          <div ref={listRef} className="chat-window" aria-live="polite">
            {messages.length === 0 ? (
              <div className="empty">No messages yet — ask something!</div>
            ) : (
              <div className="messages">
                {messages.map((m, i) => (
                  <Message key={i} role={m.role} content={m.content} />
                ))}
                {loading && (
                  <div className="loader-row">
                    <BeatLoader size={8} />
                    <span className="loader-text">Thinking…</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Input bar */}
          <div className="input-shell">
            <div className="input-bar">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendPrompt()}
                placeholder="Type your prompt..."
                aria-label="Type your prompt"
              />
              <button onClick={() => sendPrompt()} disabled={loading}>
                {loading ? 'Sending…' : 'Send'}
              </button>
            </div>
            <p className="hint">Tip: use short prompts or click a Quick Action.</p>
          </div>
        </section>
      </main>
    </div>
  )
}
