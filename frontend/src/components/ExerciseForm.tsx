import { useState, type FormEvent } from 'react'
import { parseTargets, validateExercise, type ExerciseErrors } from '../lib/validateExercise'
import type { Difficulty, ExerciseDraft } from '../types'

type Props = {
  initial?: ExerciseDraft // present when editing, absent when creating
  onSave: (draft: ExerciseDraft) => void
  onCancel: () => void
}

// What the inputs hold. Targets stay as raw text while the user is typing.
type Values = {
  title: string
  description: string
  targets: string
  difficulty: Difficulty
}

export default function ExerciseForm({ initial, onSave, onCancel }: Props) {
  // `initial` is only read on the first render. The parent changes `key` to reset the form.
  const [values, setValues] = useState<Values>({
    title: initial?.title ?? '',
    description: initial?.description ?? '',
    targets: initial?.targets.join(', ') ?? '',
    difficulty: initial?.difficulty ?? 'easy',
  })
  const [errors, setErrors] = useState<ExerciseErrors>({})

  function update<K extends keyof Values>(field: K, value: Values[K]) {
    setValues((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault() // stop the browser from reloading the page

    const draft: ExerciseDraft = {
      title: values.title.trim(),
      description: values.description.trim(),
      targets: parseTargets(values.targets),
      difficulty: values.difficulty,
    }

    const found = validateExercise(draft)
    setErrors(found)

    const firstInvalid = Object.keys(found)[0]
    if (firstInvalid) {
      // Move the cursor to the first problem so it isn't missed.
      const field = event.currentTarget.elements.namedItem(firstInvalid) as HTMLElement
      field.focus()
      return
    }
    onSave(draft)
  }

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <h2>{initial ? 'Edit exercise' : 'New exercise'}</h2>

      <div className="field">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          autoFocus
          value={values.title}
          onChange={(e) => update('title', e.target.value)}
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? 'title-error' : undefined}
        />
        {errors.title && <p id="title-error" className="error">{errors.title}</p>}
      </div>

      <div className="field">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          rows={3}
          value={values.description}
          onChange={(e) => update('description', e.target.value)}
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? 'description-error' : undefined}
        />
        {errors.description && (
          <p id="description-error" className="error">{errors.description}</p>
        )}
      </div>

      <div className="field">
        <label htmlFor="targets">Targets</label>
        <input
          id="targets"
          name="targets"
          value={values.targets}
          onChange={(e) => update('targets', e.target.value)}
          aria-invalid={Boolean(errors.targets)}
          aria-describedby={errors.targets ? 'targets-hint targets-error' : 'targets-hint'}
        />
        <p id="targets-hint" className="hint">Separate with commas, for example: /r/, /l/</p>
        {errors.targets && <p id="targets-error" className="error">{errors.targets}</p>}
      </div>

      <div className="field">
        <label htmlFor="difficulty">Difficulty</label>
        <select
          id="difficulty"
          value={values.difficulty}
          onChange={(e) => update('difficulty', e.target.value as Difficulty)}
        >
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
      </div>

      <div className="actions">
        <button type="submit">{initial ? 'Save changes' : 'Add exercise'}</button>
        <button type="button" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  )
}
