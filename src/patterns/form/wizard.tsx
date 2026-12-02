import { useState } from 'react'
import { useCopy } from '../../engine/StyleProvider'
import { Field } from '../../specimen/ux'
import { Button, Card, Icon, cx } from '../../ui'
import type { FormProps, PatternMeta } from '../types'

export const meta: PatternMeta = {
  label: 'Stepped wizard',
  description: 'One group per step with a numbered stepper, per-step validation, and a final review step. Guides newcomers; lowers perceived effort.',
}

export default function FormWizard({ groups, values, errors, setValue, validate, onSubmit, onCancel, submitting }: FormProps) {
  const copy = useCopy()
  const [step, setStep] = useState(0)
  const steps = [...groups.map((g) => g.title), copy.ui.submit]
  const isReview = step === groups.length
  const g = groups[step]
  const show = (v: unknown) => (Array.isArray(v) ? v.join(', ') || '—' : typeof v === 'boolean' ? (v ? '✓' : '—') : (v as string) || '—')

  return (
    <div className="mx-auto max-w-2xl">
      <ol className="mb-8 flex items-center gap-2">
        {steps.map((s, i) => (
          <li key={s} className="flex flex-1 items-center gap-2 last:flex-none">
            <span
              className={cx(
                'grid size-8 shrink-0 place-items-center rounded-full border text-xs font-semibold transition-colors',
                i < step ? 'border-primary bg-primary text-primary-fg' : i === step ? 'border-primary text-primary' : 'border-border-strong text-fg-subtle',
              )}
            >
              {i < step ? <Icon name="check" /> : i + 1}
            </span>
            <span className={cx('ui-label hidden text-sm sm:inline', i === step ? 'font-semibold' : 'text-fg-muted')}>{s}</span>
            {i < steps.length - 1 && <span className={cx('h-px flex-1', i < step ? 'bg-primary' : 'bg-border')} />}
          </li>
        ))}
      </ol>
      <Card className="p-6 sm:p-8">
        <div key={step} className="enter">
          {isReview ? (
            <>
              <h2 className="heading text-2xl">{copy.ui.submit}</h2>
              <dl className="mt-6 divide-y divide-border">
                {groups.flatMap((gr) => gr.fields).map((f) => (
                  <div key={f.id} className="flex justify-between gap-6 py-2.5 text-sm">
                    <dt className="text-fg-muted">{f.label}</dt>
                    <dd className="text-right font-medium">{show(values[f.id])}</dd>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            <>
              <div className="text-xs text-fg-muted">
                {copy.ui.step} {step + 1} {copy.ui.of} {steps.length}
              </div>
              <h2 className="heading mt-1 text-2xl">{g.title}</h2>
              <p className="prose-muted mt-1 text-sm">{g.description}</p>
              <div className="mt-6 space-y-5">
                {g.fields.map((f) => (
                  <Field key={f.id} field={f} value={values[f.id]} error={errors[f.id]} onChange={(v) => setValue(f.id, v)} />
                ))}
              </div>
            </>
          )}
        </div>
      </Card>
      <div className="mt-6 flex items-center justify-between">
        <Button variant="ghost" icon={step ? 'left' : undefined} onClick={() => (step ? setStep(step - 1) : onCancel())}>
          {step ? copy.ui.back : copy.ui.cancel}
        </Button>
        {isReview ? (
          <Button variant="primary" icon="check" loading={submitting} onClick={onSubmit}>
            {copy.ui.submit}
          </Button>
        ) : (
          <Button variant="primary" iconRight="right" onClick={() => validate([g.id]) && setStep(step + 1)}>
            {copy.ui.next}
          </Button>
        )}
      </div>
    </div>
  )
}
