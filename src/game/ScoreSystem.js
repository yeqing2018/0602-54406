export class ScoreSystem {
  constructor() {
    this.reset()
  }

  reset() {
    this.startTime = 0
    this.elapsedTime = 0
    this.isRunning = false
    
    this.totalScore = 0
    this.timeScore = 0
    this.flowScore = 0
    this.collectibleScore = 0
    
    this.flowCombo = 0
    this.maxFlowCombo = 0
    this.lastActionTime = 0
    
    this.collectiblesCollected = 0
    this.totalCollectibles = 0
    
    this.checkpointsPassed = 0
    this.totalCheckpoints = 0
    
    this.jumps = 0
    this.rolls = 0
    this.climbs = 0
    this.falls = 0
    this.fallPenalty = 0
    
    this.perfectRun = true
  }

  start() {
    this.startTime = Date.now()
    this.isRunning = true
  }

  pause() {
    if (this.isRunning) {
      this.elapsedTime += Date.now() - this.startTime
      this.isRunning = false
    }
  }

  resume() {
    if (!this.isRunning) {
      this.startTime = Date.now()
      this.isRunning = true
    }
  }

  stop() {
    if (this.isRunning) {
      this.elapsedTime += Date.now() - this.startTime
      this.isRunning = false
    }
  }

  getTime() {
    if (this.isRunning) {
      return this.elapsedTime + (Date.now() - this.startTime)
    }
    return this.elapsedTime
  }

  getFormattedTime() {
    const ms = this.getTime()
    const minutes = Math.floor(ms / 60000)
    const seconds = Math.floor((ms % 60000) / 1000)
    const milliseconds = Math.floor((ms % 1000) / 10)
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${milliseconds.toString().padStart(2, '0')}`
  }

  addFlowAction(actionType) {
    const now = Date.now()
    const timeSinceLastAction = now - this.lastActionTime

    if (timeSinceLastAction < 1500) {
      this.flowCombo++
    } else {
      this.flowCombo = 1
    }

    this.maxFlowCombo = Math.max(this.maxFlowCombo, this.flowCombo)
    this.lastActionTime = now

    const baseScore = {
      jump: 50,
      roll: 30,
      climb: 80,
      collect: 100,
      checkpoint: 200
    }

    const score = (baseScore[actionType] || 10) * (1 + this.flowCombo * 0.1)
    this.flowScore += Math.floor(score)

    switch (actionType) {
      case 'jump': this.jumps++; break
      case 'roll': this.rolls++; break
      case 'climb': this.climbs++; break
    }
  }

  addCollectible() {
    this.collectiblesCollected++
    this.collectibleScore += 100
    this.addFlowAction('collect')
  }

  passCheckpoint() {
    this.checkpointsPassed++
    this.addFlowAction('checkpoint')
  }

  registerFall() {
    this.falls++
    this.flowCombo = 0
    this.fallPenalty += 200
    this.perfectRun = false
  }

  calculateFinalScore() {
    this.stop()

    const timeSeconds = this.getTime() / 1000
    const timeBonus = Math.max(0, Math.floor((300 - timeSeconds) * 10))
    this.timeScore = timeBonus

    const collectibleBonus = this.totalCollectibles > 0
      ? Math.floor((this.collectiblesCollected / this.totalCollectibles) * 500)
      : 0

    this.totalScore = Math.max(0, 
      this.timeScore +
      this.flowScore +
      this.collectibleScore +
      collectibleBonus +
      (this.perfectRun ? 500 : 0) -
      this.fallPenalty
    )

    return {
      totalScore: this.totalScore,
      timeScore: this.timeScore,
      flowScore: this.flowScore,
      collectibleScore: this.collectibleScore,
      collectibleBonus,
      perfectBonus: this.perfectRun ? 500 : 0,
      fallPenalty: this.fallPenalty,
      time: this.getFormattedTime(),
      timeSeconds,
      flowCombo: this.maxFlowCombo,
      collectiblesCollected: this.collectiblesCollected,
      totalCollectibles: this.totalCollectibles,
      checkpointsPassed: this.checkpointsPassed,
      totalCheckpoints: this.totalCheckpoints,
      jumps: this.jumps,
      rolls: this.rolls,
      climbs: this.climbs,
      falls: this.falls,
      perfectRun: this.perfectRun,
      grade: this.calculateGrade()
    }
  }

  calculateGrade() {
    const score = this.totalScore
    if (score >= 5000) return { grade: 'S', color: '#ffd700' }
    if (score >= 4000) return { grade: 'A', color: '#c0392b' }
    if (score >= 3000) return { grade: 'B', color: '#e67e22' }
    if (score >= 2000) return { grade: 'C', color: '#f1c40f' }
    if (score >= 1000) return { grade: 'D', color: '#3498db' }
    return { grade: 'F', color: '#7f8c8d' }
  }

  getCurrentScore() {
    return {
      total: Math.max(0, this.flowScore + this.collectibleScore - this.fallPenalty),
      flow: this.flowScore,
      collectible: this.collectibleScore,
      fallPenalty: this.fallPenalty,
      combo: this.flowCombo,
      maxCombo: this.maxFlowCombo,
      time: this.getFormattedTime(),
      collectiblesCollected: this.collectiblesCollected,
      totalCollectibles: this.totalCollectibles
    }
  }

  setTotalCollectibles(count) {
    this.totalCollectibles = count
  }

  setTotalCheckpoints(count) {
    this.totalCheckpoints = count
  }
}
