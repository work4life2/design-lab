import { useCopy } from '../../engine/StyleProvider'
import { Field } from '../../specimen/ux'
import { Button, Card } from '../../ui'
import type { FormProps, PatternMeta } from '../types'

export const meta: PatternMeta = {
  label: 'Single page, sectioned',
  description: 'All fields on one page, grouped into sections with a description column. Sticky action bar. Best for experts.',
}

export default function FormSingle({ groups, values, errors, setValue, onSubmit, onCancel, submitting }: FormProps) {
  const copy = useCopy()
  return (
    <form
      className="mx-auto max-w-4xl"
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit()
      }}
    >
      <Card className="divide-y divide-border">
        {groups.map((g, gi) => (
          <section key={g.id} className="enter grid gap-6 p-6 md:grid-cols-[220px_1fr] md:p-8" style={{ ['--i' as string]: gi }}>
            <div>
              <h2 className="heading text-lg">{g.title}</h2>
              <p className="prose-muted mt-1 text-sm">{g.description}</p>
            </div>
            <div className="space-y-5">
              {g.fields.map((f) => (
                <Field key={f.id} field={f} value={values[f.id]} error={errors[f.id]} onChange={(v) => setValue(f.id, v)} />
              ))}
            </div>
          </section>
        ))}
      </Card>
      <div className="sticky bottom-0 mt-6 flex justify-end gap-3 py-4">
        <Button variant="ghost" onClick={onCancel}>
          {copy.ui.cancel}
        </Button>
        <Button variant="primary" type="submit" loading={submitting} icon="check">
          {copy.ui.submit}
        </Button>
      </div>
    </form>
  )
}
