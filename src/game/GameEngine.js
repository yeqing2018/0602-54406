import * as THREE from 'three'
import { CityBuilder } from './CityBuilder.js'
import { Player } from './Player.js'
import { CollectiblesSystem } from './CollectiblesSystem.js'
import { ScoreSystem } from './ScoreSystem.js'
import { SkillTree } from './SkillTree.js'
import { LeaderboardSystem } from './LeaderboardSystem.js'
import { RouteEditor } from './RouteEditor.js'

export class GameEngine {
  constructor(container) {
    this.container = container
    this.isRunning = false
    this.isPaused = false
    this.gameState = 'menu'
    this.gameMode = 'race'
    this.currentMapId = 'default'

    this.keys = {}
    this.mouseDown = false
    this.lastMouseX = 0
    this.lastMouseY = 0

    this.onStateChange = null
    this.onScoreUpdate = null

    this.skillTree = new SkillTree()
    this.leaderboard = new LeaderboardSystem()

    this.ghostMesh = null
    this.ghostData = null
    this.ghostFrameIndex = 0
    this.ghostFrameTimer = 0
    this.ghostRecording = []
    this.ghostRecordInterval = 0.05
    this.ghostRecordTimer = 0

    this.freeRoamDiscoveries = new Set()
    this.freeRoamTotalSecrets = 0
    this.freeRoamExploreTimer = 0
    this.freeRoamExploreRadius = 5
    this.exploredAreas = []
    this.freeRoamSecrets = []
    this.freeRoamSecretMeshes = []
    this.collectedSecrets = new Set()
    this.showFreeRoamStats = false
    this.freeRoamScore = 0
    this.freeRoamDistanceTraveled = 0
    this.freeRoamLastPosition = null
    this.freeRoamHeightsReached = new Set()

    this.onlineRaceActive = false
    this.onlineRaceOpponents = []
    this.onlineRaceResults = null
    this.onlineRaceOpponentMeshes = []
    this.onlineRaceStartTime = 0
    this.onlineRacePosition = 1
    
    this.weeklyChallengeActive = false
    this.currentWeeklyChallenge = null

    this.init()
  }

  init() {
    this.scene = new THREE.Scene()
    this.scene.background = new THREE.Color(0x87ceeb)
    this.scene.fog = new THREE.Fog(0x87ceeb, 80, 250)

    this.camera = new THREE.PerspectiveCamera(
      70,
      this.container.clientWidth / this.container.clientHeight,
      0.1,
      1000
    )

    this.renderer = new THREE.WebGLRenderer({ antialias: true })
    this.renderer.setSize(this.container.clientWidth, this.container.clientHeight)
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap
    this.container.appendChild(this.renderer.domElement)

    this.setupLighting()

    this.cityBuilder = new CityBuilder(this.scene, this.currentMapId)
    this.cityBuilder.build()

    this.player = new Player(this.scene, this.camera)
    this.applySkillEffects()

    this.collectiblesSystem = new CollectiblesSystem(this.scene)
    this.collectiblesSystem.createRouteMarkers()
    this.collectiblesSystem.createCheckpoints()

    this.scoreSystem = new ScoreSystem()
    this.scoreSystem.setTotalCollectibles(this.collectiblesSystem.totalCount)
    this.scoreSystem.setTotalCheckpoints(3)

    this.routeEditor = new RouteEditor(this.scene, this.cityBuilder)
    this.routeEditor.loadRoutes()

    this.clock = new THREE.Clock()

    this.setupEventListeners()

    this.loadFreeRoamProgress()

    this.animate = this.animate.bind(this)
  }

  applySkillEffects() {
    const effects = this.skillTree.getEffects()
    this.player.setSkillEffects(effects)
  }

  setupLighting() {
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
    this.scene.add(ambientLight)
    this.ambientLight = ambientLight

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.9)
    directionalLight.position.set(50, 100, 50)
    directionalLight.castShadow = true
    directionalLight.shadow.mapSize.width = 2048
    directionalLight.shadow.mapSize.height = 2048
    directionalLight.shadow.camera.near = 0.5
    directionalLight.shadow.camera.far = 300
    directionalLight.shadow.camera.left = -150
    directionalLight.shadow.camera.right = 150
    directionalLight.shadow.camera.top = 150
    directionalLight.shadow.camera.bottom = -150
    this.scene.add(directionalLight)
    this.directionalLight = directionalLight

