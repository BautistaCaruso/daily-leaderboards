import ActivityMap from './ActivityMap'
import ColorRules from './ColorRules'
import { bestStreak, countDays, currentStreak, type Day } from './days'

type StreakProps = {
  days: Day[]
}

function Streak({ days }: StreakProps) {
  return (
    <section>
      <div className="flex items-center gap-2.5">
        <h2 className="font-display text-3xl font-extrabold">
          {countDays(currentStreak(days))} in a row
        </h2>
        <ColorRules />
      </div>
      <p className="mt-1.5 mb-3.5">Your best streak is {countDays(bestStreak(days))}.</p>
      <ActivityMap days={days} className="grid-cols-10" />
    </section>
  )
}

export default Streak