import type { ReactNode } from 'react'

type SolidButtonProps = {
  type?: 'button' | 'submit'
  onClick?: () => void
  children: ReactNode
}

function SolidButton({ type = 'button', onClick, children }: SolidButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      className="min-w-29 shrink-0 cursor-pointer rounded-lg bg-action px-5 py-2.75 font-bold text-page hover:bg-action/90"
    >
      {children}
    </button>
  )
}

export default SolidButton
