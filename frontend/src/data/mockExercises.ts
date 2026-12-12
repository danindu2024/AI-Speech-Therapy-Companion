import type { Exercise } from '../types'

export const mockExercises: Exercise[] = [
  {
    id: 'ex-1',
    title: 'R sound: initial position',
    description: 'Practice words that start with R, such as "rabbit" and "red".',
    targets: ['/r/'],
    difficulty: 'easy',
    archived: false,
  },
  {
    id: 'ex-2',
    title: 'S blends',
    description: 'Practice "st", "sp" and "sk" clusters in short phrases.',
    targets: ['/s/', 'blends'],
    difficulty: 'medium',
    archived: false,
  },
  {
    id: 'ex-3',
    title: 'TH in sentences',
    description: 'Read full sentences that contain "th" sounds.',
    targets: ['/θ/', '/ð/'],
    difficulty: 'hard',
    archived: false,
  },
  {
    id: 'ex-4',
    title: 'L sound: final position',
    description: 'Practice words that end in L, such as "ball" and "bell".',
    targets: ['/l/'],
    difficulty: 'medium',
    archived: true,
  },
]