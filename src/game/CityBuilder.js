import * as THREE from 'three'

export class CityBuilder {
  constructor(scene) {
    this.scene = scene
    this.buildings = []
    this.obstacles = []
    this.collisionBoxes = []
    this.groundY = 0
  }

  build() {
    this.createGround()
    this.createRoads()
    this.createBuildings()
    this.createObstacles()
  }

  createGround() {
    const groundGeo = new THREE.PlaneGeometry(500, 500)
    const groundMat = new THREE.MeshStandardMaterial({
      color: 0x3a3a3a,
      roughness: 0.9,
      metalness: 0.1
    })
    const ground = new THREE.Mesh(groundGeo, groundMat)
    ground.rotation.x = -Math.PI / 2
    ground.position.y = this.groundY
    ground.receiveShadow = true
    this.scene.add(ground)

    const gridHelper = new THREE.GridHelper(500, 100, 0x555555, 0x444444)
    gridHelper.position.y = 0.01
    this.scene.add(gridHelper)
  }

  createRoads() {
    const roadMat = new THREE.MeshStandardMaterial({
      color: 0x2a2a2a,
      roughness: 0.8
    })

    const mainRoad = new THREE.Mesh(
      new THREE.PlaneGeometry(15, 500),
      roadMat
    )
    mainRoad.rotation.x = -Math.PI / 2
    mainRoad.position.y = 0.02
    mainRoad.position.z = 0
    this.scene.add(mainRoad)

    const roadLinesMat = new THREE.MeshBasicMaterial({ color: 0xffff00 })
    for (let i = -240; i < 250; i += 8) {
      const line = new THREE.Mesh(
        new THREE.BoxGeometry(0.3, 0.05, 4),
        roadLinesMat
      )
      line.position.set(0, 0.03, i)
      this.scene.add(line)
    }

    const crossRoad = new THREE.Mesh(
      new THREE.PlaneGeometry(500, 15),
      roadMat
    )
    crossRoad.rotation.x = -Math.PI / 2
    crossRoad.position.y = 0.02
    crossRoad.position.x = 0
    this.scene.add(crossRoad)
  }

  createBuildings() {
    const buildingColors = [
      0x6b7b8c, 0x8b9dc3, 0x5d6d7e, 0x7f8c8d,
      0x95a5a6, 0xbdc3c7, 0x839192, 0x566573
    ]

    const windowMat = new THREE.MeshBasicMaterial({ color: 0xffe066 })

    for (let quadrant = 0; quadrant < 4; quadrant++) {
      const xSign = quadrant % 2 === 0 ? 1 : -1
      const zSign = quadrant < 2 ? 1 : -1

      for (let i = 0; i < 8; i++) {
        for (let j = 0; j < 8; j++) {
          if (Math.random() > 0.2) {
            const width = 8 + Math.random() * 12
            const depth = 8 + Math.random() * 12
            const height = 15 + Math.random() * 60

            const x = xSign * (25 + i * 25 + Math.random() * 5)
            const z = zSign * (25 + j * 25 + Math.random() * 5)

            if (Math.abs(x) < 10 && Math.abs(z) < 10) continue

            const color = buildingColors[Math.floor(Math.random() * buildingColors.length)]
            const buildingMat = new THREE.MeshStandardMaterial({
              color,
              roughness: 0.7,
              metalness: 0.3
            })

            const buildingGeo = new THREE.BoxGeometry(width, height, depth)
            const building = new THREE.Mesh(buildingGeo, buildingMat)
            building.position.set(x, height / 2 + this.groundY, z)
            building.castShadow = true
            building.receiveShadow = true
            this.scene.add(building)

            this.buildings.push(building)
            this.collisionBoxes.push({
              mesh: building,
              minX: x - width / 2,
              maxX: x + width / 2,
              minY: this.groundY,
              maxY: this.groundY + height,
              minZ: z - depth / 2,
              maxZ: z + depth / 2,
              width,
              height,
              depth
            })

            const floors = Math.floor(height / 4)
            const windowsPerSide = Math.floor(width / 3)
            for (let f = 1; f < floors; f++) {
              for (let w = 0; w < windowsPerSide; w++) {
                if (Math.random() > 0.3) {
                  const windowMesh = new THREE.Mesh(
                    new THREE.BoxGeometry(1.5, 2, 0.1),
                    windowMat
                  )
                  const wx = x - width / 2 + 1.5 + w * 3
                  const wy = f * 4
                  windowMesh.position.set(wx, wy, z + depth / 2 + 0.05)
                  this.scene.add(windowMesh)

                  const windowMesh2 = windowMesh.clone()
                  windowMesh2.position.set(wx, wy, z - depth / 2 - 0.05)
                  this.scene.add(windowMesh2)
                }
              }
            }

            if (height > 40 && Math.random() > 0.5) {
              const roofHeight = 5 + Math.random() * 10
              const roofGeo = new THREE.BoxGeometry(width * 0.5, roofHeight, depth * 0.5)
              const roof = new THREE.Mesh(roofGeo, buildingMat)
              roof.position.set(x, height + roofHeight / 2, z)
              roof.castShadow = true
              this.scene.add(roof)

              this.collisionBoxes.push({
                mesh: roof,
                minX: x - width * 0.25,
                maxX: x + width * 0.25,
                minY: this.groundY + height,
                maxY: this.groundY + height + roofHeight,
                minZ: z - depth * 0.25,
                maxZ: z + depth * 0.25,
                width: width * 0.5,
                height: roofHeight,
                depth: depth * 0.5
              })
            }
          }
        }
      }
    }

    this.createParkourRouteBuildings()
  }

