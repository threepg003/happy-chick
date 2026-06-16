import type { EggData } from '../types/game'

interface ChickProps {
  data: EggData
  onChickClick?: (data: EggData) => void
}

export function Chick({ data, onChickClick }: ChickProps) {
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    onChickClick?.(data)
  }

  return (
    <div
      className="chick-wrapper"
      style={{ left: `${data.x}%`, top: `${data.y}%` }}
      onClick={handleClick}
    >
      {/* 蛋壳 */}
      <div className="chick-shell-left" />
      <div className="chick-shell-right" />
      {/* 小鸡身体 */}
      <div className="chick-body">
        <div className="chick-eye left" />
        <div className="chick-eye right" />
        <div className="chick-beak" />
        <div className="chick-wing left" />
        <div className="chick-wing right" />
      </div>
      <div className="chick-feet">
        <div className="chick-foot" />
        <div className="chick-foot" />
      </div>
    </div>
  )
}
