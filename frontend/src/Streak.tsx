import { bestStreak, currentStreak, dayLevel, type Day } from './days'
import { games } from './games'

type StreakProps = {
  days: Day[]
}

const levelColors = ['bg-day-0', 'bg-day-1', 'bg-day-2', 'bg-day-3', 'bg-day-4']

function countDays(n: number) {
  return n === 1 ? '1 day' : `${n} days`
}

function describe(day: Day) {
  const date = day.date.toLocaleDateString('en', { month: 'long', day: 'numeric' })
  if (day.played === 0) return `${date}: no games played`
  return `${date}: ${day.points} points, ${day.played} of ${games.length} games`
}

function Streak({ days }: StreakProps) {
  return (
    <section>
      <h2 className="font-display text-3xl font-extrabold">
        {countDays(currentStreak(days))} in a row
      </h2>
      <p className="mt-1.5 mb-3.5">Your best streak is {countDays(bestStreak(days))}.</p>
      <ol className="grid grid-cols-10 gap-1.25">
        {days.map((day, i) => (
          <li
            key={day.date.toDateString()}
            title={describe(day)}
            className={`aspect-square rounded-md ${levelColors[dayLevel(day)]} ${
              i === days.length - 1 ? 'outline-2 outline-offset-1 outline-ink' : ''
            }`}
          >
            <span className="sr-only">{describe(day)}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Streak