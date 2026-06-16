import type { EggData } from '../types/game'
import { Egg } from './Egg'
import { Chick } from './Chick'

interface GroundProps {
  eggs: EggData[]
}

export function Ground({ eggs }: GroundProps) {
  return (
    <div className="ground-area">
      {eggs.map(egg =>
        egg.state === 'hatched' ? (
          <Chick key={egg.id} data={egg} />
        ) : (
          <Egg key={egg.id} data={egg} />
        )
      )}
    </div>
  )
}
