import { useState } from 'react'
import ExerciseCard from '../components/ExerciseCard'
import ExerciseForm from '../components/ExerciseForm'
import { mockExercises } from '../data/mockExercises'
import type { Difficulty, Exercise, ExerciseDraft } from '../types'

// Only 'edit' carries an id, so TypeScript won't let us read one in the other modes.
type FormMode =
  | { kind: 'closed' }
  | { kind: 'create' }
  | { kind: 'edit'; id: string }

export default function TherapistDashboard() {
  const [exercises, setExercises] = useState<Exercise[]>(mockExercises)
  const [difficulty, setDifficulty] = useState<'all' | Difficulty>('all')
  const [showArchived, setShowArchived] = useState(false)
  const [formMode, setFormMode] = useState<FormMode>({ kind: 'closed' })

  const editing =
    formMode.kind === 'edit' ? exercises.find((e) => e.id === formMode.id) : undefined

  function toggleArchive(id: string) {
    setExercises((prev) =>
      prev.map((e) => (e.id === id ? { ...e, archived: !e.archived } : e)),
    )
  }

  function saveExercise(draft: ExerciseDraft) {
    if (formMode.kind === 'edit') {
      setExercises((prev) =>
        prev.map((e) => (e.id === formMode.id ? { ...e, ...draft } : e)),
      )
    } else {
      // Make the id here, not inside the updater: StrictMode runs updaters twice.
      const created: Exercise = { ...draft, id: crypto.randomUUID(), archived: false }
      setExercises((prev) => [created, ...prev])
    }
    // Don't let the current filter hide what was just saved.
    if (difficulty !== 'all' && difficulty !== draft.difficulty) setDifficulty('all')
    setFormMode({ kind: 'closed' })
  }

  const visible = exercises.filter(
    (e) =>
      (showArchived || !e.archived) &&
      (difficulty === 'all' || e.difficulty === difficulty),
  )

  return (
    <>
      <h1>Exercise library</h1>

      {formMode.kind !== 'closed' && (
        <ExerciseForm
          key={formMode.kind === 'edit' ? formMode.id : 'new'} // new key = fresh fields
          initial={editing}
          onSave={saveExercise}
          onCancel={() => setFormMode({ kind: 'closed' })}
        />
      )}

      <div className="toolbar">
        <button onClick={() => setFormMode({ kind: 'create' })}>New exercise</button>

        <label>
          Difficulty{' '}
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as 'all' | Difficulty)}
          >
            <option value="all">All</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </label>

        <label>
          <input
            type="checkbox"
            checked={showArchived}
            onChange={(e) => setShowArchived(e.target.checked)}
          />{' '}
          Show archived
        </label>
      </div>

      {visible.length === 0 ? (
        <p>No exercises match these filters.</p>
      ) : (
        visible.map((e) => (
          <ExerciseCard
            key={e.id}
            exercise={e}
            onEdit={(id) => setFormMode({ kind: 'edit', id })}
            onToggleArchive={toggleArchive}
          />
        ))
      )}
    </>
  )
}