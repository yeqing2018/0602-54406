const STORAGE_KEY = 'parkour_city_leaderboard'

const AI_NAMES = [
  'ParkourPro', 'UrbanNinja', 'SkyRider', 'FreeRunner', 'WallCrawler',
  'RooftopAce', 'NeonDash', 'SwiftStep', 'GravityZero', 'EchoRunner'
]

const MAP_IDS = ['paris', 'hongkong', 'dubai', 'newyork', 'default']

const CHALLENGE_MODIFIERS = ['speed boost', 'low gravity', 'double jumps', 'no sliding', 'fog mode']

const SKINS = ['default', 'neon', 'shadow', 'cyber', 'flame', 'ice', 'stealth', 'phantom']

export class LeaderboardSystem {
  constructor() {
    const data = this.load()
    this.entries = data.entries || []
    this.ghosts = data.ghosts || {}
    this.bestRoutes = data.bestRoutes || {}
    this.weeklyChallenge = data.weeklyChallenge || null
    this.currentRace = null
  }

  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : { entries: this.generateDefaultEntries(), ghosts: {}, bestRoutes: {} }
    } catch {
      return { entries: this.generateDefaultEntries(), ghosts: {}, bestRoutes: {} }
    }
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        entries: this.entries,
        ghosts: this.ghosts,
        bestRoutes: this.bestRoutes,
        weeklyChallenge: this.weeklyChallenge
      }))
    } catch {}
  }

  generateDefaultEntries() {
    const entries = []
    for (const mapId of MAP_IDS) {
      for (let i = 0; i < AI_NAMES.length; i++) {
        const time = 45 + i * 12 + Math.floor(Math.random() * 8)
        const score = Math.max(500, 5000 - i * 400 + Math.floor(Math.random() * 300))
        const grade = i < 1 ? 'S' : i < 3 ? 'A' : i < 6 ? 'B' : i < 8 ? 'C' : 'D'
        entries.push({
          name: AI_NAMES[i],
          mapId,
          score,
          time,
          grade,
          date: Date.now() - (i + 1) * 86400000,
          character: SKINS[i % SKINS.length],
          routeHash: this._hashRoute(mapId + score + time)
        })
      }
    }
    return entries
  }

  addEntry(entry) {
    const enriched = {
      ...entry,
      date: entry.date || Date.now(),
      character: entry.character || 'default',
      routeHash: entry.routeHash || this._hashRoute(entry.mapId + entry.score + entry.time)
    }
    this.entries.push(enriched)
    this.save()
  }

  getEntries(mapId, limit = 20) {
    return this.entries
      .filter(e => e.mapId === mapId)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
  }

  getRank(mapId, score) {
    const sorted = this.entries
      .filter(e => e.mapId === mapId)
      .sort((a, b) => b.score - a.score)
    const rank = sorted.findIndex(e => e.score <= score)
    return rank === -1 ? sorted.length + 1 : rank + 1
  }

  getBestTime(mapId) {
    const entries = this.entries.filter(e => e.mapId === mapId)
    if (entries.length === 0) return null
    return entries.reduce((best, e) => e.time < best.time ? e : best)
  }

  getPlayerBestEntry(playerName, mapId) {
    const playerEntries = this.entries.filter(e => e.name === playerName && e.mapId === mapId)
    if (playerEntries.length === 0) return null
    return playerEntries.reduce((best, e) => e.score > best.score ? e : best)
  }

  formatTime(seconds) {
    const m = Math.floor(seconds / 60)
    const s = Math.floor(seconds % 60)
    const ms = Math.floor((seconds % 1) * 100)
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`
  }

  saveGhostData(mapId, ghostFrames) {
    const existing = this.ghosts[mapId]
    if (!existing || ghostFrames.length < existing.length) {
      this.ghosts[mapId] = ghostFrames
      this.save()
    }
  }

  getGhostData(mapId) {
    return this.ghosts[mapId] || null
  }

  _generateAIGhost(mapId, baseTime) {
    const frames = []
    const duration = baseTime * 1000
    const interval = 50
    const steps = Math.floor(duration / interval)
    const seed = mapId.split('').reduce((a, c) => a + c.charCodeAt(0), 0)
    for (let i = 0; i <= steps; i++) {
      const t = (i * interval) / 1000
      const progress = i / steps
      const x = -50 + progress * 200 + Math.sin(seed + progress * 6) * 15
      const y = 2 + Math.abs(Math.sin(seed + progress * 12)) * 8
      const z = -50 + progress * 200 + Math.cos(seed + progress * 4) * 10
      frames.push({ x, y, z, t })
    }
    return frames
  }

  saveBestRoute(mapId, routeData) {
    const current = this.bestRoutes[mapId]
    if (!current || routeData.time < current.time) {
      this.bestRoutes[mapId] = routeData
      this.save()
    }
  }

  getBestRoute(mapId) {
    return this.bestRoutes[mapId] || null
  }

  generateOnlineOpponent(mapId) {
    const bestTime = this.getBestTime(mapId)
    const baseTime = bestTime ? bestTime.time : 60
    const variance = (Math.random() - 0.5) * 20
    const time = Math.max(20, baseTime + variance)
    const score = Math.max(500, Math.floor(5000 * (60 / time) + Math.random() * 500))
    const grade = score >= 4500 ? 'S' : score >= 3500 ? 'A' : score >= 2500 ? 'B' : score >= 1500 ? 'C' : 'D'
    const name = AI_NAMES[Math.floor(Math.random() * AI_NAMES.length)]
    return {
      name,
      mapId,
      score,
      time,
      grade,
      date: Date.now(),
      character: SKINS[Math.floor(Math.random() * SKINS.length)],
      routeHash: this._hashRoute(mapId + score + time),
      ghostFrames: this._generateAIGhost(mapId, time)
    }
  }

  startOnlineRace(mapId, playerCount = 4) {
    const opponents = []
    const count = Math.min(playerCount - 1, AI_NAMES.length)
    const usedNames = new Set()
    for (let i = 0; i < count; i++) {
      let opponent
      do {
        opponent = this.generateOnlineOpponent(mapId)
      } while (usedNames.has(opponent.name))
      usedNames.add(opponent.name)
      opponents.push(opponent)
    }
    this.currentRace = {
      mapId,
      startTime: Date.now(),
      opponents,
      playerFinished: false,
      playerEntry: null,
      finished: false
    }
    return this.currentRace
  }

  getRaceResults() {
    if (!this.currentRace) return null
    const results = [...this.currentRace.opponents]
    if (this.currentRace.playerEntry) {
      results.push({ ...this.currentRace.playerEntry, isPlayer: true })
    }
    results.sort((a, b) => b.score - a.score)
    return results.map((entry, index) => ({
      ...entry,
      rank: index + 1
    }))
  }

  finishRaceAsPlayer(entry) {
    if (!this.currentRace) return
    this.currentRace.playerEntry = entry
    this.currentRace.playerFinished = true
    this.currentRace.finished = true
    this.addEntry(entry)
    if (entry.ghostFrames) {
      this.saveGhostData(this.currentRace.mapId, entry.ghostFrames)
    }
  }

  getWeeklyChallenge() {
    if (this.weeklyChallenge && this.weeklyChallenge.deadline > Date.now()) {
      return this.weeklyChallenge
    }
    const now = Date.now()
    const weekStart = now - (now % 604800000)
    const mapIndex = Math.floor((weekStart / 604800000) % MAP_IDS.length)
    const modifierIndex = Math.floor((weekStart / 604800000) % CHALLENGE_MODIFIERS.length)
    this.weeklyChallenge = {
      mapId: MAP_IDS[mapIndex],
      modifier: CHALLENGE_MODIFIERS[modifierIndex],
      deadline: weekStart + 604800000,
      completed: false,
      bestScore: 0
    }
    this.save()
    return this.weeklyChallenge
  }

  isWeeklyChallengeCompleted() {
    if (!this.weeklyChallenge) return false
    return this.weeklyChallenge.completed && this.weeklyChallenge.deadline > Date.now()
  }

  completeWeeklyChallenge(score) {
    if (!this.weeklyChallenge || this.weeklyChallenge.deadline <= Date.now()) {
      this.getWeeklyChallenge()
    }
    this.weeklyChallenge.completed = true
    if (score > this.weeklyChallenge.bestScore) {
      this.weeklyChallenge.bestScore = score
    }
    this.save()
  }

  _hashRoute(str) {
    let hash = 0
    for (let i = 0; i < str.length; i++) {
      hash = ((hash << 5) - hash) + str.charCodeAt(i)
      hash |= 0
    }
    return Math.abs(hash).toString(16).padStart(8, '0')
  }
}
