import { useRef, useState, type SubmitEvent } from 'react'
import SolidButton from './SolidButton'

type CreateGroupProps = {
  onCreate: (name: string) => void
}

function CreateGroup({ onCreate }: CreateGroupProps) {
  const [name, setName] = useState('')
  const [isMissing, setIsMissing] = useState(false)
  const input = useRef<HTMLInputElement>(null)

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault() // the browser would reload the page
    if (name.trim() === '') {
      setIsMissing(true)
      input.current?.focus()
      return
    }
    onCreate(name.trim())
  }

  return (
    <form onSubmit={handleSubmit} className="mb-4 rounded-2xl bg-soft px-6 py-5.5">
      <label htmlFor="group-name" className="mb-2 block font-display text-lg font-bold">
        Name your group
      </label>
      <input
        ref={input}
        id="group-name"
        autoFocus
        autoComplete="off"
        maxLength={30}
        aria-describedby="group-name-note"
        value={name}
        onChange={(event) => setName(event.target.value)}
        className="block w-full rounded-lg border-2 border-ink bg-page px-3.5 py-2.75"
      />
      <p id="group-name-note" aria-live="polite" className="my-3">
        {isMissing ? 'Write a name for your group.' : "You'll get a link to invite people."}
      </p>
      <SolidButton type="submit">Create group</SolidButton>
    </form>
  )
}

export default CreateGroup
