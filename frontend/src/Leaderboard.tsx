import { useLayoutEffect, useRef } from 'react'
import { games } from './games'
import { average, position, ranking, total, you, type Group } from './groups'

type GradeSquareProps = {
  name: string
  color: string
  grade: number
}

// 6 is shown as 6.0, but a perfect 10 stays as 10.
function formatGrade(grade: number) {
  return grade === 10 ? '10' : grade.toFixed(1)
}

function GradeSquare({ name, color, grade }: GradeSquareProps) {
  const played = grade > 0

  return (
    <div
      style={{ backgroundColor: played ? color : undefined }}
      className={`flex size-15 shrink-0 flex-col items-center justify-between rounded-lg border-2 px-0.5 pt-0.5 pb-1 text-center md:size-20 ${
        played ? 'border-transparent' : 'border-dashed border-line text-quiet'
      }`}
    >
      <span className="grid min-h-[2.1em] place-items-center text-[11px] leading-tight md:text-[13px]">
        {name}
      </span>
      <span className="font-display text-xl leading-none font-extrabold md:text-2xl">
        {played ? formatGrade(grade) : '–'}
      </span>
    </div>
  )
}
type ScoreBarProps = {
  percent: number
}

function ScoreBar({ percent }: ScoreBarProps) {
  return (
    <div className="my-1.5 h-10 w-full overflow-hidden rounded-lg bg-line/50">
      <div style={{ width: `${percent}%` }} className="h-full rounded-lg bg-action" />
    </div>
  )
}

type LeaderboardProps = {
  group: Group
  showBars: boolean
  showAverage: boolean
}

function Leaderboard({ group, showBars, showAverage }: LeaderboardProps) {
  const list = useRef<HTMLOListElement>(null)
  const tops = useRef(new Map<Element, number>())

  // When a row changes place, it slides there from where it was.
  useLayoutEffect(() => {
    if (!list.current) return
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches

    for (const row of list.current.querySelectorAll('li')) {
      const before = tops.current.get(row)
      const now = row.offsetTop
      tops.current.set(row, now)
      if (still || before === undefined || before === now) continue
      row.animate([{ transform: `translateY(${before - now}px)` }, { transform: 'none' }], {
        duration: 450,
        easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
      })
    }
  })

  return (
    <ol ref={list} className="relative grid gap-1">
      {ranking(group).map((player) => (
        <li
          key={player.name}
          className={`flex flex-wrap items-center gap-3 rounded-xl px-2.5 py-2 md:px-4 xl:flex-nowrap ${
            player === you ? 'bg-soft' : 'bg-page'
          }`}
        >
          <span className="w-6 font-display text-xl font-bold">{position(group, player)}</span>
          <span className={`grow xl:w-14 xl:grow-0 ${player === you ? 'font-bold' : ''}`}>
            {player.name}
          </span>
          <div className="order-last flex w-full flex-wrap gap-1.5 md:gap-2 xl:order-none xl:w-auto xl:grow xl:justify-between">
            {showBars ? (
              <ScoreBar percent={average(player) * 10} />
            ) : (
              games.map((game, i) => (
                <GradeSquare
                  key={game.name}
                  name={game.name}
                  color={game.color}
                  grade={player.grades[i]}
                />
              ))
            )}
          </div>
          <span className="w-19 text-right font-display text-2xl font-extrabold tabular-nums">
            {showAverage ? average(player).toFixed(2) : total(player).toFixed(1)}
          </span>
        </li>
      ))}
    </ol>
  )
}

export default Leaderboard