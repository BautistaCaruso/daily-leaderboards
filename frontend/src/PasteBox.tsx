import { useState } from 'react'

function PasteBox() {
  const [text, setText] = useState('')

  return (
    <section className="grid gap-5 rounded-2xl bg-soft p-5 md:grid-cols-2 md:gap-8 md:p-7">
      <div>
        <h2 className="mb-3.5 font-display text-3xl font-extrabold">
          <label htmlFor="paste">Paste your result</label>
        </h2>
        <textarea
          id="paste"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Copy the share text from your game and paste it here"
          className="block h-28 w-full resize-y rounded-lg border-2 border-ink bg-page px-3.5 py-3 placeholder:text-quiet"
        />
      </div>

      <div className="self-center" aria-live="polite">
        {text.trim() === '' ? (
          <>
            <h3 className="mb-1.5 font-display text-xl font-extrabold">One paste per game</h3>
            <p>
              Play a game, copy its share text and paste it here. You'll see your grade before you
              save it.
            </p>
          </>
        ) : (
          <>
            <h3 className="mb-1.5 font-display text-xl font-extrabold">Your preview</h3>
            <p className="mb-3">Your grade will appear here.</p>
            <button
              type="button"
              onClick={() => setText('')}
              aria-label="Discard result"
              title="Discard result"
              className="grid size-11.5 cursor-pointer place-items-center rounded-lg border-2 border-danger bg-page text-danger hover:bg-danger/10"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="size-5 fill-none stroke-current stroke-2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" />
              </svg>
            </button>
          </>
        )}
      </div>
    </section>
  )
}

export default PasteBox