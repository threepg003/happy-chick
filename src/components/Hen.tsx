import { useState, useEffect } from 'react'

export function Hen({ isLaying }: { isLaying: boolean }) {
  const [blink, setBlink] = useState(false)

  // 眨眼
  useEffect(() => {
    const interval = setInterval(() => {
      setBlink(true)
      setTimeout(() => setBlink(false), 140)
    }, 3000 + Math.random() * 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="hen-wrapper">
      {/* 身体 */}
      <div className={`hen-body ${isLaying ? 'squat' : ''}`}>
        {/* 尾巴 */}
        <div className="hen-tail">
          <div className="hen-tail-feather" />
          <div className="hen-tail-feather" style={{ animationDelay: '0.15s' }} />
          <div className="hen-tail-feather" style={{ animationDelay: '0.3s' }} />
        </div>

        {/* 翅膀 */}
        <div className={`hen-wing ${isLaying ? 'flap' : ''}`} />

        {/* 头 */}
        <div className={`hen-head ${blink ? 'blink' : ''}`}>
          <div className="hen-eye left" />
          <div className="hen-eye right" />
          <div className="hen-beak" />
          <div className="hen-comb" />
          <div className="hen-wattle" />
        </div>
      </div>

      {/* 脚 */}
      <div className="hen-legs">
        <div className="hen-leg" />
        <div className="hen-leg" />
      </div>

      {/* 下蛋特效 */}
      {isLaying && (
        <div className="lay-effect">
          {['💥', '⭐', '✨'].map((s, i) => (
            <span key={i} className="lay-spark" style={{ animationDelay: `${i * 0.12}s` }}>
              {s}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
