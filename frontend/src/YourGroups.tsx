import { useState } from 'react'
import { position, you, type Group } from './groups'
import Leaderboard from './Leaderboard'
import OutlineButton from './OutlineButton'
import GroupStreaks from './GroupStreaks'

const barsIcon = 'M0 2h18v4H0zM0 7h12v4H0zM0 12h7v4H0z'
const squaresIcon = 'M0 0h8v8H0zM10 0h8v8h-8zM0 10h8v8H0zM10 10h8v8h-8z'

type YourGroupsProps = {
  groups: Group[]
}

function YourGroups({ groups }: YourGroupsProps) {
  const [openId, setOpenId] = useState('')
  const [showBars, setShowBars] = useState(false)
  const [showAverage, setShowAverage] = useState(false)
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
        <div key={openGroup.id} className="mt-8 motion-safe:animate-reveal">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <h3 className="grow font-display text-2xl font-extrabold">{openGroup.name}</h3>
            <OutlineButton onClick={() => setShowAverage(!showAverage)}>
              {showAverage ? 'Show total' : 'Show average'}
            </OutlineButton>
            <OutlineButton onClick={() => setShowBars(!showBars)}>
              <svg viewBox="0 0 18 18" aria-hidden="true" className="size-4.5 fill-current">
                <path d={showBars ? squaresIcon : barsIcon} />
              </svg>
              {showBars ? 'Show squares' : 'Show bars'}
            </OutlineButton>
          </div>
          <Leaderboard group={openGroup} showBars={showBars} showAverage={showAverage} />
          <GroupStreaks group={openGroup} />
        </div>
      )}
    </section>
  )
}

export default YourGroups