import * as THREE from 'three'

const MAP_CONFIGS = {
  default: {
    name: '默认城市', bgColor: 0x87ceeb, fogColor: 0x87ceeb, fogNear: 80, fogFar: 300,
    groundColor: 0x3a3a3a, groundRoughness: 0.9, sidewalkColor: 0x6b6b6b, roadColor: 0x2a2a2a,
    buildingColors: [0x6b7b8c, 0x8b9dc3, 0x5d6d7e, 0x7f8c8d, 0x95a5a6, 0xbdc3c7],
    roofColor: 0x4a4a5a, accentColor: 0x4a90d9, spawnPoint: { x: 0, y: 1.7, z: 50 },
    ambientIntensity: 0.6, ambientColor: 0xffffff, sunIntensity: 0.9, sunColor: 0xffffff,
    sunPosition: { x: 50, y: 80, z: 30 }, buildingHeightMin: 15, buildingHeightMax: 75,
    buildingWidthMin: 8, buildingWidthMax: 20, buildingStyle: 'modern', decorationDensity: 0.6, parkourDifficulty: 1.0
  },
  paris: {
    name: '巴黎', bgColor: 0xc8b8a0, fogColor: 0xc8b8a0, fogNear: 60, fogFar: 250,
    groundColor: 0x9e8e7e, groundRoughness: 0.85, sidewalkColor: 0xc4b49e, roadColor: 0x4a4038,
    buildingColors: [0xe8d8c8, 0xd4c4b4, 0xc8b8a0, 0xbfa898, 0xdcc8b0, 0xcfbfa8],
    roofColor: 0x7a6a5a, accentColor: 0xd4a574, spawnPoint: { x: -30, y: 1.7, z: 40 },
    ambientIntensity: 0.7, ambientColor: 0xfff0d0, sunIntensity: 0.8, sunColor: 0xffe8c0,
    sunPosition: { x: 40, y: 60, z: 20 }, buildingHeightMin: 10, buildingHeightMax: 40,
    buildingWidthMin: 6, buildingWidthMax: 16, buildingStyle: 'haussmann', decorationDensity: 0.8, parkourDifficulty: 0.8
  },
  hongkong: {
    name: '香港', bgColor: 0x1a1a2e, fogColor: 0x1a1a2e, fogNear: 40, fogFar: 200,
    groundColor: 0x1a1a2a, groundRoughness: 0.7, sidewalkColor: 0x2a2a3a, roadColor: 0x0f0f1f,
    buildingColors: [0x2a2a3e, 0x3a3a4e, 0x1a1a3e, 0x4a4a5e, 0x2a2a4e, 0x3a3a5e],
    roofColor: 0x1a1a2e, accentColor: 0xff6b9d, spawnPoint: { x: 20, y: 1.7, z: 45 },
    ambientIntensity: 0.3, ambientColor: 0x4040ff, sunIntensity: 0.3, sunColor: 0x8888ff,
    sunPosition: { x: -30, y: 40, z: 10 }, buildingHeightMin: 25, buildingHeightMax: 105,
    buildingWidthMin: 5, buildingWidthMax: 14, buildingStyle: 'neon', decorationDensity: 0.9, parkourDifficulty: 1.3
  },
  dubai: {
    name: '迪拜', bgColor: 0xf5deb3, fogColor: 0xf5deb3, fogNear: 100, fogFar: 400,
    groundColor: 0xc2b280, groundRoughness: 0.95, sidewalkColor: 0xd4c4a0, roadColor: 0x3a3528,
    buildingColors: [0xf0f0f0, 0xe0e0e0, 0xd0d0d0, 0xffffff, 0xe8e8e8, 0xd8d8d8],
    roofColor: 0xc0c0c0, accentColor: 0xc9a96e, spawnPoint: { x: 0, y: 1.7, z: 55 },
    ambientIntensity: 0.8, ambientColor: 0xfff8e0, sunIntensity: 1.2, sunColor: 0xfffff0,
    sunPosition: { x: 80, y: 100, z: 50 }, buildingHeightMin: 30, buildingHeightMax: 130,
    buildingWidthMin: 8, buildingWidthMax: 20, buildingStyle: 'futuristic', decorationDensity: 0.4, parkourDifficulty: 1.1
  },
  newyork: {
    name: '纽约', bgColor: 0x708090, fogColor: 0x708090, fogNear: 70, fogFar: 280,
    groundColor: 0x4a4a4a, groundRoughness: 0.85, sidewalkColor: 0x7a7a7a, roadColor: 0x2a2a2a,
    buildingColors: [0x5a5a6a, 0x6a6a7a, 0x4a4a5a, 0x7a7a8a, 0x3a3a4a, 0x8a8a9a],
    roofColor: 0x3a3a4a, accentColor: 0x2ecc71, spawnPoint: { x: -25, y: 1.7, z: 50 },
    ambientIntensity: 0.5, ambientColor: 0xd0d0e0, sunIntensity: 0.7, sunColor: 0xfff0e0,
    sunPosition: { x: 60, y: 70, z: 40 }, buildingHeightMin: 20, buildingHeightMax: 90,
    buildingWidthMin: 10, buildingWidthMax: 18, buildingStyle: 'brownstone', decorationDensity: 0.7, parkourDifficulty: 1.0
  }
}

export class CityBuilder {
  constructor(scene, mapId = 'default') {
    this.scene = scene
    this.buildings = []
    this.obstacles = []
    this.collisionBoxes = []
    this.groundY = 0
    this.mapId = mapId
    this.config = MAP_CONFIGS[mapId] || MAP_CONFIGS.default
    this.rooftopPaths = []
    this.decorations = []
  }

  getSpawnPoint() {
    const sp = this.config.spawnPoint
    return new THREE.Vector3(sp.x, sp.y, sp.z)
  }

  setMap(mapId) {
    this.mapId = mapId
    this.config = MAP_CONFIGS[mapId] || MAP_CONFIGS.default
  }

  static getAvailableMaps() {
    return Object.entries(MAP_CONFIGS).map(([id, config]) => ({ id, name: config.name }))
  }

  build() {
    this.createGround()
    this.createRoads()
    this.createBuildings()
    this.createObstacles()
    this.createParkourRoute()
    this.createMapSpecificElements()
    this.createDecorations()
    this.createRooftopPaths()
  }

  clear() {
    const toRemove = [...this.buildings, ...this.obstacles, ...this.rooftopPaths, ...this.decorations]
    toRemove.forEach(obj => {
      if (obj.parent) obj.parent.remove(obj)
      if (obj.geometry) obj.geometry.dispose()
      if (obj.material) {
        if (Array.isArray(obj.material)) obj.material.forEach(m => m.dispose())
        else obj.material.dispose()
      }
    })
    this.buildings = []
    this.obstacles = []
    this.collisionBoxes = []
    this.rooftopPaths = []
    this.decorations = []
    const removeObjects = []
    this.scene.traverse(child => {
      if (child !== this.scene && !(child instanceof THREE.Light) && !(child instanceof THREE.Camera)) removeObjects.push(child)
    })
    removeObjects.forEach(obj => { if (obj.parent) obj.parent.remove(obj) })
  }