  createParkourRouteBuildings() {
    const routeMat = new THREE.MeshStandardMaterial({
      color: 0x4a90d9,
      roughness: 0.5,
      metalness: 0.5
    })

    const platforms = [
      { x: 0, z: -30, w: 12, h: 3, d: 12, y: 3 },
      { x: 8, z: -50, w: 10, h: 2, d: 10, y: 6 },
      { x: -5, z: -70, w: 12, h: 3, d: 12, y: 4 },
      { x: 15, z: -90, w: 8, h: 4, d: 8, y: 8 },
      { x: 0, z: -110, w: 15, h: 3, d: 15, y: 5 },
      { x: -10, z: -130, w: 10, h: 5, d: 10, y: 10 },
      { x: 5, z: -150, w: 12, h: 3, d: 12, y: 7 },
      { x: 0, z: -170, w: 20, h: 2, d: 20, y: 12 },
    ]

    platforms.forEach(p => {
      const platform = new THREE.Mesh(
        new THREE.BoxGeometry(p.w, p.h, p.d),
        routeMat
      )
      platform.position.set(p.x, p.y + p.h / 2, p.z)
      platform.castShadow = true
      platform.receiveShadow = true
      this.scene.add(platform)

      this.buildings.push(platform)
      this.collisionBoxes.push({
        mesh: platform,
        minX: p.x - p.w / 2,
        maxX: p.x + p.w / 2,
        minY: p.y,
        maxY: p.y + p.h,
        minZ: p.z - p.d / 2,
        maxZ: p.z + p.d / 2,
        width: p.w,
        height: p.h,
        depth: p.d
      })
    })
  }

  createObstacles() {
    const obstacleMat = new THREE.MeshStandardMaterial({
      color: 0xe74c3c,
      roughness: 0.6,
      metalness: 0.4
    })

    const barrierPositions = [
      { x: -20, z: 20 },
      { x: 25, z: -15 },
      { x: -15, z: -25 },
      { x: 30, z: 40 },
      { x: -35, z: 50 },
    ]

    barrierPositions.forEach(pos => {
      const barrier = new THREE.Mesh(
        new THREE.BoxGeometry(3, 2, 8),
        obstacleMat
      )
      barrier.position.set(pos.x, 1, pos.z)
      barrier.castShadow = true
      this.scene.add(barrier)

      this.obstacles.push(barrier)
      this.collisionBoxes.push({
        mesh: barrier,
        minX: pos.x - 1.5,
        maxX: pos.x + 1.5,
        minY: 0,
        maxY: 2,
        minZ: pos.z - 4,
        maxZ: pos.z + 4,
        width: 3,
        height: 2,
        depth: 8
      })
    })

    const coneMat = new THREE.MeshStandardMaterial({
      color: 0xff9500,
      roughness: 0.7
    })

    const conePositions = [
      { x: 5, z: 30 },
      { x: -8, z: -10 },
      { x: 12, z: -40 },
    ]

    conePositions.forEach(pos => {
      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(1, 3, 8),
        coneMat
      )
      cone.position.set(pos.x, 1.5, pos.z)
      cone.castShadow = true
      this.scene.add(cone)

      this.obstacles.push(cone)
      this.collisionBoxes.push({
        mesh: cone,
        minX: pos.x - 1,
        maxX: pos.x + 1,
        minY: 0,
        maxY: 3,
        minZ: pos.z - 1,
        maxZ: pos.z + 1,
        width: 2,
        height: 3,
        depth: 2
      })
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
      const px = position.x
      const pz = position.z
      const py = position.y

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
