import type { Exercise } from '../types'

type Props = {
  exercise: Exercise
  onToggleArchive: (id: string) => void
}

export default function ExerciseCard({ exercise, onToggleArchive }: Props) {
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
      <button onClick={() => onToggleArchive(exercise.id)}>
        {exercise.archived ? 'Restore' : 'Archive'}
      </button>
    </article>
  )
}