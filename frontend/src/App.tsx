import { sampleDays } from './days'
import GamesBar from './GamesBar'
import PasteBox from './PasteBox'
import Streak from './Streak'
import YourGroups from './YourGroups'

function App() {
  return (
    <div className="mx-auto max-w-280 px-6 pb-20">
      <header className="flex items-center justify-between pt-5 pb-7">
        <span className="font-display text-xl font-extrabold">Daily Leaderboards</span>
      </header>
      <main>
        <h1 className="mb-4 font-display text-4xl font-extrabold">Play today's games</h1>
        <GamesBar />
        <div className="mt-7 grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_332px] lg:gap-14">
          <PasteBox />
          <Streak days={sampleDays} />
        </div>
        <YourGroups />
      </main>
    </div>
  )
}

export default App