  createGround() {
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(500, 500),
      new THREE.MeshStandardMaterial({ color: this.config.groundColor, roughness: this.config.groundRoughness, metalness: 0.1 })
    )
    ground.rotation.x = -Math.PI / 2
    ground.position.y = this.groundY
    ground.receiveShadow = true
    this.scene.add(ground)
    this.scene.add(new THREE.GridHelper(500, 100, 0x555555, 0x444444).translateY(0.01))
    this.scene.fog = new THREE.Fog(this.config.fogColor, this.config.fogNear, this.config.fogFar)
    this.scene.background = new THREE.Color(this.config.bgColor)
    this.scene.add(new THREE.AmbientLight(this.config.ambientColor, this.config.ambientIntensity))
    const sun = new THREE.DirectionalLight(this.config.sunColor, this.config.sunIntensity)
    sun.position.set(this.config.sunPosition.x, this.config.sunPosition.y, this.config.sunPosition.z)
    sun.castShadow = true
    sun.shadow.mapSize.width = 2048
    sun.shadow.mapSize.height = 2048
    sun.shadow.camera.near = 0.5
    sun.shadow.camera.far = 500
    sun.shadow.camera.left = -150
    sun.shadow.camera.right = 150
    sun.shadow.camera.top = 150
    sun.shadow.camera.bottom = -150
    this.scene.add(sun)
  }

  createRoads() {
    const roadMat = new THREE.MeshStandardMaterial({ color: this.config.roadColor, roughness: 0.8 })
    const swMat = new THREE.MeshStandardMaterial({ color: this.config.sidewalkColor, roughness: 0.75 })
    const mainRoad = new THREE.Mesh(new THREE.PlaneGeometry(15, 500), roadMat)
    mainRoad.rotation.x = -Math.PI / 2; mainRoad.position.y = 0.02; this.scene.add(mainRoad)
    for (const sx of [9, -9]) {
      const sw = new THREE.Mesh(new THREE.PlaneGeometry(3, 500), swMat)
      sw.rotation.x = -Math.PI / 2; sw.position.set(sx, 0.025, 0); this.scene.add(sw)
    }
    const lineColor = this.mapId === 'hongkong' ? 0xffffff : 0xffff00
    const linesMat = new THREE.MeshBasicMaterial({ color: lineColor })
    for (let i = -240; i < 250; i += 8) {
      const line = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.05, 4), linesMat)
      line.position.set(0, 0.03, i); this.scene.add(line)
    }
    const crossRoad = new THREE.Mesh(new THREE.PlaneGeometry(500, 15), roadMat)
    crossRoad.rotation.x = -Math.PI / 2; crossRoad.position.y = 0.02; this.scene.add(crossRoad)
    for (const sz of [9, -9]) {
      const csw = new THREE.Mesh(new THREE.PlaneGeometry(500, 3), swMat)
      csw.rotation.x = -Math.PI / 2; csw.position.set(0, 0.025, sz); this.scene.add(csw)
    }
  }

  createBuildings() {
    const windowMat = new THREE.MeshBasicMaterial({ color: 0xffe066 })
    const balconyMat = new THREE.MeshStandardMaterial({ color: 0x888888, roughness: 0.7, metalness: 0.3 })
    for (let quadrant = 0; quadrant < 4; quadrant++) {
      const xSign = quadrant % 2 === 0 ? 1 : -1
      const zSign = quadrant < 2 ? 1 : -1
      for (let i = 0; i < 8; i++) {
        for (let j = 0; j < 8; j++) {
          if (Math.random() > 0.2) {
            const dims = this.getBuildingDimensions()
            const x = xSign * (25 + i * 25 + Math.random() * 5)
            const z = zSign * (25 + j * 25 + Math.random() * 5)
            if (Math.abs(x) < 10 && Math.abs(z) < 10) continue
            const color = this.config.buildingColors[Math.floor(Math.random() * this.config.buildingColors.length)]
            const bMat = new THREE.MeshStandardMaterial({ color, roughness: 0.7, metalness: 0.3 })
            const roll = Math.random()
            if (roll < 0.15) this.createLShapedBuilding(x, z, dims, bMat, windowMat, balconyMat)
            else if (roll < 0.25) this.createTShapedBuilding(x, z, dims, bMat, windowMat, balconyMat)
            else if (roll < 0.4) this.createSteppedBuilding(x, z, dims, bMat, windowMat, balconyMat)
            else this.createBoxBuilding(x, z, dims, bMat, windowMat, balconyMat)
          }
        }
      }
    }
  }

  createBoxBuilding(x, z, dims, bMat, windowMat, balconyMat) {
    const { width, depth, height } = dims
    const b = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), bMat)
    b.position.set(x, height / 2 + this.groundY, z); b.castShadow = true; b.receiveShadow = true
    this.scene.add(b); this.buildings.push(b)
    this.collisionBoxes.push({ mesh: b, minX: x - width / 2, maxX: x + width / 2, minY: this.groundY, maxY: this.groundY + height, minZ: z - depth / 2, maxZ: z + depth / 2, width, height, depth })
    this.addWindows(x, h => h, z, width, height, depth, windowMat)
    this.addRooftopDetails(x, height, z, width, depth)
    this.addFireEscapes(x, height, z, width, depth)
    this.addBalconies(x, height, z, width, depth, balconyMat)
  }

  createLShapedBuilding(x, z, dims, bMat, windowMat, balconyMat) {
    const { width, depth, height } = dims
    const w1 = width, d1 = depth, h1 = height
    const w2 = width * 0.5, d2 = depth * 0.5, h2 = height * (0.7 + Math.random() * 0.3)
    const p1 = new THREE.Mesh(new THREE.BoxGeometry(w1, h1, d1), bMat)
    p1.position.set(x - w2 / 2, h1 / 2 + this.groundY, z); p1.castShadow = true; p1.receiveShadow = true
    this.scene.add(p1); this.buildings.push(p1)
    this.collisionBoxes.push({ mesh: p1, minX: x - w2 / 2 - w1 / 2, maxX: x - w2 / 2 + w1 / 2, minY: this.groundY, maxY: this.groundY + h1, minZ: z - d1 / 2, maxZ: z + d1 / 2, width: w1, height: h1, depth: d1 })
    const p2 = new THREE.Mesh(new THREE.BoxGeometry(w2, h2, d2), bMat)
    p2.position.set(x + w1 / 2 - w2 / 2, h2 / 2 + this.groundY, z + d1 / 2 - d2 / 2); p2.castShadow = true; p2.receiveShadow = true
    this.scene.add(p2); this.buildings.push(p2)
    this.collisionBoxes.push({ mesh: p2, minX: x + w1 / 2 - w2, maxX: x + w1 / 2, minY: this.groundY, maxY: this.groundY + h2, minZ: z + d1 / 2 - d2, maxZ: z + d1 / 2, width: w2, height: h2, depth: d2 })
    this.addWindows(x - w2 / 2, h => h, z, w1, h1, d1, windowMat)
    this.addRooftopDetails(x - w2 / 2, h1, z, w1, d1)
    this.addBalconies(x - w2 / 2, h1, z, w1, d1, balconyMat)
  }

  createTShapedBuilding(x, z, dims, bMat, windowMat, balconyMat) {
    const { width, depth, height } = dims
    const w2 = width * 0.4, d1 = depth * 0.5, h1 = height
    const w1 = width, d2 = depth, h2 = height * (0.6 + Math.random() * 0.3)
    const stem = new THREE.Mesh(new THREE.BoxGeometry(w2, h1, d1), bMat)
    stem.position.set(x, h1 / 2 + this.groundY, z); stem.castShadow = true; stem.receiveShadow = true
    this.scene.add(stem); this.buildings.push(stem)
    this.collisionBoxes.push({ mesh: stem, minX: x - w2 / 2, maxX: x + w2 / 2, minY: this.groundY, maxY: this.groundY + h1, minZ: z - d1 / 2, maxZ: z + d1 / 2, width: w2, height: h1, depth: d1 })
    const cross = new THREE.Mesh(new THREE.BoxGeometry(w1, h2, d2 * 0.4), bMat)
    cross.position.set(x, h2 / 2 + this.groundY, z - d1 / 2 + d2 * 0.2); cross.castShadow = true; cross.receiveShadow = true
    this.scene.add(cross); this.buildings.push(cross)
    this.collisionBoxes.push({ mesh: cross, minX: x - w1 / 2, maxX: x + w1 / 2, minY: this.groundY, maxY: this.groundY + h2, minZ: z - d1 / 2 - d2 * 0.2, maxZ: z - d1 / 2 + d2 * 0.2, width: w1, height: h2, depth: d2 * 0.4 })
    this.addWindows(x, h => h, z, w2, h1, d1, windowMat)
    this.addRooftopDetails(x, h1, z, w2, d1)
  }

  createSteppedBuilding(x, z, dims, bMat, windowMat, balconyMat) {
    const { width, depth, height } = dims
    const steps = 2 + Math.floor(Math.random() * 2)
    const stepH = height / steps, shrink = 0.15
    for (let s = 0; s < steps; s++) {
      const sw = width * (1 - s * shrink), sd = depth * (1 - s * shrink)
      const sy = this.groundY + s * stepH
      const sx = x + (s % 2 === 0 ? 0 : (width - sw) * 0.3)
      const m = new THREE.Mesh(new THREE.BoxGeometry(sw, stepH, sd), bMat)
      m.position.set(sx, sy + stepH / 2, z); m.castShadow = true; m.receiveShadow = true
      this.scene.add(m); this.buildings.push(m)
      this.collisionBoxes.push({ mesh: m, minX: sx - sw / 2, maxX: sx + sw / 2, minY: sy, maxY: sy + stepH, minZ: z - sd / 2, maxZ: z + sd / 2, width: sw, height: stepH, depth: sd })
      this.addWindows(sx, h => h, z, sw, stepH, sd, windowMat)
      if (s < steps - 1) {
        const nw = width * (1 - (s + 1) * shrink), pW = sw - nw, pY = sy + stepH
        if (pW > 1) {
          const pMat = new THREE.MeshStandardMaterial({ color: 0x666666, roughness: 0.8 })
          const plat = new THREE.Mesh(new THREE.BoxGeometry(pW, 0.3, sd * 0.3), pMat)
          plat.position.set(sx - sw / 2 + pW / 2, pY + 0.15, z + sd / 2 - sd * 0.15)
          plat.castShadow = true; this.scene.add(plat); this.buildings.push(plat)
          this.collisionBoxes.push({ mesh: plat, minX: sx - sw / 2, maxX: sx - sw / 2 + pW, minY: pY, maxY: pY + 0.3, minZ: z + sd / 2 - sd * 0.3, maxZ: z + sd / 2, width: pW, height: 0.3, depth: sd * 0.3 })
        }
      }
    }
    this.addRooftopDetails(x, height, z, width * (1 - (steps - 1) * shrink), depth * (1 - (steps - 1) * shrink))
  }

  addRooftopDetails(x, height, z, width, depth) {
    const roofMat = new THREE.MeshStandardMaterial({ color: this.config.roofColor, roughness: 0.8, metalness: 0.2 })
    const tankMat = new THREE.MeshStandardMaterial({ color: 0x5a5a5a, roughness: 0.6, metalness: 0.4 })
    const gardenMat = new THREE.MeshStandardMaterial({ color: 0x4a8c3f, roughness: 0.9 })
    const topY = this.groundY + height
    if (Math.random() > 0.4) {
      const tx = x - width / 2 + 2 + Math.random() * Math.max(width - 4, 1)
      const tz = z - depth / 2 + 2 + Math.random() * Math.max(depth - 4, 1)
      const tank = new THREE.Mesh(new THREE.BoxGeometry(1.5, 2, 1.5), tankMat)
      tank.position.set(tx, topY + 1, tz); tank.castShadow = true
      this.scene.add(tank); this.buildings.push(tank)
      this.collisionBoxes.push({ mesh: tank, minX: tx - 0.75, maxX: tx + 0.75, minY: topY, maxY: topY + 2, minZ: tz - 0.75, maxZ: tz + 0.75, width: 1.5, height: 2, depth: 1.5 })
    }
    if (Math.random() > 0.5) {
      const count = 1 + Math.floor(Math.random() * 3)
      for (let i = 0; i < count; i++) {
        const ax = x - width / 2 + 1 + Math.random() * Math.max(width - 2, 1)
        const az = z - depth / 2 + 1 + Math.random() * Math.max(depth - 2, 1)
        const ac = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.8, 0.8), tankMat)
        ac.position.set(ax, topY + 0.4, az); ac.castShadow = true
        this.scene.add(ac); this.buildings.push(ac)
        this.collisionBoxes.push({ mesh: ac, minX: ax - 0.6, maxX: ax + 0.6, minY: topY, maxY: topY + 0.8, minZ: az - 0.4, maxZ: az + 0.4, width: 1.2, height: 0.8, depth: 0.8 })
      }
    }
    if (this.mapId === 'newyork' && Math.random() > 0.3) {
      const garden = new THREE.Mesh(new THREE.BoxGeometry(width * 0.4, 0.3, depth * 0.4), gardenMat)
      garden.position.set(x, topY + 0.15, z); garden.castShadow = true; this.scene.add(garden)
    }
    if (Math.random() > 0.6) this.addRoof(x, height, z, width, depth, roofMat)
  }

  addFireEscapes(x, height, z, width, depth) {
    if (height < 20 || Math.random() > 0.5) return
    const eMat = new THREE.MeshStandardMaterial({ color: 0x3a3a3a, roughness: 0.6, metalness: 0.5 })
    const side = Math.random() > 0.5 ? 1 : -1
    const floors = Math.floor(height / 6)
    for (let f = 2; f < floors; f++) {
      const fy = this.groundY + f * 6
      const plat = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.1, depth * 0.15), eMat)
      plat.position.set(x + side * (width / 2 + 0.75), fy, z); plat.castShadow = true
      this.scene.add(plat); this.buildings.push(plat)
      this.collisionBoxes.push({ mesh: plat, minX: x + side * width / 2, maxX: x + side * (width / 2 + 1.5), minY: fy - 0.05, maxY: fy + 0.15, minZ: z - depth * 0.075, maxZ: z + depth * 0.075, width: 1.5, height: 0.2, depth: depth * 0.15 })
      if (f > 2) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1, depth * 0.15), eMat)
        rail.position.set(x + side * (width / 2 + 1.45), fy + 0.5, z); this.scene.add(rail)
      }
    }
  }

  addBalconies(x, height, z, width, depth, bMat) {
    if (this.mapId === 'dubai' || this.mapId === 'hongkong') return
    const floors = Math.floor(height / 5)
    const count = Math.min(floors, 3 + Math.floor(Math.random() * 3))
    for (let i = 0; i < count; i++) {
      const floor = 2 + Math.floor(Math.random() * Math.max(floors - 2, 1))
      const by = this.groundY + floor * 5
      const side = Math.random() > 0.5 ? 1 : -1
      const balc = new THREE.Mesh(new THREE.BoxGeometry(width * 0.3, 0.2, 1.5), bMat)
      balc.position.set(x + side * (width / 2 + width * 0.15), by, z); balc.castShadow = true
      this.scene.add(balc); this.buildings.push(balc)
      this.collisionBoxes.push({ mesh: balc, minX: x + side * width / 2, maxX: x + side * (width / 2 + width * 0.3), minY: by - 0.1, maxY: by + 0.2, minZ: z - 0.75, maxZ: z + 0.75, width: width * 0.3, height: 0.3, depth: 1.5 })
      const rail = new THREE.Mesh(new THREE.BoxGeometry(width * 0.3, 0.8, 0.05), bMat)
      rail.position.set(x + side * (width / 2 + width * 0.15), by + 0.5, z + 0.7); this.scene.add(rail)
    }
  }

  getBuildingDimensions() {
    const c = this.config
    return {
      width: c.buildingWidthMin + Math.random() * (c.buildingWidthMax - c.buildingWidthMin),
      depth: c.buildingWidthMin + Math.random() * (c.buildingWidthMax - c.buildingWidthMin),
      height: c.buildingHeightMin + Math.random() * (c.buildingHeightMax - c.buildingHeightMin)
    }
  }

  addWindows(x, getY, z, width, height, depth, windowMat) {
    const floors = Math.floor(height / 4)
    const wps = Math.floor(width / 3)
    for (let f = 1; f < floors; f++) {
      for (let w = 0; w < wps; w++) {
        if (Math.random() > 0.3) {
          const wy = f * 4, wx = x - width / 2 + 1.5 + w * 3
          const wColor = this.mapId === 'hongkong' && Math.random() > 0.5 ? 0xff6b9d : 0xffe066
          const mat = this.mapId === 'hongkong' ? new THREE.MeshBasicMaterial({ color: wColor }) : windowMat
          const wm1 = new THREE.Mesh(new THREE.BoxGeometry(1.5, 2, 0.1), mat)
          wm1.position.set(wx, wy, z + depth / 2 + 0.05); this.scene.add(wm1)
          const wm2 = wm1.clone(); wm2.position.set(wx, wy, z - depth / 2 - 0.05); this.scene.add(wm2)
        }
      }
    }
  }

  addRoof(x, height, z, width, depth, bMat) {
    const rh = 5 + Math.random() * 10
    if (this.mapId === 'dubai') {
      const spire = new THREE.Mesh(new THREE.ConeGeometry(width * 0.15, rh * 2, 8), bMat)
      spire.position.set(x, height + rh, z); spire.castShadow = true
      this.scene.add(spire); this.buildings.push(spire)
      this.collisionBoxes.push({ mesh: spire, minX: x - width * 0.15, maxX: x + width * 0.15, minY: this.groundY + height, maxY: this.groundY + height + rh * 2, minZ: z - width * 0.15, maxZ: z + width * 0.15, width: width * 0.3, height: rh * 2, depth: width * 0.3 })
    } else {
      const roof = new THREE.Mesh(new THREE.BoxGeometry(width * 0.5, rh, depth * 0.5), bMat)
      roof.position.set(x, height + rh / 2, z); roof.castShadow = true
      this.scene.add(roof); this.buildings.push(roof)
      this.collisionBoxes.push({ mesh: roof, minX: x - width * 0.25, maxX: x + width * 0.25, minY: this.groundY + height, maxY: this.groundY + height + rh, minZ: z - depth * 0.25, maxZ: z + depth * 0.25, width: width * 0.5, height: rh, depth: depth * 0.5 })
    }
  }

  createParkourRoute() {
    const routeMat = new THREE.MeshStandardMaterial({ color: this.config.accentColor, roughness: 0.5, metalness: 0.5 })
    this.getParkourPlatforms().forEach(p => {
      const plat = new THREE.Mesh(new THREE.BoxGeometry(p.w, p.h, p.d), routeMat)
      plat.position.set(p.x, p.y + p.h / 2, p.z); plat.castShadow = true; plat.receiveShadow = true
      this.scene.add(plat); this.buildings.push(plat)
      this.collisionBoxes.push({ mesh: plat, minX: p.x - p.w / 2, maxX: p.x + p.w / 2, minY: p.y, maxY: p.y + p.h, minZ: p.z - p.d / 2, maxZ: p.z + p.d / 2, width: p.w, height: p.h, depth: p.d })
    })
  }

  getParkourPlatforms() {
    switch (this.mapId) {
      case 'paris': return [
        { x: -30, z: -25, w: 10, h: 2.5, d: 8, y: 2.5 }, { x: -22, z: -45, w: 8, h: 2, d: 8, y: 5 },
        { x: -15, z: -60, w: 10, h: 2, d: 10, y: 3 }, { x: -25, z: -80, w: 12, h: 3, d: 10, y: 6 },
        { x: -10, z: -100, w: 8, h: 2, d: 8, y: 8 }, { x: -20, z: -120, w: 10, h: 2, d: 10, y: 5 },
        { x: -5, z: -140, w: 14, h: 2.5, d: 14, y: 10 }, { x: -15, z: -160, w: 8, h: 3, d: 8, y: 14 },
        { x: 0, z: -180, w: 12, h: 2, d: 12, y: 8 }, { x: -10, z: -200, w: 10, h: 2, d: 10, y: 18 },
        { x: 5, z: -210, w: 6, h: 2, d: 6, y: 25 }, { x: -5, z: -225, w: 8, h: 2, d: 8, y: 22 }
      ]
      case 'hongkong': return [
        { x: 20, z: -25, w: 8, h: 2, d: 6, y: 3 }, { x: 25, z: -45, w: 6, h: 2, d: 6, y: 8 },
        { x: 30, z: -60, w: 5, h: 2, d: 5, y: 15 }, { x: 22, z: -80, w: 7, h: 2, d: 7, y: 12 },
        { x: 35, z: -95, w: 5, h: 2, d: 5, y: 22 }, { x: 28, z: -110, w: 6, h: 2, d: 6, y: 18 },
        { x: 40, z: -130, w: 5, h: 2, d: 5, y: 28 }, { x: 30, z: -150, w: 4, h: 2, d: 4, y: 35 },
        { x: 20, z: -170, w: 6, h: 2, d: 6, y: 25 }, { x: 35, z: -190, w: 5, h: 2, d: 5, y: 40 },
        { x: 25, z: -210, w: 4, h: 2, d: 4, y: 48 }, { x: 40, z: -230, w: 3, h: 2, d: 3, y: 55 }
      ]
      case 'dubai': return [
        { x: 0, z: -30, w: 14, h: 3.5, d: 14, y: 4 }, { x: 12, z: -55, w: 10, h: 3, d: 10, y: 9 },
        { x: -8, z: -75, w: 12, h: 3, d: 12, y: 7 }, { x: 18, z: -95, w: 8, h: 3, d: 8, y: 14 },
        { x: 5, z: -115, w: 14, h: 3.5, d: 14, y: 11 }, { x: -12, z: -135, w: 10, h: 4, d: 10, y: 18 },
        { x: 10, z: -155, w: 8, h: 3, d: 8, y: 24 }, { x: 0, z: -175, w: 16, h: 3, d: 16, y: 16 },
        { x: -8, z: -195, w: 10, h: 4, d: 10, y: 28 }, { x: 5, z: -215, w: 6, h: 3, d: 6, y: 35 },
        { x: -5, z: -235, w: 8, h: 3, d: 8, y: 42 }
      ]
      case 'newyork': return [
        { x: -25, z: -25, w: 10, h: 3, d: 10, y: 3 }, { x: -18, z: -45, w: 8, h: 2, d: 8, y: 8 },
        { x: -30, z: -60, w: 10, h: 3, d: 10, y: 6 }, { x: -20, z: -80, w: 8, h: 2, d: 8, y: 14 },
        { x: -35, z: -100, w: 12, h: 3, d: 12, y: 10 }, { x: -25, z: -120, w: 8, h: 3, d: 8, y: 18 },
        { x: -15, z: -140, w: 10, h: 2, d: 10, y: 14 }, { x: -30, z: -160, w: 8, h: 3, d: 8, y: 22 },
        { x: -20, z: -180, w: 12, h: 3, d: 12, y: 16 }, { x: -35, z: -200, w: 6, h: 2, d: 6, y: 28 },
        { x: -25, z: -220, w: 8, h: 3, d: 8, y: 24 }
      ]
      default: return [
        { x: 0, z: -30, w: 12, h: 3, d: 12, y: 3 }, { x: 8, z: -50, w: 10, h: 2, d: 10, y: 6 },
        { x: -5, z: -70, w: 12, h: 3, d: 12, y: 4 }, { x: 15, z: -90, w: 8, h: 4, d: 8, y: 8 },
        { x: 0, z: -110, w: 15, h: 3, d: 15, y: 5 }, { x: -10, z: -130, w: 10, h: 5, d: 10, y: 10 },
        { x: 5, z: -150, w: 12, h: 3, d: 12, y: 7 }, { x: 0, z: -170, w: 20, h: 2, d: 20, y: 12 }
      ]
    }
  }

  createMapSpecificElements() {
    switch (this.mapId) {
      case 'paris': this.createParisElements(); break
      case 'hongkong': this.createHongKongElements(); break
      case 'dubai': this.createDubaiElements(); break
      case 'newyork': this.createNewYorkElements(); break
    }
  }

  createParisElements() {
    this.createEiffelTower(); this.createNotreDameArea(); this.createSeineBridge()
  }

  createEiffelTower() {
    const mat = new THREE.MeshStandardMaterial({ color: 0x8b7355, roughness: 0.6, metalness: 0.4 })
    const bw = 14, th = 70
    for (let i = 0; i < 4; i++) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(2, th * 0.6, 2), mat)
      const a = (i * Math.PI) / 2 + Math.PI / 4
      leg.position.set(Math.cos(a) * bw * 0.4, th * 0.3, Math.sin(a) * bw * 0.4 - 200)
      leg.castShadow = true; this.scene.add(leg); this.buildings.push(leg)
    }
    const pMat = new THREE.MeshStandardMaterial({ color: 0x8b7355, roughness: 0.5, metalness: 0.5 })
    const climbs = [{ y: th * 0.3, w: 12, d: 12 }, { y: th * 0.6, w: 10, d: 10 }, { y: th * 0.85, w: 6, d: 6 }]
    climbs.forEach(p => {
      const plat = new THREE.Mesh(new THREE.BoxGeometry(p.w, 1, p.d), pMat)
      plat.position.set(0, p.y, -200); plat.castShadow = true
      this.scene.add(plat); this.buildings.push(plat)
      this.collisionBoxes.push({ mesh: plat, minX: -p.w / 2, maxX: p.w / 2, minY: p.y, maxY: p.y + 1, minZ: -200 - p.d / 2, maxZ: -200 + p.d / 2, width: p.w, height: 1, depth: p.d })
    })
    const top = new THREE.Mesh(new THREE.ConeGeometry(1.5, th * 0.2, 4), mat)
    top.position.set(0, th, -200); top.castShadow = true; this.scene.add(top); this.buildings.push(top)
    const beacon = new THREE.PointLight(0xffdd44, 3, 30)
    beacon.position.set(0, th + 5, -200); this.scene.add(beacon)
  }

  createNotreDameArea() {
    const sMat = new THREE.MeshStandardMaterial({ color: 0xb0a090, roughness: 0.8, metalness: 0.1 })
    const cx = -60, cz = -60
    const body = new THREE.Mesh(new THREE.BoxGeometry(20, 18, 12), sMat)
    body.position.set(cx, 9, cz); body.castShadow = true
    this.scene.add(body); this.buildings.push(body)
    this.collisionBoxes.push({ mesh: body, minX: cx - 10, maxX: cx + 10, minY: 0, maxY: 18, minZ: cz - 6, maxZ: cz + 6, width: 20, height: 18, depth: 12 })
    const twG = new THREE.BoxGeometry(4, 30, 4)
    for (const dx of [-6, 6]) {
      const tw = new THREE.Mesh(twG.clone(), sMat)
      tw.position.set(cx + dx, 15, cz); tw.castShadow = true
      this.scene.add(tw); this.buildings.push(tw)
      this.collisionBoxes.push({ mesh: tw, minX: cx + dx - 2, maxX: cx + dx + 2, minY: 0, maxY: 30, minZ: cz - 2, maxZ: cz + 2, width: 4, height: 30, depth: 4 })
    }
    const roof = new THREE.Mesh(new THREE.ConeGeometry(6, 12, 4), new THREE.MeshStandardMaterial({ color: 0x4a6a4a, roughness: 0.7 }))
    roof.position.set(cx, 24, cz); roof.rotation.y = Math.PI / 4; roof.castShadow = true
    this.scene.add(roof); this.buildings.push(roof)
  }

  createSeineBridge() {
    const bMat = new THREE.MeshStandardMaterial({ color: 0xa09080, roughness: 0.6, metalness: 0.3 })
    const wMat = new THREE.MeshStandardMaterial({ color: 0x2a5a8a, roughness: 0.3, metalness: 0.5 })
    const river = new THREE.Mesh(new THREE.PlaneGeometry(30, 200), wMat)
    river.rotation.x = -Math.PI / 2; river.position.set(50, 0.01, -100); this.scene.add(river)
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(10, 1.5, 30), bMat)
    bridge.position.set(50, 5, -100); bridge.castShadow = true; bridge.receiveShadow = true
    this.scene.add(bridge); this.buildings.push(bridge)
    this.collisionBoxes.push({ mesh: bridge, minX: 45, maxX: 55, minY: 4.25, maxY: 5.75, minZ: -115, maxZ: -85, width: 10, height: 1.5, depth: 30 })
    for (let i = 0; i < 4; i++) {
      const arch = new THREE.Mesh(new THREE.TorusGeometry(3, 0.4, 8, 12, Math.PI), bMat)
      arch.position.set(50, 4.5, -115 + i * 10); arch.rotation.y = Math.PI / 2; arch.rotation.z = Math.PI
      this.scene.add(arch)
    }
    const rMat = new THREE.MeshStandardMaterial({ color: 0x8a7a6a, roughness: 0.7 })
    for (const rx of [45.5, 54.5]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.3, 1.5, 30), rMat)
      rail.position.set(rx, 6, -100); this.scene.add(rail)
    }
  }

  createHongKongElements() {
    this.createNeonSigns(); this.createBambooScaffolding(); this.createRooftopWaterTowers()
  }

  createNeonSigns() {
    const nc = [0xff6b9d, 0x00ffff, 0xff00ff, 0x00ff00, 0xffff00, 0xff4444, 0x44aaff]
    for (let i = 0; i < 20; i++) {
      const c = nc[Math.floor(Math.random() * nc.length)]
      const m = new THREE.MeshBasicMaterial({ color: c })
      const sx = (Math.random() - 0.5) * 160, sy = 5 + Math.random() * 35, sz = (Math.random() - 0.5) * 200
      const sign = new THREE.Mesh(new THREE.BoxGeometry(3 + Math.random() * 6, 1 + Math.random() * 2.5, 0.3), m)
      sign.position.set(sx, sy, sz); this.scene.add(sign)
      const l = new THREE.PointLight(c, 3, 18); l.position.set(sx, sy, sz + (Math.random() > 0.5 ? 1 : -1)); this.scene.add(l)
    }
    for (let i = 0; i < 8; i++) {
      const c = nc[Math.floor(Math.random() * nc.length)]
      const vx = (Math.random() - 0.5) * 120, vy = 8 + Math.random() * 25, vz = (Math.random() - 0.5) * 180
      const vs = new THREE.Mesh(new THREE.BoxGeometry(1.5, 4 + Math.random() * 4, 0.2), new THREE.MeshBasicMaterial({ color: c }))
      vs.position.set(vx, vy, vz); this.scene.add(vs)
      const vl = new THREE.PointLight(c, 2, 12); vl.position.set(vx, vy, vz + 1); this.scene.add(vl)
    }
  }

  createBambooScaffolding() {
    const bMat = new THREE.MeshStandardMaterial({ color: 0x8b7d3c, roughness: 0.9 })
    const positions = [{ x: -45, z: -50, height: 30 }, { x: 55, z: -120, height: 40 }, { x: -60, z: -170, height: 25 }]
    positions.forEach(pos => {
      const levels = Math.floor(pos.height / 4)
      for (let l = 0; l < levels; l++) {
        const ly = l * 4, pw = 5, pd = 3
        const plat = new THREE.Mesh(new THREE.BoxGeometry(pw, 0.2, pd), bMat)
        plat.position.set(pos.x, ly + 2, pos.z); plat.castShadow = true
        this.scene.add(plat); this.buildings.push(plat)
        this.collisionBoxes.push({ mesh: plat, minX: pos.x - pw / 2, maxX: pos.x + pw / 2, minY: ly + 1.9, maxY: ly + 2.2, minZ: pos.z - pd / 2, maxZ: pos.z + pd / 2, width: pw, height: 0.3, depth: pd })
        for (const [ox, oz] of [[pos.x - pw / 2 + 0.3, pos.z - pd / 2 + 0.3], [pos.x + pw / 2 - 0.3, pos.z + pd / 2 - 0.3]]) {
          const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 4, 6), bMat)
          pole.position.set(ox, ly, oz); this.scene.add(pole)
        }
      }
    })
  }

  createRooftopWaterTowers() {
    const tMat = new THREE.MeshStandardMaterial({ color: 0x5a6a4a, roughness: 0.7 })
    const lMat = new THREE.MeshStandardMaterial({ color: 0x6a5a3a, roughness: 0.8 })
    for (let i = 0; i < 6; i++) {
      const wx = (Math.random() - 0.5) * 150, wz = (Math.random() - 0.5) * 200, by = 30 + Math.random() * 50
      for (const [lx, lz] of [[wx - 1, wz - 1], [wx + 1, wz + 1]]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 4, 6), lMat)
        leg.position.set(lx, by + 2, lz); this.scene.add(leg)
      }
      const tank = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 2.5, 8), tMat)
      tank.position.set(wx, by + 5.25, wz); tank.castShadow = true
      this.scene.add(tank); this.buildings.push(tank)
      this.collisionBoxes.push({ mesh: tank, minX: wx - 1.5, maxX: wx + 1.5, minY: by + 4, maxY: by + 6.5, minZ: wz - 1.5, maxZ: wz + 1.5, width: 3, height: 2.5, depth: 3 })
    }
  }

  createDubaiElements() {
    this.createBurjKhalifa(); this.createPalmIsland(); this.createDesertDunes()
  }

  createBurjKhalifa() {
    const mat = new THREE.MeshStandardMaterial({ color: 0xc0c0c0, roughness: 0.2, metalness: 0.8 })
    const h = 120
    const tower = new THREE.Mesh(new THREE.ConeGeometry(8, h, 6), mat)
    tower.position.set(0, h / 2, -200); tower.castShadow = true
    this.scene.add(tower); this.buildings.push(tower)
    this.collisionBoxes.push({ mesh: tower, minX: -8, maxX: 8, minY: 0, maxY: h, minZ: -208, maxZ: -192, width: 16, height: h, depth: 16 })
    const oMat = new THREE.MeshStandardMaterial({ color: 0xc9a96e, roughness: 0.4, metalness: 0.6 })
    const decks = [{ y: 35, w: 12, d: 12 }, { y: 65, w: 8, d: 8 }, { y: 95, w: 5, d: 5 }, { y: 110, w: 3, d: 3 }]
    decks.forEach(p => {
      const plat = new THREE.Mesh(new THREE.BoxGeometry(p.w, 1, p.d), oMat)
      plat.position.set(0, p.y + 0.5, -200); plat.castShadow = true; plat.receiveShadow = true
      this.scene.add(plat); this.buildings.push(plat)
      this.collisionBoxes.push({ mesh: plat, minX: -p.w / 2, maxX: p.w / 2, minY: p.y, maxY: p.y + 1, minZ: -200 - p.d / 2, maxZ: -200 + p.d / 2, width: p.w, height: 1, depth: p.d })
    })
    const spire = new THREE.Mesh(new THREE.ConeGeometry(0.5, 15, 8), new THREE.MeshStandardMaterial({ color: 0xe0e0e0, roughness: 0.1, metalness: 0.9 }))
    spire.position.set(0, h + 7.5, -200); spire.castShadow = true
    this.scene.add(spire); this.buildings.push(spire)
    const tl = new THREE.PointLight(0xffffcc, 4, 40); tl.position.set(0, h + 15, -200); this.scene.add(tl)
  }

  createPalmIsland() {
    const sMat = new THREE.MeshStandardMaterial({ color: 0xd4c490, roughness: 0.95 })
    const wMat = new THREE.MeshStandardMaterial({ color: 0x1a8aaa, roughness: 0.2, metalness: 0.5 })
    const pMat = new THREE.MeshStandardMaterial({ color: 0xbfa878, roughness: 0.7, metalness: 0.2 })
    const water = new THREE.Mesh(new THREE.CircleGeometry(40, 32), wMat)
    water.rotation.x = -Math.PI / 2; water.position.set(80, 0.01, -150); this.scene.add(water)
    const trunk = new THREE.Mesh(new THREE.BoxGeometry(5, 0.5, 25), sMat)
    trunk.position.set(80, 0.1, -150); this.scene.add(trunk)
    const walkway = new THREE.Mesh(new THREE.BoxGeometry(3, 1, 25), pMat)
    walkway.position.set(80, 0.5, -150); walkway.castShadow = true; walkway.receiveShadow = true
    this.scene.add(walkway); this.buildings.push(walkway)
    this.collisionBoxes.push({ mesh: walkway, minX: 78.5, maxX: 81.5, minY: 0, maxY: 1, minZ: -162.5, maxZ: -137.5, width: 3, height: 1, depth: 25 })
    for (const a of [-0.8, -0.4, 0, 0.4, 0.8]) {
      const frond = new THREE.Mesh(new THREE.BoxGeometry(4, 0.3, 15), sMat)
      frond.position.set(80 + Math.sin(a) * 10, 0.15, -155 + Math.cos(a) * 5); frond.rotation.y = a; this.scene.add(frond)
      const fw = new THREE.Mesh(new THREE.BoxGeometry(2, 0.8, 12), pMat)
      fw.position.set(80 + Math.sin(a) * 10, 0.4, -155 + Math.cos(a) * 5); fw.rotation.y = a; fw.castShadow = true
      this.scene.add(fw); this.buildings.push(fw)
    }
  }

  createDesertDunes() {
    const dMat = new THREE.MeshStandardMaterial({ color: 0xd4b878, roughness: 0.95 })
    const dunes = [{ x: -80, z: -80, s: 8 }, { x: -90, z: -120, s: 6 }, { x: -75, z: -160, s: 10 }, { x: -100, z: -200, s: 7 }, { x: -85, z: -40, s: 5 }]
    dunes.forEach(dp => {
      const dune = new THREE.Mesh(new THREE.SphereGeometry(dp.s, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), dMat)
      dune.position.set(dp.x, 0, dp.z); dune.scale.y = 0.4; dune.castShadow = true; dune.receiveShadow = true
      this.scene.add(dune); this.buildings.push(dune)
      this.collisionBoxes.push({ mesh: dune, minX: dp.x - dp.s, maxX: dp.x + dp.s, minY: 0, maxY: dp.s * 0.4, minZ: dp.z - dp.s, maxZ: dp.z + dp.s, width: dp.s * 2, height: dp.s * 0.4, depth: dp.s * 2 })
    })
  }

  createNewYorkElements() {
    this.createBrooklynBridge(); this.createCentralPark(); this.createEmpireStatePlatform()
  }

  createBrooklynBridge() {
    const mat = new THREE.MeshStandardMaterial({ color: 0xc0c0c0, roughness: 0.5, metalness: 0.6 })
    const cMat = new THREE.MeshStandardMaterial({ color: 0xa0a0a0, roughness: 0.4, metalness: 0.7 })
    const bLen = 70
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(10, 1.5, bLen), mat)
    bridge.position.set(40, 15, -80); bridge.castShadow = true; bridge.receiveShadow = true
    this.scene.add(bridge); this.buildings.push(bridge)
    this.collisionBoxes.push({ mesh: bridge, minX: 35, maxX: 45, minY: 14.25, maxY: 15.75, minZ: -115, maxZ: -45, width: 10, height: 1.5, depth: bLen })
    const twG = new THREE.BoxGeometry(3, 25, 3)
    for (const tz of [-115, -45]) {
      const tw = new THREE.Mesh(twG.clone(), mat); tw.position.set(40, 27.5, tz); tw.castShadow = true
      this.scene.add(tw); this.buildings.push(tw)
      this.collisionBoxes.push({ mesh: tw, minX: 38.5, maxX: 41.5, minY: 15, maxY: 40, minZ: tz - 1.5, maxZ: tz + 1.5, width: 3, height: 25, depth: 3 })
    }
    for (let i = 0; i < 8; i++) {
      const t = i / 7, z = -115 + t * bLen, sag = Math.sin(t * Math.PI) * 8
      for (const side of [-5, 5]) {
        const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 12, 6), cMat)
        cable.position.set(40 + side, 20 + sag / 2, z); cable.rotation.z = side > 0 ? -0.3 : 0.3
        this.scene.add(cable)
      }
    }
    for (let i = 0; i < 12; i++) {
      const t = i / 11, z = -110 + t * 60, sag = Math.sin(t * Math.PI) * 6
      for (const side of [-5, 5]) {
        const vc = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, sag + 5, 4), cMat)
        vc.position.set(40 + side, 17.5 + sag / 2, z); this.scene.add(vc)
      }
    }
  }

  createCentralPark() {
    const gMat = new THREE.MeshStandardMaterial({ color: 0x3a7a3a, roughness: 0.9 })
    const tMat = new THREE.MeshStandardMaterial({ color: 0x5a3a1a, roughness: 0.9 })
    const lMat = new THREE.MeshStandardMaterial({ color: 0x2a6a2a, roughness: 0.8 })
    const park = new THREE.Mesh(new THREE.PlaneGeometry(40, 80), gMat)
    park.rotation.x = -Math.PI / 2; park.position.set(-50, 0.05, -120); this.scene.add(park)
    const path = new THREE.Mesh(new THREE.PlaneGeometry(3, 80), new THREE.MeshStandardMaterial({ color: 0x8a7a6a, roughness: 0.8 }))
    path.rotation.x = -Math.PI / 2; path.position.set(-50, 0.06, -120); this.scene.add(path)
    for (let i = 0; i < 15; i++) {
      const tx = -65 + Math.random() * 30, tz = -155 + Math.random() * 70, th = 4 + Math.random() * 6
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.4, th, 6), tMat)
      trunk.position.set(tx, th / 2, tz); trunk.castShadow = true; this.scene.add(trunk); this.buildings.push(trunk)
      const leaves = new THREE.Mesh(new THREE.SphereGeometry(2 + Math.random() * 1.5, 8, 6), lMat)
      leaves.position.set(tx, th + 1, tz); leaves.castShadow = true; this.scene.add(leaves)
      this.collisionBoxes.push({ mesh: trunk, minX: tx - 0.5, maxX: tx + 0.5, minY: 0, maxY: th, minZ: tz - 0.5, maxZ: tz + 0.5, width: 1, height: th, depth: 1 })
    }
    const bMat = new THREE.MeshStandardMaterial({ color: 0x8a7a6a, roughness: 0.8 })
    for (let i = 0; i < 5; i++) {
      const bx = -60 + Math.random() * 20, bz = -150 + Math.random() * 60
      const bench = new THREE.Mesh(new THREE.BoxGeometry(2, 0.8, 0.5), bMat)
      bench.position.set(bx, 0.4, bz); bench.castShadow = true
      this.scene.add(bench); this.decorations.push(bench)
      this.collisionBoxes.push({ mesh: bench, minX: bx - 1, maxX: bx + 1, minY: 0, maxY: 0.8, minZ: bz - 0.25, maxZ: bz + 0.25, width: 2, height: 0.8, depth: 0.5 })
    }
  }

  createEmpireStatePlatform() {
    const mat = new THREE.MeshStandardMaterial({ color: 0x7a7a8a, roughness: 0.5, metalness: 0.5 })
    const h = 80, x = 50, z = -160
    const body = new THREE.Mesh(new THREE.BoxGeometry(14, h, 14), mat)
    body.position.set(x, h / 2, z); body.castShadow = true; body.receiveShadow = true
    this.scene.add(body); this.buildings.push(body)
    this.collisionBoxes.push({ mesh: body, minX: x - 7, maxX: x + 7, minY: 0, maxY: h, minZ: z - 7, maxZ: z + 7, width: 14, height: h, depth: 14 })
    const stepMat = new THREE.MeshStandardMaterial({ color: 0x6a6a7a, roughness: 0.5, metalness: 0.5 })
    const steps = [
      { y: 0, w: 18, d: 18, h: 5 }, { y: 5, w: 16, d: 16, h: 15 },
      { y: 20, w: 14, d: 14, h: 20 }, { y: 40, w: 12, d: 12, h: 20 },
      { y: 60, w: 10, d: 10, h: 20 }
    ]
    steps.forEach(s => {
      const step = new THREE.Mesh(new THREE.BoxGeometry(s.w, s.h, s.d), stepMat)
      step.position.set(x, s.y + s.h / 2, z); step.castShadow = true
      this.scene.add(step); this.buildings.push(step)
    })
    const vpMat = new THREE.MeshStandardMaterial({ color: 0xc9a96e, roughness: 0.4, metalness: 0.6 })
    const viewPlat = new THREE.Mesh(new THREE.BoxGeometry(12, 1, 12), vpMat)
    viewPlat.position.set(x, h - 10, z); viewPlat.castShadow = true; viewPlat.receiveShadow = true
    this.scene.add(viewPlat); this.buildings.push(viewPlat)
    this.collisionBoxes.push({ mesh: viewPlat, minX: x - 6, maxX: x + 6, minY: h - 10, maxY: h - 9, minZ: z - 6, maxZ: z + 6, width: 12, height: 1, depth: 12 })
    const spire = new THREE.Mesh(new THREE.ConeGeometry(1, 15, 8), mat)
    spire.position.set(x, h + 7.5, z); spire.castShadow = true
    this.scene.add(spire); this.buildings.push(spire)
    const beacon = new THREE.PointLight(0xffffff, 3, 30)
    beacon.position.set(x, h + 15, z); this.scene.add(beacon)
  }

  createDecorations() {
    const density = this.config.decorationDensity
    const carColors = [0xcc0000, 0x0000cc, 0xcccc00, 0x00cc00, 0xffffff, 0x333333, 0xff6600]
    const carMat = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.5, metalness: 0.3 })
    const benchMat = new THREE.MeshStandardMaterial({ color: 0x8a7a6a, roughness: 0.8 })
    const lampMat = new THREE.MeshStandardMaterial({ color: 0x4a4a4a, roughness: 0.6, metalness: 0.4 })
    const trashMat = new THREE.MeshStandardMaterial({ color: 0x5a5a5a, roughness: 0.7 })
    const lightMat = new THREE.MeshBasicMaterial({ color: 0xffeecc })

    const carCount = Math.floor(20 * density)
    for (let i = 0; i < carCount; i++) {
      const color = carColors[Math.floor(Math.random() * carColors.length)]
      const onMainRoad = Math.random() > 0.5
      let cx, cz, cw, cd
      if (onMainRoad) {
        cx = (Math.random() - 0.5) * 6
        cz = (Math.random() - 0.5) * 400
        cw = 2; cd = 4
      } else {
        cx = (Math.random() - 0.5) * 400
        cz = (Math.random() - 0.5) * 6
        cw = 4; cd = 2
      }
      const car = new THREE.Mesh(new THREE.BoxGeometry(cw, 1.2, cd), carMat(color))
      car.position.set(cx, 0.6, cz); car.castShadow = true
      this.scene.add(car); this.decorations.push(car)
      this.collisionBoxes.push({ mesh: car, minX: cx - cw / 2, maxX: cx + cw / 2, minY: 0, maxY: 1.2, minZ: cz - cd / 2, maxZ: cz + cd / 2, width: cw, height: 1.2, depth: cd })
    }

    const benchCount = Math.floor(12 * density)
    for (let i = 0; i < benchCount; i++) {
      const side = Math.random() > 0.5 ? 1 : -1
      const bx = side * (8 + Math.random() * 2)
      const bz = (Math.random() - 0.5) * 300
      const bench = new THREE.Mesh(new THREE.BoxGeometry(2, 0.8, 0.6), benchMat)
      bench.position.set(bx, 0.4, bz); bench.castShadow = true
      this.scene.add(bench); this.decorations.push(bench)
      this.collisionBoxes.push({ mesh: bench, minX: bx - 1, maxX: bx + 1, minY: 0, maxY: 0.8, minZ: bz - 0.3, maxZ: bz + 0.3, width: 2, height: 0.8, depth: 0.6 })
    }

    const lampCount = Math.floor(16 * density)
    for (let i = 0; i < lampCount; i++) {
      const side = Math.random() > 0.5 ? 1 : -1
      const lx = side * (9 + Math.random())
      const lz = (Math.random() - 0.5) * 300
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 5, 6), lampMat)
      pole.position.set(lx, 2.5, lz); this.scene.add(pole); this.decorations.push(pole)
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.3, 6, 4), lightMat)
      bulb.position.set(lx, 5.2, lz); this.scene.add(bulb); this.decorations.push(bulb)
      const lampLight = new THREE.PointLight(0xffeecc, 1, 15)
      lampLight.position.set(lx, 5.2, lz); this.scene.add(lampLight)
    }

    const trashCount = Math.floor(10 * density)
    for (let i = 0; i < trashCount; i++) {
      const side = Math.random() > 0.5 ? 1 : -1
      const tx = side * (8 + Math.random() * 3)
      const tz = (Math.random() - 0.5) * 300
      const trash = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.8, 8), trashMat)
      trash.position.set(tx, 0.4, tz); trash.castShadow = true
      this.scene.add(trash); this.decorations.push(trash)
      this.collisionBoxes.push({ mesh: trash, minX: tx - 0.3, maxX: tx + 0.3, minY: 0, maxY: 0.8, minZ: tz - 0.3, maxZ: tz + 0.3, width: 0.6, height: 0.8, depth: 0.6 })
    }
  }

  createRooftopPaths() {
    const tallBuildings = this.collisionBoxes.filter(b => b.maxY - b.minY > 25)
    if (tallBuildings.length < 2) return
    const pathMat = new THREE.MeshStandardMaterial({ color: 0x5a5a6a, roughness: 0.6, metalness: 0.4 })
    const maxPaths = Math.min(tallBuildings.length - 1, 8)

    for (let i = 0; i < maxPaths; i++) {
      const a = tallBuildings[i]
      const b = tallBuildings[i + 1]
      if (!b) break
      const dist = Math.sqrt((a.minX - b.minX) ** 2 + (a.minZ - b.minZ) ** 2)
      if (dist > 60 || dist < 5) continue
      const ax = (a.minX + a.maxX) / 2, az = (a.minZ + a.maxZ) / 2
      const bx = (b.minX + b.maxX) / 2, bz = (b.minZ + b.maxZ) / 2
      const pathY = Math.max(a.maxY, b.maxY) + 0.5
      const midX = (ax + bx) / 2, midZ = (az + bz) / 2
      const pathLen = dist * 0.8
      const angle = Math.atan2(bx - ax, bz - az)

      const path = new THREE.Mesh(new THREE.BoxGeometry(2, 0.3, pathLen), pathMat)
      path.position.set(midX, pathY, midZ)
      path.rotation.y = angle
      path.castShadow = true; path.receiveShadow = true
      this.scene.add(path); this.rooftopPaths.push(path)
      this.collisionBoxes.push({
        mesh: path,
        minX: midX - 1, maxX: midX + 1,
        minY: pathY - 0.15, maxY: pathY + 0.15,
        minZ: midZ - pathLen / 2, maxZ: midZ + pathLen / 2,
        width: 2, height: 0.3, depth: pathLen
      })

      const railMat = new THREE.MeshStandardMaterial({ color: 0x4a4a5a, roughness: 0.7 })
      for (const offset of [-0.9, 0.9]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1, pathLen), railMat)
        rail.position.set(midX + Math.cos(angle + Math.PI / 2) * offset, pathY + 0.5, midZ + Math.sin(angle + Math.PI / 2) * offset)
        rail.rotation.y = angle
        this.scene.add(rail); this.rooftopPaths.push(rail)
      }
    }
  }

  createObstacles() {
    const obstacleMat = new THREE.MeshStandardMaterial({ color: 0xe74c3c, roughness: 0.6, metalness: 0.4 })
    const barrierPositions = [
      { x: -20, z: 20 }, { x: 25, z: -15 }, { x: -15, z: -25 },
      { x: 30, z: 40 }, { x: -35, z: 50 }
    ]
    barrierPositions.forEach(pos => {
      const barrier = new THREE.Mesh(new THREE.BoxGeometry(3, 2, 8), obstacleMat)
      barrier.position.set(pos.x, 1, pos.z); barrier.castShadow = true
      this.scene.add(barrier); this.obstacles.push(barrier)
      this.collisionBoxes.push({ mesh: barrier, minX: pos.x - 1.5, maxX: pos.x + 1.5, minY: 0, maxY: 2, minZ: pos.z - 4, maxZ: pos.z + 4, width: 3, height: 2, depth: 8 })
    })
    const coneMat = new THREE.MeshStandardMaterial({ color: 0xff9500, roughness: 0.7 })
    const conePositions = [{ x: 5, z: 30 }, { x: -8, z: -10 }, { x: 12, z: -40 }]
    conePositions.forEach(pos => {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(1, 3, 8), coneMat)
      cone.position.set(pos.x, 1.5, pos.z); cone.castShadow = true
      this.scene.add(cone); this.obstacles.push(cone)
      this.collisionBoxes.push({ mesh: cone, minX: pos.x - 1, maxX: pos.x + 1, minY: 0, maxY: 3, minZ: pos.z - 1, maxZ: pos.z + 1, width: 2, height: 3, depth: 2 })
    })
  }

  getCollisionBoxes() {
    return this.collisionBoxes
  }

  getGroundY() {
    return this.groundY
  }

  checkPlatformCollision(position, radius, height) {
    let onGround = false
    let groundY = this.groundY
    for (const box of this.collisionBoxes) {
      const px = position.x, pz = position.z, py = position.y
      const withinX = px + radius > box.minX && px - radius < box.maxX
      const withinZ = pz + radius > box.minZ && pz - radius < box.maxZ
      if (withinX && withinZ) {
        if (py >= box.minY - 0.5 && py <= box.maxY + 2.0) {
          if (py <= box.maxY + 1.0 && py >= box.maxY - 2.0) {
            if (box.maxY > groundY) {
              groundY = box.maxY
              onGround = true
            }
          }
        }
      }
    }
    return { onGround, groundY }
  }

  checkWallCollision(position, velocity, radius) {
    const newPos = position.clone().add(velocity)
    for (const box of this.collisionBoxes) {
      if (newPos.y > box.maxY + 1) continue
      if (newPos.y + 1.7 < box.minY) continue
      const withinX = newPos.x + radius > box.minX && newPos.x - radius < box.maxX
      const withinZ = newPos.z + radius > box.minZ && newPos.z - radius < box.maxZ
      if (withinX && withinZ) {
        const overlapX = Math.min(newPos.x + radius - box.minX, box.maxX - (newPos.x - radius))
        const overlapZ = Math.min(newPos.z + radius - box.minZ, box.maxZ - (newPos.z - radius))
        if (overlapX < overlapZ) {
          if (newPos.x < (box.minX + box.maxX) / 2) {
            velocity.x = -Math.abs(velocity.x) * 0.3
            newPos.x = box.minX - radius - 0.01
          } else {
            velocity.x = Math.abs(velocity.x) * 0.3
            newPos.x = box.maxX + radius + 0.01
          }
        } else {
          if (newPos.z < (box.minZ + box.maxZ) / 2) {
            velocity.z = -Math.abs(velocity.z) * 0.3
            newPos.z = box.minZ - radius - 0.01
          } else {
            velocity.z = Math.abs(velocity.z) * 0.3
            newPos.z = box.maxZ + radius + 0.01
          }
        }
      }
    }
    return { position: newPos, velocity }
  }
}