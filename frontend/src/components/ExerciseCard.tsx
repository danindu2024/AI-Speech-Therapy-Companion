import type { Exercise } from '../types'

type Props = {
  exercise: Exercise
  onEdit: (id: string) => void
  onToggleArchive: (id: string) => void
}

export default function ExerciseCard({ exercise, onEdit, onToggleArchive }: Props) {
  return (
    <article className={exercise.archived ? 'card card--archived' : 'card'}>
      <h3>{exercise.title}</h3>
      <p>{exercise.description}</p>
      <div>
        {exercise.targets.map((t) => (
          <span key={t} className="chip">{t}</span>
        ))}
        <span className="chip">{exercise.difficulty}</span>
      </div>
      <div className="actions card-actions">
        <button onClick={() => onEdit(exercise.id)}>Edit</button>
        <button onClick={() => onToggleArchive(exercise.id)}>
          {exercise.archived ? 'Restore' : 'Archive'}
        </button>
      </div>
    </article>
  )
}