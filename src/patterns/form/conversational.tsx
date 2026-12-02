import { useEffect, useRef, useState } from 'react'
import { useCopy } from '../../engine/StyleProvider'
import { Field } from '../../specimen/ux'
import { Avatar, BrandMark, Button, Icon } from '../../ui'
import type { FormProps, PatternMeta } from '../types'

export const meta: PatternMeta = {
  label: 'Conversational',
  description: 'One question at a time as a chat transcript; answers become bubbles you can revisit. Feels guided and human — good for onboarding and AI-native products.',
}

export default function FormConversational({ groups, values, errors, setValue, validate, onSubmit, onCancel, submitting }: FormProps) {
  const copy = useCopy()
  const fields = groups.flatMap((g) => g.fields.map((f) => ({ f, g: g.id })))
  const [at, setAt] = useState(0)
  const end = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (at > 0) end.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [at])
  const done = at >= fields.length
  const show = (v: unknown) => (Array.isArray(v) ? v.join(', ') || '—' : typeof v === 'boolean' ? (v ? '✓' : '✗') : (v as string) || '—')

  const advance = () => {
    const cur = fields[at]
    if (cur.f.required) {
      const v = values[cur.f.id]
      if (v === undefined || v === '') return validate([cur.g])
    }
    setAt(at + 1)
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-5">
      {fields.slice(0, Math.min(at, fields.length)).map(({ f }, i) => (
        <div key={f.id} className="space-y-3">
          <div className="flex items-start gap-3">
            <BrandMark size={28} withName={false} />
            <div className="rounded-card rounded-tl-none bg-surface-2 px-4 py-2.5 text-sm">{f.ask ?? f.label}</div>
          </div>
          <div className="flex items-start justify-end gap-3">
            <button type="button" onClick={() => setAt(i)} className="rounded-card rounded-tr-none bg-primary px-4 py-2.5 text-left text-sm text-primary-fg hover:opacity-90">
              {show(values[f.id])}
            </button>
            <Avatar person={copy.app.user} size={28} />
          </div>
        </div>
      ))}
      {!done ? (
        <div className="enter space-y-3" key={at}>
          <div className="flex items-start gap-3">
            <BrandMark size={28} withName={false} />
            <div className="rounded-card rounded-tl-none bg-surface-2 px-4 py-2.5 text-sm">{fields[at].f.ask ?? fields[at].f.label}</div>
          </div>
          <form
            className="card ml-10 border border-border p-4"
            onSubmit={(e) => {
              e.preventDefault()
              advance()
            }}
          >
            <Field field={fields[at].f} value={values[fields[at].f.id]} error={errors[fields[at].f.id]} onChange={(v) => setValue(fields[at].f.id, v)} hideLabel={fields[at].f.type !== 'toggle'} />
            <div className="mt-4 flex items-center justify-between">
              <span className="font-mono text-xs text-fg-subtle">
                {at + 1}/{fields.length} · Enter ↵
              </span>
              <div className="flex gap-2">
                {!fields[at].f.required && (
                  <Button variant="ghost" size="sm" onClick={() => setAt(at + 1)}>
                    Skip
                  </Button>
                )}
                <Button variant="primary" size="sm" type="submit" iconOnly icon="send" aria-label={copy.ui.next} />
              </div>
            </div>
          </form>
        </div>
      ) : (
        <div className="enter ml-10 flex flex-wrap items-center gap-3">
          <Button variant="primary" icon="check" loading={submitting} onClick={onSubmit}>
            {copy.ui.submit}
          </Button>
          <Button variant="ghost" onClick={onCancel}>
            {copy.ui.cancel}
          </Button>
        </div>
      )}
      <div ref={end} />
      <span className="hidden">
        <Icon name="chat" />
      </span>
    </div>
  )
}
