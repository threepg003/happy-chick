import type { EggData } from '../types/game'
import { Egg } from './Egg'
import { Chick } from './Chick'

interface GroundProps {
  eggs: EggData[]
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void
  onChickClick?: (data: EggData) => void
}

export function Ground({ eggs, onClick, onChickClick }: GroundProps) {
  return (
    <div className="ground-area" onClick={onClick}>
      {eggs.map(egg =>
        egg.state === 'hatched' ? (
          <Chick key={egg.id} data={egg} onChickClick={onChickClick} />
        ) : (
          <Egg key={egg.id} data={egg} />
        )
      )}
    </div>
  )
}
