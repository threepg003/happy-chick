import { useEffect } from 'react'
import type { EggData } from '../types/game'
import { Hen } from './Hen'
import { Ground } from './Ground'

interface GameProps {
  eggs: EggData[]
  isLaying: boolean
  count: number
  message: string | null
  layEgg: (x?: number, y?: number) => void
  layEggAtChick: (x: number, y: number) => void
  clearMessage: () => void
  reset: () => void
}

function Bird({ className }: { className: string }) {
  return (
    <div className={`bird ${className}`}>
      {/* 身体 */}
      <div className="bird-body">
        <div className="bird-belly" />
      </div>
      {/* 头 — 朝右 */}
      <div className="bird-head">
        <div className="bird-blush left" />
        <div className="bird-eye left" />
        <div className="bird-blush right" />
        <div className="bird-eye right" />
        <div className="bird-beak" />
      </div>
      {/* 翅膀 */}
      <div className="bird-wing" />
      {/* 尾巴 */}
      <div className="bird-tail" />
    </div>
  )
}

export function Game({ eggs, isLaying, count, message, layEgg, layEggAtChick, clearMessage, reset }: GameProps) {
  // 键盘监听
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return
      layEgg()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [layEgg])

  const handleGroundClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    layEgg(x, y)
  }

  const handleChickClick = (data: EggData) => {
    layEggAtChick(data.x, data.y)
  }

  return (
    <div className="game-container">
      {/* 天空装饰 */}
      <div className="sky">
        <div className="cloud cloud-1">☁️</div>
        <div className="cloud cloud-2">☁️</div>
        <div className="cloud cloud-3">☁️</div>
        <div className="sun">☀️</div>
        <Bird className="bird-1" />
        <Bird className="bird-2" />
        <Bird className="bird-3" />
        <Bird className="bird-4" />
      </div>

      {/* 消息提示 */}
      {message && (
        <div className="toast-message" onClick={clearMessage}>
          {message}
        </div>
      )}

      {/* 母鸡 — 可点击 */}
      <div className="hen-area" onClick={() => layEgg()}>
        <Hen isLaying={isLaying} />
      </div>

      {/* 地面 — 点击空白处下蛋 */}

      <Ground eggs={eggs} onClick={handleGroundClick} onChickClick={handleChickClick} />

      {/* 顶部信息 */}
      <div className="game-header">
        <div className="header-left">
          <span className="header-icon">🐤</span>
          <span className="header-title">快乐小鸡</span>
        </div>
        <div className="header-center">
          已下 {count} 个蛋 · 点击小鸡繁殖
        </div>
        <button className="reset-btn" onClick={reset}>🔄</button>
      </div>

      {/* 操作提示 */}
      {eggs.length === 0 && (
        <div className="hint">
          点击母鸡 或 点击小鸡 繁殖 🥚
        </div>
      )}
    </div>
  )
}
