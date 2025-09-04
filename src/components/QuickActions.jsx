import { RiComputerFill } from 'react-icons/ri'
import { GiOpenBook } from 'react-icons/gi'
import { FaBloggerB } from 'react-icons/fa'

const items = [
  { icon: <RiComputerFill />, text: 'Create a simple responsive HTML page.' },
  { icon: <GiOpenBook />, text: 'Write a short story about a robot learning code.' },
  { icon: <FaBloggerB />, text: 'Outline a 5-post blog series for frontend devs.' }
]

export default function QuickActions({ onPick }) {
  return (
    <div className="quick-actions">
      {items.map((it, i) => (
        <button key={i} onClick={() => onPick(it.text)} className="quick-btn">
          <span className="qa-icon">{it.icon}</span>
          <span className="qa-text">{it.text}</span>
        </button>
      ))}
    </div>
  )
}
