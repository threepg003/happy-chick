import { useGameState } from './hooks/useGameState'
import { Game } from './components/Game'

export default function App() {
  const { eggs, isLaying, count, layEgg, reset } = useGameState()
  return <Game eggs={eggs} isLaying={isLaying} count={count} layEgg={layEgg} reset={reset} />
}
