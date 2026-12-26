import { useState } from 'react'
import { position, ranking, total, you, type Group } from './groups'

type YourGroupsProps = {
  groups: Group[]
}

function YourGroups({ groups }: YourGroupsProps) {
  const [openId, setOpenId] = useState('')
  const openGroup = groups.find((group) => group.id === openId)

  return (
    <section className="mt-14">
      <h2 className="mb-4 font-display text-3xl font-extrabold">Your groups</h2>

      <div className="grid gap-3 md:grid-cols-3">
        {groups.map((group) => {
          const isOpen = group.id === openId
          return (
            <button
              key={group.id}
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? '' : group.id)}
              className={`cursor-pointer rounded-xl border-2 px-4.5 py-4 text-left ${
                isOpen ? 'border-ink bg-ink text-page' : 'border-line bg-page hover:border-ink'
              }`}
            >
              <span className="block font-display text-xl font-extrabold">{group.name}</span>
              <span className="block">{group.players.map((player) => player.name).join(', ')}</span>
              <span className="block">
                You're #{position(group, you)} of {group.players.length} today
              </span>
            </button>
          )
        })}
      </div>

      {openGroup && (
        <div className="mt-8">
          <h3 className="mb-4 font-display text-2xl font-extrabold">{openGroup.name}</h3>
          <ol className="grid gap-1">
            {ranking(openGroup).map((player) => (
              <li
                key={player.name}
                className={`flex items-center gap-4 rounded-xl px-4 py-3 ${
                  player === you ? 'bg-soft font-bold' : ''
                }`}
              >
                <span className="w-6 font-display text-xl font-bold">
                  {position(openGroup, player)}
                </span>
                <span className="grow">{player.name}</span>
                <span className="font-display text-2xl font-extrabold tabular-nums">
                  {total(player).toFixed(1)}
                </span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  )
}

export default YourGroups