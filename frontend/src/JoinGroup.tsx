import { useState, type SubmitEvent } from 'react'
import { findByLink, isMember, type Group } from './groups'
import SolidButton from './SolidButton'

type JoinGroupProps = {
  groups: Group[]
  onJoin: (group: Group) => void
}

function JoinGroup({ groups, onJoin }: JoinGroupProps) {
  const [link, setLink] = useState('')
  const found = findByLink(groups, link)
  const canJoin = found !== undefined && !isMember(found)

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault()
    if (canJoin) onJoin(found)
  }

  return (
    <form onSubmit={handleSubmit} className="mb-4 rounded-2xl bg-soft px-6 py-5.5">
      <label htmlFor="invite" className="mb-2 block font-display text-lg font-bold">
        Paste your invite link
      </label>
      <input
        id="invite"
        autoFocus
        autoComplete="off"
        placeholder="https://"
        value={link}
        onChange={(event) => setLink(event.target.value)}
        className="block w-full rounded-lg border-2 border-ink bg-page px-3.5 py-2.75 placeholder:text-quiet"
      />
      <div aria-live="polite" className="mt-3 wrap-anywhere">
        {link.trim() === '' && <p>Groups are private. Ask someone in the group for the link.</p>}
        {link.trim() !== '' && !found && <p>This link doesn't work. Ask for a new one.</p>}
        {found && !canJoin && <p>You're already in {found.name}.</p>}
        {found && canJoin && (
          <>
            <p className="font-display text-xl font-extrabold">{found.name}</p>
            <p>{found.players.map((player) => player.name).join(', ')}</p>
            <p className="mb-3 text-quiet">Your results will count from today.</p>
            <SolidButton type="submit">Join group</SolidButton>
          </>
        )}
      </div>
    </form>
  )
}

export default JoinGroup
