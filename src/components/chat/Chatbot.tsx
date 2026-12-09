import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Bot, MessageCircle, Send, X } from 'lucide-react'
import { findAnswer, fallback, greeting, suggestions } from '../../data/chatbot'

interface ChatMessage {
  id: number
  role: 'user' | 'bot'
  text: string
  action?: { label: string; href: string }
}

const MAX_LENGTH = 300

export function Chatbot() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([{ id: 0, role: 'bot', text: greeting }])
  const nextId = useRef(1)
  const inputRef = useRef<HTMLInputElement>(null)
  const launcherRef = useRef<HTMLButtonElement>(null)
  const endRef = useRef<HTMLDivElement>(null)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' })
  }, [messages, typing, open])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const close = () => {
    setOpen(false)
    launcherRef.current?.focus()
  }

  const send = (raw: string) => {
    const text = raw.trim().slice(0, MAX_LENGTH)
    if (!text || typing) return
    setMessages((m) => [...m, { id: nextId.current++, role: 'user', text }])
    setInput('')
    setTyping(true)

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    timer.current = window.setTimeout(
      () => {
        const hit = findAnswer(text)
        setMessages((m) => [
          ...m,
          { id: nextId.current++, role: 'bot', text: hit ? hit.answer : fallback, action: hit?.action },
        ])
        setTyping(false)
      },
      reduced ? 0 : 500,
    )
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    send(input)
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
      {open && (
        <section
          role="dialog"
          aria-label="Asisten Kios Bersama"
          onKeyDown={(e) => e.key === 'Escape' && close()}
          className="kb-pop mb-3 flex h-[min(34rem,calc(100dvh-6.5rem))] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-2xl shadow-indigo-900/20"
        >
          <header className="flex items-center gap-3 bg-indigo-deep px-4 py-3 text-white">
            <span className="grid size-9 place-items-center rounded-full bg-white/15">
              <Bot className="size-5" aria-hidden="true" />
            </span>
            <div className="flex-1">
              <h2 className="text-sm font-bold">Asisten Kios Bersama</h2>
              <p className="text-xs text-indigo-200">Otomatis · menjawab dari isi halaman ini</p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Tutup asisten"
              className="grid size-9 place-items-center rounded-lg hover:bg-white/15"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </header>

          <div role="log" aria-live="polite" aria-label="Percakapan" className="flex-1 space-y-3 overflow-y-auto bg-page p-4">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    m.role === 'user' ? 'rounded-br-sm bg-brand text-white' : 'rounded-bl-sm border border-line bg-white text-ink'
                  }`}
                >
                  <p>{m.text}</p>
                  {m.action && (
                    <a
                      href={m.action.href}
                      onClick={() => !m.action!.href.startsWith('mailto:') && window.innerWidth < 640 && setOpen(false)}
                      {...(m.action.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="mt-2 inline-block font-semibold text-brand underline underline-offset-2"
                    >
                      {m.action.label}
                    </a>
                  )}
                </div>
              </div>
            ))}
            {typing && (
              <p className="text-xs text-muted" role="status">
                Asisten sedang mengetik…
              </p>
            )}
            <div ref={endRef} />
          </div>

          <div className="flex flex-wrap gap-2 border-t border-line bg-white px-3 pt-3">
            {suggestions.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => send(s)}
                disabled={typing}
                className="min-h-8 rounded-full border border-indigo-200 px-3 text-xs font-medium text-brand hover:bg-indigo-50 disabled:opacity-50"
              >
                {s}
              </button>
            ))}
          </div>

          <form onSubmit={onSubmit} className="flex items-center gap-2 bg-white p-3">
            <label htmlFor="chat-input" className="sr-only">
              Ajukan pertanyaan
            </label>
            <input
              id="chat-input"
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={MAX_LENGTH}
              autoComplete="off"
              placeholder="Tanya soal produk, lisensi, cloud…"
              className="min-h-11 flex-1 rounded-xl border border-line px-3 text-sm placeholder:text-slate-500"
            />
            <button
              type="submit"
              disabled={!input.trim() || typing}
              aria-label="Kirim pesan"
              className="grid size-11 place-items-center rounded-xl bg-brand text-white hover:bg-indigo-deep disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send className="size-5" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      <button
        ref={launcherRef}
        type="button"
        aria-expanded={open}
        aria-label={open ? 'Tutup asisten' : 'Buka asisten'}
        onClick={() => (open ? close() : setOpen(true))}
        className="ml-auto flex min-h-14 items-center gap-2 rounded-full bg-accent px-5 font-bold text-slate-950 shadow-lg shadow-orange-900/20 hover:bg-orange-400"
      >
        {open ? <X className="size-5" aria-hidden="true" /> : <MessageCircle className="size-5" aria-hidden="true" />}
        <span className="hidden sm:inline">{open ? 'Tutup' : 'Tanya kami'}</span>
      </button>
    </div>
  )
}
