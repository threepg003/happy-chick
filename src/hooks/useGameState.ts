import { useState, useCallback, useRef, useEffect } from 'react'
import type { EggData } from '../types/game'
import { MAX_ITEMS, EGG_TO_CRACK_DELAY, CRACK_TO_HATCH_DELAY, LAY_DURATION } from '../constants/game'
import { pop, chirp } from './useSound'

// 蛋/小鸡碰撞检测半径（百分比），避免挤到一起
const COLLISION_RADIUS_X = 7
const COLLISION_RADIUS_Y = 9

const SEARCH_RADIUS = 5 // 点击位置附近搜索半径

function findNonOverlappingPosition(existing: EggData[]): { x: number; y: number } {
  const maxAttempts = 30
  let bestX = 50
  let bestY = 50
  let bestScore = Infinity

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const x = 3 + Math.random() * 90
    const y = 5 + Math.random() * 78
    let score = 0

    for (const egg of existing) {
      const dx = Math.abs(x - egg.x)
      const dy = Math.abs(y - egg.y)
      if (dx < COLLISION_RADIUS_X && dy < COLLISION_RADIUS_Y) {
        score += (COLLISION_RADIUS_X - dx) * (COLLISION_RADIUS_Y - dy)
      }
    }

    if (score === 0) return { x, y }
    if (score < bestScore) {
      bestScore = score
      bestX = x
      bestY = y
    }
  }

  return { x: bestX, y: bestY }
}

function findNonOverlappingPositionNear(
  targetX: number,
  targetY: number,
  existing: EggData[]
): { x: number; y: number } {
  const maxAttempts = 30
  let bestX = targetX
  let bestY = targetY
  let bestScore = Infinity

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const angle = Math.random() * Math.PI * 2
    const distance = Math.random() * SEARCH_RADIUS
    const x = Math.max(3, Math.min(97, targetX + Math.cos(angle) * distance))
    const y = Math.max(5, Math.min(82, targetY + Math.sin(angle) * distance))
    let score = 0

    for (const egg of existing) {
      const dx = Math.abs(x - egg.x)
      const dy = Math.abs(y - egg.y)
      if (dx < COLLISION_RADIUS_X && dy < COLLISION_RADIUS_Y) {
        score += (COLLISION_RADIUS_X - dx) * (COLLISION_RADIUS_Y - dy)
      }
    }

    if (score === 0) return { x, y }
    if (score < bestScore) {
      bestScore = score
      bestX = x
      bestY = y
    }
  }

  return { x: bestX, y: bestY }
}

// 严格版：5% 半径内找不到干净位置则返回 null
function findNonOverlappingPositionNearStrict(
  targetX: number,
  targetY: number,
  existing: EggData[]
): { x: number; y: number } | null {
  for (let attempt = 0; attempt < 30; attempt++) {
    const angle = Math.random() * Math.PI * 2
    const distance = Math.random() * SEARCH_RADIUS
    const x = Math.max(3, Math.min(97, targetX + Math.cos(angle) * distance))
    const y = Math.max(5, Math.min(82, targetY + Math.sin(angle) * distance))
    let valid = true
    for (const egg of existing) {
      const dx = Math.abs(x - egg.x)
      const dy = Math.abs(y - egg.y)
      if (dx < COLLISION_RADIUS_X && dy < COLLISION_RADIUS_Y) {
        valid = false
        break
      }
    }
    if (valid) return { x, y }
  }
  return null
}

export function useGameState() {
  const [eggs, setEggs] = useState<EggData[]>([])
  const [isLaying, setIsLaying] = useState(false)
  const [count, setCount] = useState(0)
  const [message, setMessage] = useState<string | null>(null)
  const nextId = useRef(0)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])
  const eggsRef = useRef<EggData[]>([])

  // 保持 ref 同步
  eggsRef.current = eggs

  const clearMessage = useCallback(() => setMessage(null), [])

  const layEgg = useCallback((clickX?: number, clickY?: number) => {
    if (isLaying) return

    setIsLaying(true)
    const id = nextId.current++

    setTimeout(() => {
      setEggs(prev => {
        const pos = clickX != null && clickY != null
          ? findNonOverlappingPositionNear(clickX, clickY, prev)
          : findNonOverlappingPosition(prev)
        return [...prev.slice(-(MAX_ITEMS - 1)), { id, state: 'fresh', x: pos.x, y: pos.y }]
      })
      setCount(c => c + 1)
      setIsLaying(false)
      pop()
    }, LAY_DURATION)

    // Crack
    const t1 = setTimeout(() => {
      setEggs(prev => prev.map(e => e.id === id ? { ...e, state: 'cracking' } : e))
    }, LAY_DURATION + EGG_TO_CRACK_DELAY + Math.random() * 800)

    // Hatch
    const t2 = setTimeout(() => {
      setEggs(prev => prev.map(e => e.id === id ? { ...e, state: 'hatched' } : e))
      chirp()
    }, LAY_DURATION + EGG_TO_CRACK_DELAY + CRACK_TO_HATCH_DELAY + Math.random() * 800)

    timers.current.push(t1, t2)
  }, [isLaying])

  // 点击已孵化小鸡 → 精确坐标 ±5% 半径落蛋，满了提示
  const layEggAtChick = useCallback((chickX: number, chickY: number) => {
    if (isLaying) return

    const currentEggs = eggsRef.current
    const pos = findNonOverlappingPositionNearStrict(chickX, chickY, currentEggs)

    if (!pos) return

    setIsLaying(true)
    const id = nextId.current++

    setTimeout(() => {
      setEggs(prev => [...prev.slice(-(MAX_ITEMS - 1)), { id, state: 'fresh', x: pos.x, y: pos.y }])
      setCount(c => c + 1)
      setIsLaying(false)
      pop()
    }, LAY_DURATION)

    const t1 = setTimeout(() => {
      setEggs(prev => prev.map(e => e.id === id ? { ...e, state: 'cracking' } : e))
    }, LAY_DURATION + EGG_TO_CRACK_DELAY + Math.random() * 800)

    const t2 = setTimeout(() => {
      setEggs(prev => prev.map(e => e.id === id ? { ...e, state: 'hatched' } : e))
      chirp()
    }, LAY_DURATION + EGG_TO_CRACK_DELAY + CRACK_TO_HATCH_DELAY + Math.random() * 800)

    timers.current.push(t1, t2)
  }, [isLaying])

  const reset = useCallback(() => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    setEggs([])
    setCount(0)
    setIsLaying(false)
    setMessage(null)
    nextId.current = 0
  }, [])

  useEffect(() => {
    return () => timers.current.forEach(clearTimeout)
  }, [])

  return { eggs, isLaying, count, message, clearMessage, layEgg, layEggAtChick, reset }
}
