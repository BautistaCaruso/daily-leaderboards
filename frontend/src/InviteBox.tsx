import { useRef, useState } from 'react'
import { inviteLink, type Group } from './groups'
import SolidButton from './SolidButton'

type InviteBoxProps = {
  group: Group
}

function InviteBox({ group }: InviteBoxProps) {
  const [isCopied, setIsCopied] = useState(false)
  const input = useRef<HTMLInputElement>(null)

  async function copy() {
    try {
      await navigator.clipboard.writeText(inviteLink(group))
      setIsCopied(true)
    } catch {
      input.current?.focus() // the browser blocked copying: leave the link selected
    }
  }

  return (
    <div className="rounded-2xl bg-soft px-6 py-5.5">
      <label htmlFor="invite-link" className="mb-2 block font-display text-lg font-bold">
        {group.players.length === 1
          ? 'Your group is ready. Send this link to invite people'
          : 'Invite people with this link'}
      </label>
      <div className="flex gap-2.5">
        <input
          ref={input}
          id="invite-link"
          readOnly
          value={inviteLink(group)}
          onFocus={(event) => event.target.select()}
          className="w-full min-w-0 rounded-lg border-2 border-ink bg-page px-3.5 py-2.75"
        />
        <SolidButton onClick={copy}>{isCopied ? 'Copied' : 'Copy link'}</SolidButton>
      </div>
    </div>
  )
}

export default InviteBox
