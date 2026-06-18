import { useState, type FormEvent } from 'react'
import { Mail, MapPin, Clock, CheckCircle2, ArrowRight, Loader2, AlertCircle } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import { Eyebrow } from '../components/ui'

const TOPICS = ['General question', 'Schools & institutions', 'Field tour partnership', 'Press & media']

/** POST endpoint for form submissions (e.g. a Formspree/Getform URL). */
const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined

const INFO = [
  { icon: Mail, title: 'Email us', lines: ['hello@lithos.earth', 'schools@lithos.earth'] },
  { icon: MapPin, title: 'Find us', lines: ['1042 Sandstone Way', 'Boulder, Colorado'] },
  { icon: Clock, title: 'Response time', lines: ['Within one business day', 'Mon–Fri, 9–6 MT'] },
]

type Status = 'idle' | 'submitting' | 'sent' | 'error'

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const [form, setForm] = useState({
    name: '',
    email: '',
    topic: TOPICS[0],
    message: '',
  })

  const sent = status === 'sent'
  const submitting = status === 'submitting'

  const update = (key: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setStatus('submitting')

    // No endpoint configured (e.g. local dev) — acknowledge locally so the
    // flow stays demonstrable. Set VITE_CONTACT_ENDPOINT to deliver for real.
    if (!CONTACT_ENDPOINT) {
      setTimeout(() => setStatus('sent'), 600)
      return
    }

    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      setStatus(res.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  const inputCls =
    'w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition-colors focus:border-[#e8702a]/70 focus:bg-white/[0.07]'

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={<>Let&apos;s dig into it <i>together</i>.</>}
        subtitle="Whether you are a teacher, a researcher, or just deeply curious about the ground beneath you — we would love to hear from you."
      />

      <section className="border-b border-white/10 bg-black py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
            {/* Left — info */}
            <div>
              <Reveal><Eyebrow>Reach us</Eyebrow></Reveal>
              <Reveal variant="reveal" delay={0.1}>
                <h2 className="mt-5 text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-white leading-[1.1]">
                  Talk to the people who map deep time.
                </h2>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="mt-5 max-w-md text-base leading-relaxed text-white/65">
                  Real geologists and builders read every message. Tell us what you
                  are exploring and we will point you to the right layer.
                </p>
              </Reveal>

              <div className="mt-10 space-y-5">
                {INFO.map((item, i) => (
                  <Reveal key={item.title} delay={0.2 + i * 0.08}>
                    <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5">
                      <div className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-[#e8702a]/15 text-[#e8702a]">
                        <item.icon size={20} />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                        {item.lines.map((l) => (
                          <p key={l} className="text-sm text-white/55">{l}</p>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Right — form */}
            <Reveal variant="reveal" delay={0.15}>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-7 sm:p-9">
                {sent ? (
                  <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#e8702a]/15 text-[#e8702a]">
                      <CheckCircle2 size={32} />
                    </div>
                    <h3 className="mt-6 text-2xl font-semibold text-white">Message received</h3>
                    <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/60">
                      Thanks, {form.name || 'explorer'}. We&apos;ve logged your note and
                      a member of the Lithos team will reply within one business day.
                    </p>
                    <button
                      onClick={() => {
                        setStatus('idle')
                        setForm({ name: '', email: '', topic: TOPICS[0], message: '' })
                      }}
                      className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#e8702a] hover:text-[#d2611f] transition-colors"
                    >
                      Send another <ArrowRight size={15} />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={onSubmit} className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="name" className="mb-2 block text-xs font-medium uppercase tracking-wider text-white/50">
                          Name
                        </label>
                        <input
                          id="name"
                          required
                          value={form.name}
                          onChange={update('name')}
                          placeholder="Ada Lovelace"
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="mb-2 block text-xs font-medium uppercase tracking-wider text-white/50">
                          Email
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          value={form.email}
                          onChange={update('email')}
                          placeholder="you@example.com"
                          className={inputCls}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="topic" className="mb-2 block text-xs font-medium uppercase tracking-wider text-white/50">
                        Topic
                      </label>
                      <select id="topic" value={form.topic} onChange={update('topic')} className={inputCls}>
                        {TOPICS.map((t) => (
                          <option key={t} value={t} className="bg-[#111] text-white">
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="mb-2 block text-xs font-medium uppercase tracking-wider text-white/50">
                        Message
                      </label>
                      <textarea
                        id="message"
                        required
                        rows={6}
                        value={form.message}
                        onChange={update('message')}
                        placeholder="Tell us what you'd like to explore…"
                        className={`${inputCls} resize-none`}
                      />
                    </div>

                    {status === 'error' && (
                      <div className="flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                        <AlertCircle size={18} className="mt-0.5 flex-none" />
                        <span>
                          Something went wrong sending your message. Please try again, or
                          email us directly at hello@lithos.earth.
                        </span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#e8702a] px-7 py-3.5 text-sm font-medium text-white transition-all hover:bg-[#d2611f] hover:scale-[1.02] active:scale-95 hover:shadow-lg hover:shadow-[#e8702a]/30 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100"
                    >
                      {submitting ? (
                        <>
                          <Loader2 size={16} className="animate-spin" /> Sending…
                        </>
                      ) : (
                        <>
                          Send message <ArrowRight size={16} />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
