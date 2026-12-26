import type { ReactNode } from 'react'

type SolidButtonProps = {
  type?: 'button' | 'submit'
  onClick?: () => void
  isDanger?: boolean
  children: ReactNode
}

function SolidButton({ type = 'button', onClick, isDanger = false, children }: SolidButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`min-w-29 shrink-0 cursor-pointer rounded-lg px-5 py-2.75 font-bold text-page ${
        isDanger ? 'bg-danger hover:bg-danger/90' : 'bg-action hover:bg-action/90'
      }`}
    >
      {children}
    </button>
  )
}

export default SolidButton
