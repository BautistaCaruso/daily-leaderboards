import { useId } from 'react'
import { levelColors, levelLabel } from './days'

function ColorRules() {
  const id = useId()

  return (
    <>
      <button
        type="button"
        popoverTarget={id}
        aria-label="How the colors work"
        className="grid size-6 cursor-pointer place-items-center rounded-full border-2 border-quiet text-sm leading-none font-bold text-quiet hover:border-ink hover:text-ink"
      >
        i
      </button>
      <div
        id={id}
        popover="auto"
        className="m-auto w-75 rounded-xl border-2 border-ink bg-page px-4.5 py-4 text-ink supports-[position-area:bottom]:m-2.5 [position-area:bottom_span-right] [position-try-fallbacks:flip-inline,flip-block,flip-block_flip-inline]"
      >
        <h3 className="mb-2 font-display text-lg font-extrabold">How the colors work</h3>
        <p>
          The stronger the color, the more points you got that day. Play more games and play them
          well to fill it.
        </p>
        <ul className="mt-3.5 grid gap-1.5">
          {levelColors.map((color, level) => (
            <li key={color} className="flex items-center gap-2.5">
              <span className={`size-6 rounded-md ${color}`} />
              {levelLabel(level)}
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default ColorRules