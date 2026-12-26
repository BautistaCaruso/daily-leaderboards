import { dayLevel, levelColors, type Day } from './days'
import { games } from './games'

type ActivityMapProps = {
  days: Day[]
  className: string
}

function describe(day: Day) {
  const date = day.date.toLocaleDateString('en', { month: 'long', day: 'numeric' })
  if (day.played === 0) return `${date}: no games played`
  return `${date}: ${day.points} points, ${day.played} of ${games.length} games`
}

function ActivityMap({ days, className }: ActivityMapProps) {
  return (
    <ol className={`grid gap-1.25 ${className}`}>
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
  )
}

export default ActivityMap