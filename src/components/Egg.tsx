import type { EggData } from '../types/game'

export function Egg({ data }: { data: EggData }) {
  const isCracking = data.state === 'cracking'

  return (
    <div
      className={`egg-wrapper ${isCracking ? 'shaking' : 'wobble'}`}
      style={{ left: `${data.x}%`, top: `${data.y}%` }}
    >
      <div className={`egg-body ${isCracking ? 'cracked' : ''}`}>
        {/* 斑点 */}
        {!isCracking && (
          <>
            <div className="egg-speckle" style={{ top: '30%', left: '25%', width: 4, height: 3 }} />
            <div className="egg-speckle" style={{ top: '55%', left: '55%', width: 5, height: 4 }} />
            <div className="egg-speckle" style={{ top: '20%', left: '65%', width: 3, height: 3 }} />
            <div className="egg-speckle" style={{ top: '70%', left: '35%', width: 4, height: 3 }} />
          </>
        )}
        {/* 高光 */}
        <div className="egg-highlight" />
        {/* 裂缝 */}
        {isCracking && (
          <svg className="egg-crack" viewBox="0 0 40 50">
            <path
              d="M20 0 L18 8 L22 12 L16 18 L20 24 L14 30 L18 35 L15 42"
              fill="none"
              stroke="#8B4513"
              strokeWidth="1.5"
              strokeLinecap="round"
              className="crack-line"
            />
          </svg>
        )}
      </div>
      {/* 即将孵化提示 */}
      {isCracking && <div className="egg-voice">咔...</div>}
    </div>
  )
}
