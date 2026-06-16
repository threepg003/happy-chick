import { useState, useCallback, useRef, useEffect } from 'react'
import type { EggData } from '../types/game'
import { MAX_ITEMS, EGG_TO_CRACK_DELAY, CRACK_TO_HATCH_DELAY, LAY_DURATION } from '../constants/game'
import { pop, chirp } from './useSound'

export function useGameState() {
  const [eggs, setEggs] = useState<EggData[]>([])
  const [isLaying, setIsLaying] = useState(false)
  const [count, setCount] = useState(0)
  const nextId = useRef(0)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  const layEgg = useCallback(() => {
    if (isLaying) return

    setIsLaying(true)
    const id = nextId.current++

    setTimeout(() => {
      const x = 3 + Math.random() * 90   // 3%-93%，全屏横向
      const y = 5 + Math.random() * 78   // 5%-83%，全屏纵向
      setEggs(prev => [...prev.slice(-(MAX_ITEMS - 1)), { id, state: 'fresh', x, y }])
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

  const reset = useCallback(() => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    setEggs([])
    setCount(0)
    setIsLaying(false)
    nextId.current = 0
  }, [])

  useEffect(() => {
    return () => timers.current.forEach(clearTimeout)
  }, [])

  return { eggs, isLaying, count, layEgg, reset }
}
