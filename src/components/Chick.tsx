import type { EggData } from '../types/game'

export function Chick({ data }: { data: EggData }) {
  return (
    <div className="chick-wrapper" style={{ left: `${data.x}%`, top: `${data.y}%` }}>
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
