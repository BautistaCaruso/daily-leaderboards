import { games } from './games'

function GamesBar() {
  return (
    <ul className="grid grid-cols-3 gap-2 md:grid-cols-5 lg:grid-cols-9">
      {games.map((game) => (
        <li key={game.name}>
          <a
            href={game.url}
            target="_blank"
            rel="noopener"
            aria-label={`Play ${game.name}. Opens in a new tab`}
            style={{ backgroundColor: game.color }}
            className="flex aspect-square flex-col items-center justify-between rounded-xl px-1.5 py-3 text-center transition-transform hover:-translate-y-1 motion-reduce:transition-none"
          >
            <span className="grid min-h-[2.2em] place-items-center leading-tight font-bold">
              {game.name}
            </span>
            <span className="grid h-10 place-items-center rounded-lg bg-white px-4 font-display font-bold">
              Play
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export default GamesBar