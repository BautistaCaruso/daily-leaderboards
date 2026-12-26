import type { ReactNode } from 'react'

type OutlineButtonProps = {
  onClick: () => void
  children: ReactNode
}

function OutlineButton({ onClick, children }: OutlineButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex cursor-pointer items-center gap-2 rounded-lg border-2 border-ink bg-page px-3 py-1.5 font-bold hover:bg-soft"
    >
      {children}
    </button>
  )
}

export default OutlineButton