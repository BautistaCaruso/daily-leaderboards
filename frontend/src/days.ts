import { games } from './games'

export type Day = {
  date: Date
  points: number
  played: number
}

// Days in a row with at least one game. If today has none yet, the streak is still alive.
export function currentStreak(days: Day[]) {
  let count = 0
  for (let i = days.length - 1; i >= 0; i--) {
    const isToday = i === days.length - 1
    if (days[i].played > 0) count++
    else if (!isToday) break
  }
  return count
}

export function bestStreak(days: Day[]) {
  let best = 0
  let count = 0
  for (const day of days) {
    count = day.played > 0 ? count + 1 : 0
    best = Math.max(best, count)
  }
  return best
}

export function countDays(n: number) {
  return n === 1 ? '1 day' : `${n} days`
}

// From 0 (no games) to 4 (best), by the points of the day.
export function dayLevel(day: Day) {
  const maxPoints = games.length * 10
  return Math.ceil((day.points / maxPoints) * 4)
}

// One background per level, from 0 to 4.
export const levelColors = ['bg-day-0', 'bg-day-1', 'bg-day-2', 'bg-day-3', 'bg-day-4']

// The points each level covers, as text for the color rules.
export function levelLabel(level: number) {
  if (level === 0) return 'No games played'
  const step = (games.length * 10) / 4
  const from = level === 1 ? 1 : Math.floor(step * (level - 1)) + 1
  return `${from} to ${Math.floor(step * level)} points`
}

// Made-up data until the backend sends real days: [points, games played], oldest first.
const sample = [
  [31, 5], [38, 5], [12, 2], [29, 4], [41, 6], [0, 0], [18, 3], [35, 5], [71, 9], [9, 1],
  [20, 4], [0, 0], [33, 5], [14, 2], [22, 5], [27, 4], [40, 6], [0, 0], [36, 5], [8, 1],
  [19, 3], [52, 7], [58, 8], [49, 6], [30, 5], [16, 2], [28, 4], [44, 6], [61, 8], [48, 7],
]

// Turns [points, games played] pairs into days that end today.
export function toDays(pairs: number[][]): Day[] {
  return pairs.map(([points, played], i) => {
    const date = new Date()
    date.setDate(date.getDate() - (pairs.length - 1 - i))
    return { date, points, played }
  })
}

export const sampleDays = toDays(sample)