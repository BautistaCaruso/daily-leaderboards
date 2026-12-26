import type { ReactNode } from 'react'

type OutlineButtonProps = {
  onClick: () => void
  expanded?: boolean // only for buttons that show and hide something
  isDanger?: boolean
  autoFocus?: boolean
  children: ReactNode
}

function OutlineButton({
  onClick,
  expanded,
  isDanger = false,
  autoFocus = false,
  children,
}: OutlineButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={expanded}
      autoFocus={autoFocus}
      className={`flex cursor-pointer items-center gap-2 rounded-lg border-2 bg-page px-3 py-1.5 font-bold ${
        isDanger ? 'border-danger text-danger hover:bg-danger/10' : 'border-ink hover:bg-soft'
      }`}
    >
      {children}
    </button>
  )
}

export default OutlineButton