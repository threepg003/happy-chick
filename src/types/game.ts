export interface EggData {
  id: number
  state: 'fresh' | 'cracking' | 'hatched'
  x: number  // 百分比 0-100
  y: number  // 百分比 0-100
}

export interface GameState {
  eggs: EggData[]
  nextId: number
  isLaying: boolean
}