    const hemisphereLight = new THREE.HemisphereLight(0x87ceeb, 0x3a5f3a, 0.4)
    this.scene.add(hemisphereLight)
  }

  updateLighting() {
    const config = this.cityBuilder.config
    if (this.ambientLight) this.ambientLight.intensity = config.ambientIntensity || 0.6
    if (this.directionalLight) this.directionalLight.intensity = config.sunIntensity || 0.9
    if (config.bgColor !== undefined) this.scene.background = new THREE.Color(config.bgColor)
    const fogNear = config.fogNear || 80
    const fogFar = config.fogFar || 250
    this.scene.fog = new THREE.Fog(config.fogColor || config.bgColor || 0x87ceeb, fogNear, fogFar)
  }

  setupEventListeners() {
    window.addEventListener('keydown', (e) => {
      this.keys[e.code] = true

      if (e.code === 'Escape') {
        if (this.gameState === 'playing') {
          this.pauseGame()
        } else if (this.gameState === 'paused') {
          this.resumeGame()
        }
      }

      if (e.code === 'KeyR' && this.gameState === 'finished') {
        this.restartGame()
      }

      if (this.routeEditor.isEditing) {
        const pos = this.player.getPosition()
        
        if (e.code === 'KeyN') {
          this.routeEditor.addWaypoint(pos)
        }
        if (e.code === 'KeyM') {
          this.routeEditor.addCheckpoint(pos)
        }
        if (e.code === 'KeyB') {
          this.routeEditor.addWaypoint(pos, 'start')
        }
        if (e.code === 'KeyG') {
          this.routeEditor.addWaypoint(pos, 'finish')
        }
        if (e.code === 'KeyX') {
          const actions = ['vault', 'jump', 'roll', 'wallrun', 'catleap']
          const action = actions[Math.floor(Math.random() * actions.length)]
          this.routeEditor.addWaypoint(pos, 'action', action)
        }
        if (e.code === 'KeyZ' && this.routeEditor.waypoints.length > 0) {
          this.routeEditor.removeWaypoint(this.routeEditor.waypoints.length - 1)
        }
        if (e.code === 'KeyP') {
          if (this.routeEditor.isPlaying) {
            this.routeEditor.stopPlayback()
          } else {
            this.routeEditor.startPlayback()
          }
        }
        if (e.code === 'KeyS') {
          e.preventDefault()
          const saved = this.routeEditor.saveRoutes()
          if (saved) {
            console.log('路线已保存')
          }
        }
        if (e.code === 'KeyL') {
          e.preventDefault()
          this.routeEditor.loadRoutes()
        }
      }

      if (e.code === 'KeyTab' && this.gameState === 'playing' && this.gameMode === 'free') {
        e.preventDefault()
        this.showFreeRoamStats = !this.showFreeRoamStats
      }
    })

    window.addEventListener('keyup', (e) => {
      this.keys[e.code] = false
    })

    this.renderer.domElement.addEventListener('mousedown', (e) => {
      this.mouseDown = true
      this.lastMouseX = e.clientX
      this.lastMouseY = e.clientY
    })

    window.addEventListener('mouseup', () => {
      this.mouseDown = false
    })

    window.addEventListener('mousemove', (e) => {
      if (this.mouseDown && this.gameState === 'playing') {
        const deltaX = e.clientX - this.lastMouseX
        const deltaY = e.clientY - this.lastMouseY
        this.player.rotateCamera(deltaX, deltaY)
        this.lastMouseX = e.clientX
        this.lastMouseY = e.clientY
      }
    })

    window.addEventListener('resize', () => {
      this.camera.aspect = this.container.clientWidth / this.container.clientHeight
      this.camera.updateProjectionMatrix()
      this.renderer.setSize(this.container.clientWidth, this.container.clientHeight)
    })

    this.renderer.domElement.addEventListener('contextmenu', (e) => {
      e.preventDefault()
    })
  }

  changeMap(mapId) {
    this.currentMapId = mapId
    this.cityBuilder.clear()
    this.cityBuilder.setMap(mapId)
    this.cityBuilder.build()
    this.updateLighting()

    this.collectiblesSystem.reset()
    this.collectiblesSystem.createRouteMarkers()
    this.collectiblesSystem.createCheckpoints()

    this.player.respawn()
    const spawn = this.cityBuilder.getSpawnPoint()
    this.player.position.copy(spawn)

    this.scoreSystem.reset()
    this.scoreSystem.setTotalCollectibles(this.collectiblesSystem.totalCount)
    this.scoreSystem.setTotalCheckpoints(3)

    this.ghostData = this.leaderboard.getGhostData(mapId)
    this.ghostFrameIndex = 0
    this.ghostFrameTimer = 0

    this.clearFreeRoamSecrets()
    this.createFreeRoamSecrets()
    
    this.loadFreeRoamProgress()
  }

  setGameMode(mode) {
    this.gameMode = mode
  }

  startGame() {
    this.gameState = 'playing'
    this.isRunning = true
    this.clock.start()
    this.scoreSystem.start()

    this.ghostRecording = []
    this.ghostRecordTimer = 0

    if (this.gameMode === 'editor') {
      this.routeEditor.enable()
    }

    if (this.gameMode === 'free') {
      this.freeRoamExploreTimer = 0
      this.clearFreeRoamSecrets()
      this.createFreeRoamSecrets()
    }

    if (this.gameMode === 'race' && this.onlineRaceActive) {
      this.onlineRaceActive = true
    }

    this.ghostData = this.leaderboard.getGhostData(this.currentMapId)
    this.ghostFrameIndex = 0
    this.ghostFrameTimer = 0
    this.createGhostMesh()

    if (this.onStateChange) {
      this.onStateChange(this.gameState)
    }

    this.renderer.domElement.requestPointerLock?.()
    this.animate()
  }

  startOnlineRace(playerCount = 4) {
    this.onlineRaceActive = true
    this.onlineRaceOpponents = []
    this.onlineRaceResults = null
    this.onlineRaceOpponentMeshes = []
    this.leaderboard.startOnlineRace(this.currentMapId, playerCount)
    this.gameMode = 'race'
    this.startGame()
    
    setTimeout(() => {
      this.createOnlineRaceOpponents()
    }, 100)
  }

  createOnlineRaceOpponents() {
    const race = this.leaderboard.currentRace
    if (!race) return
    
    const colors = [0xe74c3c, 0x3498db, 0x2ecc71, 0xf39c12, 0x9b59b6, 0x1abc9c]
    
    race.opponents.forEach((opponent, idx) => {
      const bodyGeo = new THREE.CapsuleGeometry(0.35, 0.8, 4, 8)
      const bodyMat = new THREE.MeshStandardMaterial({
        color: colors[idx % colors.length],
        roughness: 0.5,
        metalness: 0.3,
        transparent: true,
        opacity: 0.85
      })
      
      const body = new THREE.Mesh(bodyGeo, bodyMat)
      body.position.y = 1
      
      const headGeo = new THREE.SphereGeometry(0.25, 16, 16)
      const headMat = new THREE.MeshStandardMaterial({
        color: 0xf5cba7,
        roughness: 0.8
      })
      const head = new THREE.Mesh(headGeo, headMat)
      head.position.y = 1.7
      
      const nameCanvas = document.createElement('canvas')
      nameCanvas.width = 256
      nameCanvas.height = 64
      const ctx = nameCanvas.getContext('2d')
      ctx.fillStyle = 'rgba(0,0,0,0.7)'
      ctx.fillRect(0, 0, 256, 64)
      ctx.fillStyle = '#ffffff'
      ctx.font = 'bold 28px Arial'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(opponent.name, 128, 32)
      
      const nameTexture = new THREE.CanvasTexture(nameCanvas)
      const nameMat = new THREE.SpriteMaterial({ map: nameTexture, transparent: true })
      const nameSprite = new THREE.Sprite(nameMat)
      nameSprite.position.y = 2.8
      nameSprite.scale.set(3, 0.75, 1)
      
      const group = new THREE.Group()
      group.add(body)
      group.add(head)
      group.add(nameSprite)
      
      const spawn = this.cityBuilder.getSpawnPoint()
      group.position.set(
        spawn.x + (idx - race.opponents.length / 2) * 2,
        spawn.y,
        spawn.z + 5
      )
      
      group.castShadow = true
      group.userData = { 
        opponentIdx: idx,
        ghostFrames: opponent.ghostFrames,
        currentFrame: 0,
        frameTimer: 0
      }
      
      this.scene.add(group)
      this.onlineRaceOpponentMeshes.push(group)
      this.onlineRaceOpponents.push({
        ...opponent,
        mesh: group,
        progress: 0,
        finished: false,
        finishTime: null
      })
    })
  }

  updateOnlineRaceOpponents(deltaTime) {
    if (!this.onlineRaceActive) return
    
    const currentTime = this.scoreSystem.getTime() / 1000
    
    this.onlineRaceOpponents.forEach((opponent, idx) => {
      if (opponent.finished) return
      
      const mesh = this.onlineRaceOpponentMeshes[idx]
      if (!mesh || !opponent.ghostFrames) return
      
      mesh.userData.frameTimer += deltaTime
      const frameInterval = 0.05
      
      while (mesh.userData.frameTimer >= frameInterval && mesh.userData.currentFrame < opponent.ghostFrames.length - 1) {
        mesh.userData.currentFrame++
        mesh.userData.frameTimer -= frameInterval
      }
      
      const frame = opponent.ghostFrames[mesh.userData.currentFrame]
      if (frame) {
        mesh.position.set(frame.x, frame.y, frame.z)
        opponent.progress = mesh.userData.currentFrame / opponent.ghostFrames.length
        
        if (opponent.ghostFrames && frame.t >= opponent.time && !opponent.finished) {
          opponent.finished = true
          opponent.finishTime = currentTime
        }
      }
      
      if (mesh.userData.currentFrame < opponent.ghostFrames.length - 1) {
        const nextFrame = opponent.ghostFrames[mesh.userData.currentFrame + 1]
        if (nextFrame) {
          const dir = new THREE.Vector3(
            nextFrame.x - frame.x,
            0,
            nextFrame.z - frame.z
          )
          if (dir.length() > 0.01) {
            dir.normalize()
            mesh.rotation.y = Math.atan2(dir.x, dir.z)
          }
        }
      }
    })
    
    this.updateRacePosition()
  }

  updateRacePosition() {
    const playerProgress = this.player.getPosition().z < 0 ? 
      Math.abs(this.player.getPosition().z) / 200 : 0
    
    const allProgress = [
      { isPlayer: true, progress: playerProgress }
    ]
    
    this.onlineRaceOpponents.forEach(opponent => {
      allProgress.push({
        isPlayer: false,
        progress: opponent.progress,
        finished: opponent.finished
      })
    })
    
    allProgress.sort((a, b) => b.progress - a.progress)
    const playerIdx = allProgress.findIndex(p => p.isPlayer)
    this.onlineRacePosition = playerIdx + 1
  }

  clearOnlineRaceOpponents() {
    this.onlineRaceOpponentMeshes.forEach(mesh => {
      this.scene.remove(mesh)
      if (mesh.traverse) {
        mesh.traverse(child => {
          if (child.geometry) child.geometry.dispose()
          if (child.material) {
            if (Array.isArray(child.material)) {
              child.material.forEach(m => m.dispose())
            } else {
              child.material.dispose()
            }
          }
        })
      }
    })
    this.onlineRaceOpponentMeshes = []
    this.onlineRaceOpponents = []
  }

  getOnlineRacePosition() {
    return {
      position: this.onlineRacePosition,
      total: this.onlineRaceOpponents.length + 1
    }
  }

  startWeeklyChallenge() {
    this.currentWeeklyChallenge = this.leaderboard.getWeeklyChallenge()
    if (!this.currentWeeklyChallenge) {
      this.leaderboard.generateWeeklyChallenge()
      this.currentWeeklyChallenge = this.leaderboard.getWeeklyChallenge()
    }
    
    this.weeklyChallengeActive = true
    this.onlineRaceActive = false
    
    this.currentMapId = this.currentWeeklyChallenge.mapId
    this.changeMap(this.currentWeeklyChallenge.mapId)
    
    this.gameMode = 'race'
    this.startGame()
    
    setTimeout(() => {
      this.createWeeklyChallengeOpponents()
    }, 100)
  }

  createWeeklyChallengeOpponents() {
    if (!this.currentWeeklyChallenge) return
    
    const colors = [0xe74c3c, 0x3498db, 0x2ecc71, 0xf39c12, 0x9b59b6]
    const challenge = this.currentWeeklyChallenge
    
    challenge.topRuns.forEach((run, idx) => {
      if (idx >= 3) return
      
      const bodyGeo = new THREE.CapsuleGeometry(0.35, 0.8, 4, 8)
      const bodyMat = new THREE.MeshStandardMaterial({
        color: colors[idx % colors.length],
        roughness: 0.5,
        metalness: 0.3,
        transparent: true,
        opacity: 0.85
      })
      
      const body = new THREE.Mesh(bodyGeo, bodyMat)
      body.position.y = 1
      
      const headGeo = new THREE.SphereGeometry(0.25, 16, 16)
      const headMat = new THREE.MeshStandardMaterial({
        color: 0xf5cba7,
        roughness: 0.8
      })
      const head = new THREE.Mesh(headGeo, headMat)
      head.position.y = 1.7
      
      const nameCanvas = document.createElement('canvas')
      nameCanvas.width = 256
      nameCanvas.height = 64
      const ctx = nameCanvas.getContext('2d')
      ctx.fillStyle = 'rgba(0,0,0,0.7)'
      ctx.fillRect(0, 0, 256, 64)
      ctx.fillStyle = '#ffd700'
      ctx.font = 'bold 28px Arial'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      const medal = ['🥇', '🥈', '🥉'][idx] || ''
      ctx.fillText(`${medal} ${run.playerName}`, 128, 32)
      
      const nameTexture = new THREE.CanvasTexture(nameCanvas)
      const nameMat = new THREE.SpriteMaterial({ map: nameTexture, transparent: true })
      const nameSprite = new THREE.Sprite(nameMat)
      nameSprite.position.y = 2.8
      nameSprite.scale.set(4, 1, 1)
      
      const group = new THREE.Group()
      group.add(body)
      group.add(head)
      group.add(nameSprite)
      
      const spawn = this.cityBuilder.getSpawnPoint()
      group.position.set(
        spawn.x + (idx - 1.5) * 2,
        spawn.y,
        spawn.z + 5
      )
      
      group.castShadow = true
      group.userData = { 
        opponentIdx: idx,
        ghostFrames: run.ghostFrames || [],
        currentFrame: 0,
        frameTimer: 0
      }
      
      this.scene.add(group)
      this.onlineRaceOpponentMeshes.push(group)
      this.onlineRaceOpponents.push({
        name: run.playerName,
        time: run.time,
        mesh: group,
        progress: 0,
        finished: false,
        finishTime: null,
        ghostFrames: run.ghostFrames || []
      })
    })
  }

  getWeeklyChallenge() {
    return this.currentWeeklyChallenge || this.leaderboard.getWeeklyChallenge()
  }

  submitWeeklyChallengeResult(score) {
    if (!this.currentWeeklyChallenge) return
    
    this.leaderboard.submitWeeklyRun({
      playerName: 'Player',
      mapId: this.currentMapId,
      time: score.timeSeconds,
      score: score.totalScore,
      ghostFrames: this.ghostRecording
    })
    
    this.weeklyChallengeActive = false
  }

  createGhostMesh() {
    if (this.ghostMesh) {
      this.scene.remove(this.ghostMesh)
    }
    if (!this.ghostData || this.ghostData.length === 0) {
      this.ghostMesh = null
      return
    }

    const bodyGeo = new THREE.CapsuleGeometry(0.35, 0.8, 4, 8)
    const bodyMat = new THREE.MeshBasicMaterial({
      color: 0x4ecdc4,
      transparent: true,
      opacity: 0.3,
      wireframe: true
    })
    this.ghostMesh = new THREE.Mesh(bodyGeo, bodyMat)
    this.scene.add(this.ghostMesh)
  }

  updateGhost(deltaTime) {
    if (!this.ghostMesh || !this.ghostData || this.ghostData.length === 0) return

    this.ghostFrameTimer += deltaTime
    const frameInterval = 0.05

    while (this.ghostFrameTimer >= frameInterval && this.ghostFrameIndex < this.ghostData.length - 1) {
      this.ghostFrameIndex++
      this.ghostFrameTimer -= frameInterval
    }

    const frame = this.ghostData[this.ghostFrameIndex]
    if (frame) {
      this.ghostMesh.position.set(frame.x, frame.y, frame.z)
      this.ghostMesh.visible = true
    }

    if (this.ghostFrameIndex >= this.ghostData.length - 1) {
      this.ghostFrameIndex = 0
      this.ghostFrameTimer = 0
    }
  }

  recordGhostFrame(deltaTime) {
    this.ghostRecordTimer += deltaTime
    if (this.ghostRecordTimer >= this.ghostRecordInterval) {
      this.ghostRecordTimer -= this.ghostRecordInterval
      const pos = this.player.getPosition()
      const elapsed = this.scoreSystem.getTime() / 1000
      this.ghostRecording.push({
        x: pos.x,
        y: pos.y,
        z: pos.z,
        t: elapsed
      })
    }
  }

  pauseGame() {
    this.gameState = 'paused'
    this.scoreSystem.pause()
    document.exitPointerLock?.()

    if (this.onStateChange) {
      this.onStateChange(this.gameState)
    }
  }

  resumeGame() {
    this.gameState = 'playing'
    this.scoreSystem.resume()
    this.renderer.domElement.requestPointerLock?.()

    if (this.onStateChange) {
      this.onStateChange(this.gameState)
    }
  }

  finishGame() {
    this.gameState = 'finished'
    this.isRunning = false
    this.scoreSystem.stop()
    document.exitPointerLock?.()

    if (this.routeEditor.isEditing) {
      this.routeEditor.disable()
    }

    const finalScore = this.scoreSystem.calculateFinalScore()

    if (this.ghostRecording.length > 0) {
      this.leaderboard.saveGhostData(this.currentMapId, this.ghostRecording)
    }

    this.leaderboard.addEntry({
      name: 'Player',
      mapId: this.currentMapId,
      score: finalScore.totalScore,
      time: finalScore.timeSeconds,
      grade: finalScore.grade.grade,
      date: Date.now()
    })

    if (this.onlineRaceActive) {
      this.leaderboard.finishRaceAsPlayer({
        name: 'Player',
        mapId: this.currentMapId,
        score: finalScore.totalScore,
        time: finalScore.timeSeconds,
        grade: finalScore.grade.grade,
        isPlayer: true
      })
      this.onlineRaceResults = this.leaderboard.getRaceResults()
      this.onlineRaceActive = false
    }
    
    if (this.weeklyChallengeActive) {
      this.submitWeeklyChallengeResult(finalScore)
    }

    this.skillTree.addSkillPoints(Math.floor(finalScore.totalScore / 500))

    if (this.onStateChange) {
      this.onStateChange(this.gameState, finalScore)
    }
  }

  restartGame() {
    this.clearOnlineRaceOpponents()
    
    this.player.respawn()
    const spawn = this.cityBuilder.getSpawnPoint()
    this.player.position.copy(spawn)
    this.player.resetActionStates()

    this.collectiblesSystem.reset()
    this.collectiblesSystem.createRouteMarkers()
    this.collectiblesSystem.createCheckpoints()

    this.scoreSystem.reset()
    this.scoreSystem.setTotalCollectibles(this.collectiblesSystem.totalCount)
    this.scoreSystem.setTotalCheckpoints(3)

    if (this.routeEditor.isEditing) {
      this.routeEditor.clear()
    }

    this.ghostRecording = []
    this.ghostRecordTimer = 0
    this.ghostFrameIndex = 0
    this.ghostFrameTimer = 0
    this.createGhostMesh()

    if (this.onlineRaceActive) {
      this.onlineRacePosition = 1
      setTimeout(() => {
        this.createOnlineRaceOpponents()
      }, 100)
    }
    
    if (this.weeklyChallengeActive) {
      setTimeout(() => {
        this.createWeeklyChallengeOpponents()
      }, 100)
    }

    this.gameState = 'playing'
    this.isRunning = true
    this.clock.start()
    this.scoreSystem.start()

    if (this.onStateChange) {
      this.onStateChange(this.gameState)
    }

    this.animate()
  }

  unlockSkill(skillId) {
    const success = this.skillTree.unlock(skillId)
    if (success) {
      this.applySkillEffects()
    }
    return success
  }

  updateFreeRoam(deltaTime) {
    if (this.gameMode !== 'free') return

    this.freeRoamExploreTimer += deltaTime

    const playerPos = this.player.getPosition()
    const areaKey = `${Math.floor(playerPos.x / 10)}_${Math.floor(playerPos.z / 10)}`

    if (!this.freeRoamDiscoveries.has(areaKey)) {
      this.freeRoamDiscoveries.add(areaKey)
      this.exploredAreas.push({
        x: playerPos.x,
        z: playerPos.z,
        time: this.freeRoamExploreTimer
      })
      this.saveFreeRoamProgress()
    }
  }

  saveFreeRoamProgress() {
    try {
      const data = {
        discoveries: [...this.freeRoamDiscoveries],
        mapId: this.currentMapId
      }
      localStorage.setItem('parkour_city_freeroam', JSON.stringify(data))
    } catch {}
  }

  loadFreeRoamProgress() {
    try {
      const raw = localStorage.getItem('parkour_city_freeroam')
      if (raw) {
        const data = JSON.parse(raw)
        if (data.mapId === this.currentMapId) {
          this.freeRoamDiscoveries = new Set(data.discoveries || [])
        } else {
          this.freeRoamDiscoveries = new Set()
        }
      }
    } catch {
      this.freeRoamDiscoveries = new Set()
    }
  }

  createFreeRoamSecrets() {
    const secretCount = 15
    const collisionBoxes = this.cityBuilder.getCollisionBoxes()
    
    for (let i = 0; i < secretCount; i++) {
      const randomBox = collisionBoxes[Math.floor(Math.random() * collisionBoxes.length)]
      if (!randomBox) continue
      
      const secretPos = {
        x: (randomBox.minX + randomBox.maxX) / 2 + (Math.random() - 0.5) * 2,
        y: randomBox.maxY + 2 + Math.random() * 3,
        z: (randomBox.minZ + randomBox.maxZ) / 2 + (Math.random() - 0.5) * 2,
        id: `secret_${this.currentMapId}_${i}`
      }
      
      this.freeRoamSecrets.push(secretPos)
      
      const secretGeo = new THREE.OctahedronGeometry(0.5, 0)
      const secretMat = new THREE.MeshBasicMaterial({
        color: 0x9b59b6,
        transparent: true,
        opacity: 0.8
      })
      const secretMesh = new THREE.Mesh(secretGeo, secretMat)
      secretMesh.position.set(secretPos.x, secretPos.y, secretPos.z)
      secretMesh.userData = { secretId: secretPos.id, collected: false, baseY: secretPos.y }
      
      const light = new THREE.PointLight(0x9b59b6, 1, 8)
      secretMesh.add(light)
      
      this.scene.add(secretMesh)
      this.freeRoamSecretMeshes.push(secretMesh)
    }
    
    this.freeRoamTotalSecrets = this.freeRoamSecrets.length
  }

  clearFreeRoamSecrets() {
    this.freeRoamSecretMeshes.forEach(mesh => {
      this.scene.remove(mesh)
      if (mesh.geometry) mesh.geometry.dispose()
      if (mesh.material) mesh.material.dispose()
    })
    this.freeRoamSecretMeshes = []
    this.freeRoamSecrets = []
    this.collectedSecrets = new Set()
    this.freeRoamScore = 0
    this.freeRoamDistanceTraveled = 0
    this.freeRoamHeightsReached = new Set()
    this.freeRoamLastPosition = null
  }

  updateFreeRoamSecrets(deltaTime, playerPos) {
    const time = Date.now() * 0.001
    
    this.freeRoamSecretMeshes.forEach(mesh => {
      if (mesh.userData.collected) return
      
      mesh.rotation.y += deltaTime * 2
      mesh.position.y = mesh.userData.baseY + Math.sin(time * 2) * 0.3
      
      const dist = Math.sqrt(
        Math.pow(playerPos.x - mesh.position.x, 2) +
        Math.pow(playerPos.y - mesh.position.y, 2) +
        Math.pow(playerPos.z - mesh.position.z, 2)
      )
      
      if (dist < 2) {
        mesh.userData.collected = true
        mesh.visible = false
        this.collectedSecrets.add(mesh.userData.secretId)
        this.freeRoamScore += 500
        this.player.addFlowAction('secret_collect')
      }
    })
  }

  updateFreeRoam(deltaTime) {
    if (this.gameMode !== 'free') return

    this.freeRoamExploreTimer += deltaTime

    const playerPos = this.player.getPosition()
    const areaKey = `${Math.floor(playerPos.x / 10)}_${Math.floor(playerPos.z / 10)}`

    if (!this.freeRoamDiscoveries.has(areaKey)) {
      this.freeRoamDiscoveries.add(areaKey)
      this.exploredAreas.push({
        x: playerPos.x,
        z: playerPos.z,
        time: this.freeRoamExploreTimer
      })
      this.freeRoamScore += 100
      this.saveFreeRoamProgress()
    }

    const heightTier = Math.floor(playerPos.y / 10)
    if (heightTier > 0 && !this.freeRoamHeightsReached.has(heightTier)) {
      this.freeRoamHeightsReached.add(heightTier)
      this.freeRoamScore += heightTier * 100
    }

    if (this.freeRoamLastPosition) {
      const dist = Math.sqrt(
        Math.pow(playerPos.x - this.freeRoamLastPosition.x, 2) +
        Math.pow(playerPos.z - this.freeRoamLastPosition.z, 2)
      )
      this.freeRoamDistanceTraveled += dist
    }
    this.freeRoamLastPosition = playerPos.clone()

    this.updateFreeRoamSecrets(deltaTime, playerPos)
  }

  getFreeRoamStats() {
    return {
      areasExplored: this.freeRoamDiscoveries.size,
      totalAreas: 100,
      percentage: Math.min(100, (this.freeRoamDiscoveries.size / 100) * 100),
      exploreTime: this.freeRoamExploreTimer,
      secretsCollected: this.collectedSecrets.size,
      totalSecrets: this.freeRoamTotalSecrets,
      score: this.freeRoamScore,
      distanceTraveled: Math.floor(this.freeRoamDistanceTraveled),
      maxHeight: this.freeRoamHeightsReached.size * 10
    }
  }

  animate() {
    if (!this.isRunning) return

    requestAnimationFrame(this.animate)

    if (this.gameState !== 'playing') {
      this.renderer.render(this.scene, this.camera)
      return
    }

    const deltaTime = Math.min(this.clock.getDelta(), 0.1)

    const result = this.player.update(deltaTime, this.keys, this.cityBuilder)

    if (result.fell) {
      this.scoreSystem.registerFall()
    }

    const collectResult = this.collectiblesSystem.update(deltaTime, this.player.getPosition())

    if (collectResult.collected) {
      this.scoreSystem.addCollectible()
      this.player.addFlowAction('collect')
    }

    if (this.gameMode === 'race') {
      const checkpointResult = this.collectiblesSystem.checkCheckpoints(this.player.getPosition())

      if (checkpointResult.passed) {
        this.scoreSystem.passCheckpoint()
        this.player.addFlowAction('checkpoint')

        if (checkpointResult.isLast) {
          this.finishGame()
          return
        }
      }
    }

    this.recordGhostFrame(deltaTime)
    this.updateGhost(deltaTime)

    this.updateFreeRoam(deltaTime)
    this.updateOnlineRaceOpponents(deltaTime)

    if (this.routeEditor.isEditing) {
      const pos = this.player.getPosition()
      this.routeEditor.updatePreview(pos)
      this.routeEditor.updatePlayback(deltaTime)
    }

    if (this.onScoreUpdate) {
      const currentScore = this.scoreSystem.getCurrentScore()
      if (this.gameMode === 'free') {
        currentScore.freeRoamStats = this.getFreeRoamStats()
      }
      if (this.onlineRaceActive) {
        currentScore.onlineRace = true
      }
      this.onScoreUpdate(currentScore)
    }

    this.renderer.render(this.scene, this.camera)
  }

  getAvailableMaps() {
    return CityBuilder.getAvailableMaps()
  }

  getLeaderboard(mapId) {
    return this.leaderboard.getEntries(mapId || this.currentMapId)
  }

  getWeeklyChallenge() {
    return this.leaderboard.getWeeklyChallenge()
  }

  getOnlineRaceResults() {
    return this.onlineRaceResults
  }

  getSkillTree() {
    return this.skillTree
  }

  getGameState() {
    return this.gameState
  }

  getPlayerState() {
    return this.player.getState()
  }

  getScore() {
    return this.scoreSystem.getCurrentScore()
  }

  getRouteData() {
    return this.routeEditor.getRouteData()
  }

  loadRouteData(data) {
    this.routeEditor.loadRouteData(data)
  }

  destroy() {
    this.isRunning = false
    this.renderer.dispose()
    if (this.renderer.domElement.parentNode) {
      this.renderer.domElement.parentNode.removeChild(this.renderer.domElement)
    }
  }
}
