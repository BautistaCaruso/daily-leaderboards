import { useState } from 'react'
import type { Group } from './groups'
import OutlineButton from './OutlineButton'
import SolidButton from './SolidButton'

type LeaveGroupProps = {
  group: Group
  onLeave: () => void
}

function LeaveGroup({ group, onLeave }: LeaveGroupProps) {
  const [isAsking, setIsAsking] = useState(false)
  const [hasStayed, setHasStayed] = useState(false)

  function stay() {
    setIsAsking(false)
    setHasStayed(true)
  }

  return (
    <div className="mt-9 border-t border-line pt-4">
      {isAsking ? (
        <>
          <h4 className="font-display text-xl font-extrabold wrap-anywhere">
            Leave {group.name}?
          </h4>
          <p className="mt-1.5 mb-3">
            {group.players.length === 1
              ? "You're the only member, so the group will be deleted."
              : "You'll disappear from its leaderboard. To come back you'll need an invite link, and your results will count from that day."}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <SolidButton isDanger onClick={onLeave}>
              Leave group
            </SolidButton>
            <OutlineButton autoFocus onClick={stay}>
              Stay
            </OutlineButton>
          </div>
        </>
      ) : (
        // After "Stay", the keyboard focus comes back to this button.
        <OutlineButton isDanger autoFocus={hasStayed} onClick={() => setIsAsking(true)}>
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="size-5 fill-none stroke-current stroke-2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M10 4H5v16h5M15 8l4 4-4 4M19 12H10" />
          </svg>
          Leave group
        </OutlineButton>
      )}
    </div>
  )
}

export default LeaveGroup
