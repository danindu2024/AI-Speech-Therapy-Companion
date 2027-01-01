import type { ExerciseDraft } from '../types'

export const TITLE_MAX_LENGTH = 80

// Only the fields that can be wrong. A missing key means the field is fine.
export type ExerciseErrors = Partial<Record<'title' | 'description' | 'targets', string>>

// "/k/, /k/, , /g/" becomes ['/k/', '/g/'].
export function parseTargets(text: string): string[] {
  const targets = text
    .split(',')
    .map((t) => t.trim())
    .filter((t) => t !== '')
  return [...new Set(targets)] // a Set drops duplicates, which would clash as React keys
}

export function validateExercise(draft: ExerciseDraft): ExerciseErrors {
  const errors: ExerciseErrors = {}

  if (draft.title === '') {
    errors.title = 'Enter a title.'
  } else if (draft.title.length > TITLE_MAX_LENGTH) {
    errors.title = `Shorten the title to ${TITLE_MAX_LENGTH} characters or fewer.`
  }
  if (draft.description === '') {
    errors.description = 'Enter a description.'
  }
  if (draft.targets.length === 0) {
    errors.targets = 'Enter at least one target.'
  }

  return errors
}
