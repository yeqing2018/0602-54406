import * as THREE from 'three'
import { CityBuilder } from './CityBuilder.js'
import { Player } from './Player.js'
import { CollectiblesSystem } from './CollectiblesSystem.js'
import { ScoreSystem } from './ScoreSystem.js'

export class GameEngine {
  constructor(container) {
    this.container = container
    this.isRunning = false
    this.isPaused = false
    this.gameState = 'menu'
    
    this.keys = {}
    this.mouseDown = false
    this.lastMouseX = 0
    this.lastMouseY = 0
    
    this.onStateChange = null
    this.onScoreUpdate = null
    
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

    this.cityBuilder = new CityBuilder(this.scene)
    this.cityBuilder.build()

    this.player = new Player(this.scene, this.camera)

    this.collectiblesSystem = new CollectiblesSystem(this.scene)
    this.collectiblesSystem.createRouteMarkers()
    this.collectiblesSystem.createCheckpoints()

    this.scoreSystem = new ScoreSystem()
    this.scoreSystem.setTotalCollectibles(this.collectiblesSystem.totalCount)
    this.scoreSystem.setTotalCheckpoints(3)

    this.clock = new THREE.Clock()

    this.setupEventListeners()

    this.animate = this.animate.bind(this)
  }

  setupLighting() {
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
    this.scene.add(ambientLight)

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

    const hemisphereLight = new THREE.HemisphereLight(0x87ceeb, 0x3a5f3a, 0.4)
    this.scene.add(hemisphereLight)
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

  startGame() {
    this.gameState = 'playing'
    this.isRunning = true
    this.clock.start()
    this.scoreSystem.start()
    
    if (this.onStateChange) {
      this.onStateChange(this.gameState)
    }
    
    this.renderer.domElement.requestPointerLock?.()
    
    this.animate()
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
    
    const finalScore = this.scoreSystem.calculateFinalScore()
    
    if (this.onStateChange) {
      this.onStateChange(this.gameState, finalScore)
    }
  }

  restartGame() {
    this.player.respawn()
    this.collectiblesSystem.reset()
    this.collectiblesSystem.createRouteMarkers()
    this.collectiblesSystem.createCheckpoints()
    this.scoreSystem.reset()
    this.scoreSystem.setTotalCollectibles(this.collectiblesSystem.totalCount)
    this.scoreSystem.setTotalCheckpoints(3)
    
    this.gameState = 'playing'
    this.isRunning = true
    this.clock.start()
    this.scoreSystem.start()
    
    if (this.onStateChange) {
      this.onStateChange(this.gameState)
    }
    
    this.animate()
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

    const collectResult = this.collectiblesSystem.update(
      deltaTime,
      this.player.getPosition()
    )

    if (collectResult.collected) {
      this.scoreSystem.addCollectible()
      this.player.addFlowAction('collect')
    }

    const checkpointResult = this.collectiblesSystem.checkCheckpoints(
      this.player.getPosition()
    )

    if (checkpointResult.passed) {
      this.scoreSystem.passCheckpoint()
      this.player.addFlowAction('checkpoint')
      
      if (checkpointResult.isLast) {
        this.finishGame()
        return
      }
    }

    if (this.onScoreUpdate) {
      this.onScoreUpdate(this.scoreSystem.getCurrentScore())
    }

    this.renderer.render(this.scene, this.camera)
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

  destroy() {
    this.isRunning = false
    this.renderer.dispose()
    if (this.renderer.domElement.parentNode) {
      this.renderer.domElement.parentNode.removeChild(this.renderer.domElement)
    }
  }
}
