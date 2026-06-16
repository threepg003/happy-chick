import { useGameState } from './hooks/useGameState'
import { Game } from './components/Game'

export default function App() {
  const { eggs, isLaying, count, message, clearMessage, layEgg, layEggAtChick, reset } = useGameState()
  return (
    <Game
      eggs={eggs}
      isLaying={isLaying}
      count={count}
      message={message}
      clearMessage={clearMessage}
      layEgg={layEgg}
      layEggAtChick={layEggAtChick}
      reset={reset}
    />
  )
}
