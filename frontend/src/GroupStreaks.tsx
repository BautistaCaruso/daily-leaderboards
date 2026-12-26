import { useState } from 'react'
import ActivityMap from './ActivityMap'
import ColorRules from './ColorRules'
import { countDays, currentStreak } from './days'
import { you, type Group } from './groups'

type GroupStreaksProps = {
  group: Group
}

function GroupStreaks({ group }: GroupStreaksProps) {
  const [isOpen, setIsOpen] = useState(false)
  const players = [...group.players].sort((a, b) => currentStreak(b.days) - currentStreak(a.days))

  return (
    <div className="mt-8">
      <div className="flex items-center gap-2.5">
        <h4 className="font-display text-xl font-extrabold">
          <button
            type="button"
            aria-expanded={isOpen}
            onClick={() => setIsOpen(!isOpen)}
            className="flex cursor-pointer items-center gap-2 py-1"
          >
            <span
              aria-hidden="true"
              className={`transition-transform motion-reduce:transition-none ${isOpen ? 'rotate-90' : ''}`}
            >
              ›
            </span>
            Streaks
          </button>
        </h4>
        {isOpen && <ColorRules />}
      </div>

      {isOpen && (
        <ul className="mt-3 grid gap-0.5">
          {players.map((player) => (
            <li
              key={player.name}
              className={`flex flex-wrap items-center gap-3 rounded-xl px-2.5 py-2 md:flex-nowrap md:px-4 ${
                player === you ? 'bg-soft font-bold' : ''
              }`}
            >
              <span className="grow md:w-14 md:grow-0">{player.name}</span>
              <ActivityMap
                days={player.days}
                className="order-last w-full grid-cols-15 md:order-none md:w-auto md:grow md:grid-cols-30"
              />
              <span className="w-19 text-right font-bold">
                {countDays(currentStreak(player.days))}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default GroupStreaks