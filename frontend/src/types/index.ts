export type Role = 'patient' | 'therapist'
export type Difficulty = 'easy' | 'medium' | 'hard'

export type Exercise = {
  id: string
  title: string
  description: string
  targets: string[] // phonemes, words or phrases to practise
  difficulty: Difficulty
  archived: boolean // SRS FR-EXL-2: archive, never hard-delete
}

// What the exercise form edits: everything except the fields the app sets itself.
export type ExerciseDraft = Omit<Exercise, 'id' | 'archived'>

export type Assignment = {
  id: string
  exerciseId: string
  patientId: string
  dueDate?: string // optional, like `excited?` in your Greeting example
  targetReps: number
  completed: boolean
}