import { useState } from 'react'
import ExerciseCard from '../components/ExerciseCard'
import { mockExercises } from '../data/mockExercises'
import type { Difficulty, Exercise } from '../types'

export default function TherapistDashboard() {
  const [exercises, setExercises] = useState<Exercise[]>(mockExercises)
  const [difficulty, setDifficulty] = useState<'all' | Difficulty>('all')
  const [showArchived, setShowArchived] = useState(false)

  function toggleArchive(id: string) {
    setExercises((prev) =>
      prev.map((e) => (e.id === id ? { ...e, archived: !e.archived } : e)),
    )
  }

  const visible = exercises.filter(
    (e) =>
      (showArchived || !e.archived) &&
      (difficulty === 'all' || e.difficulty === difficulty),
  )

  return (
    <>
      <h1>Exercise library</h1>

      <div className="toolbar">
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
          <ExerciseCard key={e.id} exercise={e} onToggleArchive={toggleArchive} />
        ))
      )}
    </>
  )
}