import { useEffect, useRef } from 'react'
import { playGuide, shortcuts } from '@camwalk/shared/controls'
import {
  CircleHelp,
  Footprints,
  Github,
  Headphones,
  Keyboard,
  LogOut,
  MessageCircle,
  Sparkles,
  X,
} from 'lucide-react'

const repository = 'https://github.com/jizhang495/camwalk'

export function GitHubLink() {
  return (
    <a
      className="tool"
      href={repository}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="CamWalk on GitHub"
      title="CamWalk on GitHub"
    >
      <Github aria-hidden="true" />
    </a>
  )
}

export function LeaveWalkLink({ className }: { className: string }) {
  return (
    <a className={className} href="/">
      <LogOut size={16} aria-hidden="true" />
      Leave this walk
    </a>
  )
}

export function HelpButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      className="tool help-button"
      aria-label="How to play"
      title="How to play"
      aria-haspopup="dialog"
      onClick={onClick}
    >
      <CircleHelp />
    </button>
  )
}

function Paragraphs({ lines }: { lines: string[] }) {
  return lines.map((line) => (
    <p key={line}>{line.split('*').map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))}</p>
  ))
}

export function HelpDialog({ close, exclusive }: { close: () => void; exclusive?: boolean }) {
  const guide = playGuide(exclusive)
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const panel = dialog.current!
    panel.showModal()
    return () => panel.close()
  }, [])

  return (
    <dialog
      ref={dialog}
      onCancel={close}
      className="help-dialog"
      aria-label="How to play"
      onClick={(event) => {
        if (event.target === event.currentTarget) close()
      }}
    >
      <div className="paper help-card">
        <button className="close" onClick={close} aria-label="Close">
          <X />
        </button>
        <div className="help-text" tabIndex={0} role="region" aria-label="How to play">
          <section>
            <h2>
              <Footprints />
              Getting around
            </h2>
            <Paragraphs lines={guide.movement} />
          </section>
          <section>
            <h2>Controller</h2>
            <Paragraphs lines={guide.controller} />
          </section>
          <section>
            <h2>
              <Sparkles />
              Pip
            </h2>
            <Paragraphs lines={guide.pip} />
          </section>
          <section>
            <h2>
              <MessageCircle />
              Friends and messages
            </h2>
            <Paragraphs lines={guide.friends} />
          </section>
          <section>
            <h2>
              <Headphones />
              Chat and voice
            </h2>
            <Paragraphs lines={guide.chat} />
          </section>
          <section>
            <h2>
              <Keyboard />
              Shortcuts
            </h2>
            <ul className="help-shortcuts">
              {shortcuts.map(([key, action]) => (
                <li key={key}>
                  <kbd>{key}</kbd>
                  {action}
                </li>
              ))}
            </ul>
          </section>
        </div>
        <footer>
          <span>CamWalk is open source.</span>
          <a href={repository} target="_blank" rel="noopener noreferrer">
            <Github size={17} aria-hidden="true" />
            github.com/jizhang495/camwalk
          </a>
        </footer>
      </div>
    </dialog>
  )
}
