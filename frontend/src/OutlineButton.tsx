import type { ReactNode } from 'react'

type OutlineButtonProps = {
  onClick: () => void
  expanded?: boolean // only for buttons that show and hide something
  children: ReactNode
}

function OutlineButton({ onClick, expanded, children }: OutlineButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={expanded}
      className="flex cursor-pointer items-center gap-2 rounded-lg border-2 border-ink bg-page px-3 py-1.5 font-bold hover:bg-soft"
    >
      {children}
    </button>
  )
}

export default OutlineButton