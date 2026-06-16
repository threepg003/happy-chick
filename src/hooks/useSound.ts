import { useRef } from 'react'

let ctx: AudioContext | null = null

function getCtx() {
  if (!ctx) ctx = new AudioContext()
  return ctx
}

/** 小鸡叽叽叫 — 高音短促 */
export function chirp() {
  const c = getCtx()
  const o = c.createOscillator()
  const g = c.createGain()
  o.connect(g)
  g.connect(c.destination)

  o.type = 'sine'
  o.frequency.setValueAtTime(1800, c.currentTime)
  o.frequency.exponentialRampToValueAtTime(2400, c.currentTime + 0.06)
  o.frequency.exponentialRampToValueAtTime(1600, c.currentTime + 0.12)

  g.gain.setValueAtTime(0.25, c.currentTime)
  g.gain.exponentialRampToValueAtTime(0.01, c.currentTime + 0.15)

  o.start(c.currentTime)
  o.stop(c.currentTime + 0.15)
}

/** 下蛋 "噗通" */
export function pop() {
  const c = getCtx()
  const o = c.createOscillator()
  const g = c.createGain()
  o.connect(g)
  g.connect(c.destination)

  o.type = 'triangle'
  o.frequency.setValueAtTime(300, c.currentTime)
  o.frequency.exponentialRampToValueAtTime(120, c.currentTime + 0.1)

  g.gain.setValueAtTime(0.3, c.currentTime)
  g.gain.exponentialRampToValueAtTime(0.01, c.currentTime + 0.12)

  o.start(c.currentTime)
  o.stop(c.currentTime + 0.12)
}

/** 孵出 "啵" 一声 */
export function hatch() {
  const c = getCtx()
  const o = c.createOscillator()
  const g = c.createGain()
  o.connect(g)
  g.connect(c.destination)

  o.type = 'sine'
  o.frequency.setValueAtTime(600, c.currentTime)
  o.frequency.exponentialRampToValueAtTime(1200, c.currentTime + 0.05)
  o.frequency.exponentialRampToValueAtTime(800, c.currentTime + 0.1)

  g.gain.setValueAtTime(0.2, c.currentTime)
  g.gain.exponentialRampToValueAtTime(0.01, c.currentTime + 0.15)

  o.start(c.currentTime)
  o.stop(c.currentTime + 0.15)
}

export function useSound() {
  const enabled = useRef(true)
  return { chirp, pop, hatch, enabled }
}
