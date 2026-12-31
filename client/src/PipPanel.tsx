import { useEffect, useId, useRef, useState } from 'react'
import { AudioLines, Mic, MicOff, Send, X } from 'lucide-react'
import { PipText } from './PipText'
import './pip.css'

type Props = {
  message: string
  sources?: string[]
  busy: boolean
  listening: boolean
  ai: boolean
  mic?: 'off' | 'asking' | 'live' | 'disabled'
  sharing: boolean
  connecting?: boolean
  team: boolean
  replyTo?: string
  close: () => void
  choose?: (choice: 1 | 2) => void
  share: () => void
  followUp?: (text: string) => void
}

export function PipPanel({
  message,
  sources,
  busy,
  listening,
  ai,
  mic,
  sharing,
  connecting,
  team,
  replyTo,
  close,
  choose,
  share,
  followUp,
}: Props) {
  const [draft, setDraft] = useState('')
  const body = useRef<HTMLDivElement>(null)
  const detail = useId()
  const status = listening ? 'Pip listening' : busy ? 'Pip thinking…' : undefined
  const hint = {
    disabled: 'Microphone unavailable',
    asking: 'Waiting for microphone permission…',
    off: 'Turn on your mic to talk to Pip',
    live: 'OpenAI processes shared speech. Pip resumes when you reopen it until you stop or mute.',
  }

  // On short screens a player may have scrolled down to the follow-up form.
  useEffect(() => {
    if (body.current && !body.current.querySelector('input:focus')) body.current.scrollTop = 0
  }, [message])

  return (
    <section className="pip-panel" role="dialog" aria-label="Pip">
      <div className="pip-body" ref={body}>
        <div className="pip-line">
          <div>
            {status && (
              <strong role="status" className="pip-status">
                {listening && <AudioLines size={18} aria-hidden="true" />}
                {status}
              </strong>
            )}
            <p role="status" className="pip-message">
              {replyTo && <strong>({replyTo}) </strong>}
              <PipText text={message} sources={sources} />
            </p>
          </div>
          <button className="close" aria-label="Close Pip" onClick={close}>
            <X size={20} />
          </button>
        </div>
        {choose && (
          <>
            <div className="pip-choices">
              <button aria-keyshortcuts="1" disabled={busy} onClick={() => choose(1)}>
                <kbd aria-hidden="true">1</kbd> Short story
              </button>
              <button aria-keyshortcuts="2" disabled={busy} onClick={() => choose(2)}>
                <kbd aria-hidden="true">2</kbd> What am I looking at?
              </button>
            </div>
            {followUp && (
              <form
                onSubmit={(event) => {
                  event.preventDefault()
                  const text = draft.trim()
                  if (!text || busy) return
                  event.currentTarget.querySelector('input')?.blur()
                  followUp(text)
                  setDraft('')
                }}
              >
                <input
                  aria-label="Ask Pip"
                  placeholder="Ask Pip…"
                  autoComplete="off"
                  maxLength={300}
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                />
                <button aria-label="Send to Pip" disabled={busy || !draft.trim()}>
                  <Send size={17} />
                </button>
              </form>
            )}
          </>
        )}
        {ai && (
          <footer>
            <span id={detail}>
              OpenAI receives questions and game context. Pip may search the web for public facts.{' '}
              {team && 'Your team sees replies. Pip forgets when the team changes. '}
              {mic && hint[mic]}
            </span>
            {mic === 'live' && (
              <button onClick={share} aria-describedby={detail}>
                {sharing ? <MicOff size={16} /> : <Mic size={16} />}
                {connecting ? 'Cancel mic' : sharing ? 'Stop listening' : 'Let Pip listen'}
              </button>
            )}
          </footer>
        )}
      </div>
    </section>
  )
}
