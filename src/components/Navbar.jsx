import { FaRobot } from 'react-icons/fa6'

export default function Navbar() {
  return (
    <header className="nav">
      <div className="nav-inner">
        <div className="brand">
          <span className="logo">
            <FaRobot />
          </span>
          <span className="brand-text">
            Bot<span className="accent">GPT</span>
          </span>
        </div>
        <nav className="nav-links">
          <a href="https://ai.google.dev/" target="_blank" rel="noreferrer">
            Gemini API
          </a>
        </nav>
      </div>
    </header>
  )
}
