import { useRef, useState } from 'react'
import CreateGroup from './CreateGroup'
import { isMember, newGroup, position, sampleGroups, you, type Group } from './groups'
import GroupStreaks from './GroupStreaks'
import InviteBox from './InviteBox'
import JoinGroup from './JoinGroup'
import Leaderboard from './Leaderboard'
import LeaveGroup from './LeaveGroup'
import OutlineButton from './OutlineButton'

const barsIcon = 'M0 2h18v4H0zM0 7h12v4H0zM0 12h7v4H0z'
const squaresIcon = 'M0 0h8v8H0zM10 0h8v8h-8zM0 10h8v8H0zM10 10h8v8h-8z'

function YourGroups() {
  const [groups, setGroups] = useState(sampleGroups)
  const [openForm, setOpenForm] = useState<'none' | 'create' | 'join'>('none')
  const [leftName, setLeftName] = useState('') // the group you just left
  const note = useRef<HTMLParagraphElement>(null)
  const [openId, setOpenId] = useState('')
  const [showBars, setShowBars] = useState(false)
  const [showAverage, setShowAverage] = useState(false)
  const yourGroups = groups.filter(isMember)
  const openGroup = yourGroups.find((group) => group.id === openId)
  const isAlone = openGroup?.players.length === 1

  function enterGroup(group: Group) {
    setOpenId(group.id)
    setOpenForm('none')
    setLeftName('')
  }

  function createGroup(name: string) {
    const group = newGroup(name)
    setGroups([...groups, group])
    enterGroup(group)
  }

  function joinGroup(group: Group) {
    const joined = { ...group, players: [you, ...group.players] }
    setGroups(groups.map((other) => (other.id === group.id ? joined : other)))
    enterGroup(joined)
  }

  function leaveGroup(group: Group) {
    const left = { ...group, players: group.players.filter((player) => player !== you) }
    const updated = groups.map((other) => (other.id === group.id ? left : other))
    setGroups(updated.filter((other) => other.players.length > 0)) // an empty group is deleted
    setOpenId('')
    setLeftName(group.name)
    note.current?.focus() // the button that was clicked is about to disappear
  }

  return (
    <section className="mt-14">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <h2 className="grow font-display text-3xl font-extrabold">Your groups</h2>
        <OutlineButton
          expanded={openForm === 'create'}
          onClick={() => setOpenForm(openForm === 'create' ? 'none' : 'create')}
        >
          {openForm === 'create' ? 'Cancel' : 'Create a group'}
        </OutlineButton>
        <OutlineButton
          expanded={openForm === 'join'}
          onClick={() => setOpenForm(openForm === 'join' ? 'none' : 'join')}
        >
          {openForm === 'join' ? 'Cancel' : 'Join a group'}
        </OutlineButton>
      </div>

      {openForm === 'create' && <CreateGroup onCreate={createGroup} />}
      {openForm === 'join' && <JoinGroup groups={groups} onJoin={joinGroup} />}

      <p ref={note} role="status" tabIndex={-1} className="wrap-anywhere outline-none">
        {leftName && <span className="mb-4 block">You left {leftName}.</span>}
      </p>

      {yourGroups.length === 0 && (
        <p>You're not in any group. Create one, or join one with an invite link.</p>
      )}
      <div className="grid gap-3 md:grid-cols-3">
        {yourGroups.map((group) => {
          const isOpen = group.id === openId
          return (
            <button
              key={group.id}
              type="button"
              autoFocus={isOpen} // a card that starts open is a group you just created or joined
              aria-expanded={isOpen}
              onClick={() => {
                setOpenId(isOpen ? '' : group.id)
                setLeftName('')
              }}
              className={`cursor-pointer rounded-xl border-2 px-4.5 py-4 text-left ${
                isOpen ? 'border-ink bg-ink text-page' : 'border-line bg-page hover:border-ink'
              }`}
            >
              <span className="block font-display text-xl font-extrabold wrap-anywhere">{group.name}</span>
              <span className="block">{group.players.map((player) => player.name).join(', ')}</span>
              <span className="block">
                {group.players.length === 1
                  ? 'Only you so far'
                  : `You're #${position(group, you)} of ${group.players.length} today`}
              </span>
            </button>
          )
        })}
      </div>
      {openGroup && (
        <div key={openGroup.id} className="mt-8 motion-safe:animate-reveal">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <h3 className="grow font-display text-2xl font-extrabold wrap-anywhere">{openGroup.name}</h3>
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
          {isAlone && (
            <div className="mb-6">
              <InviteBox group={openGroup} />
            </div>
          )}
          <Leaderboard group={openGroup} showBars={showBars} showAverage={showAverage} />
          <GroupStreaks group={openGroup} />
          {!isAlone && (
            <div className="mt-8">
              <InviteBox group={openGroup} />
            </div>
          )}
          <LeaveGroup group={openGroup} onLeave={() => leaveGroup(openGroup)} />
        </div>
      )}
    </section>
  )
}

export default YourGroups