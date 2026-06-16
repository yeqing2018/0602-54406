import * as THREE from 'three'

export class CollectiblesSystem {
  constructor(scene) {
    this.scene = scene
    this.collectibles = []
    this.collectedCount = 0
    this.totalCount = 0
  }

  createRouteMarkers() {
    const markerPositions = [
      { x: 0, z: 40, y: 2 },
      { x: 5, z: 20, y: 3 },
      { x: -3, z: 0, y: 5 },
      { x: 8, z: -20, y: 4 },
      { x: 0, z: -30, y: 5 },
      { x: 8, z: -50, y: 8 },
      { x: -5, z: -70, y: 6 },
      { x: 15, z: -90, y: 10 },
      { x: 0, z: -110, y: 7 },
      { x: -10, z: -130, y: 12 },
      { x: 5, z: -150, y: 9 },
      { x: 0, z: -170, y: 14 },
      { x: 20, z: 30, y: 2 },
      { x: -20, z: -30, y: 2 },
      { x: 30, z: -50, y: 2 },
      { x: -30, z: 50, y: 2 },
    ]

    markerPositions.forEach((pos, index) => {
      this.createMarker(pos.x, pos.y, pos.z, index)
    })

    this.totalCount = markerPositions.length
  }

  createMarker(x, y, z, index) {
    const group = new THREE.Group()

    const ringGeo = new THREE.TorusGeometry(1, 0.15, 8, 16)
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xffd700,
      emissive: 0xffa500,
      emissiveIntensity: 0.5,
      metalness: 0.8,
      roughness: 0.2
    })
    const ring = new THREE.Mesh(ringGeo, ringMat)
    ring.rotation.x = Math.PI / 2
    group.add(ring)

    const innerRingGeo = new THREE.TorusGeometry(0.6, 0.08, 8, 16)
    const innerRingMat = new THREE.MeshBasicMaterial({
      color: 0xffff00,
      transparent: true,
      opacity: 0.7
    })
    const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat)
    innerRing.rotation.x = Math.PI / 2
    group.add(innerRing)

    const pointLight = new THREE.PointLight(0xffd700, 1, 10)
    group.add(pointLight)

    group.position.set(x, y, z)
    group.userData = {
      index,
      type: 'marker',
      collected: false,
      baseY: y,
      rotationSpeed: 2,
      bobSpeed: 2,
      bobAmplitude: 0.5
    }

    this.scene.add(group)
    this.collectibles.push(group)
  }

  createCheckpoints() {
    const checkpointPositions = [
      { x: 0, z: 0, y: 0, label: '起点' },
      { x: 0, z: -60, y: 0, label: '中点' },
      { x: 0, z: -170, y: 12, label: '终点' },
    ]

    this.checkpoints = []

    checkpointPositions.forEach((cp, index) => {
      const group = new THREE.Group()

      const poleGeo = new THREE.CylinderGeometry(0.2, 0.2, 8, 8)
      const poleMat = new THREE.MeshStandardMaterial({
        color: index === 2 ? 0xff6b6b : 0x4ecdc4,
        metalness: 0.6,
        roughness: 0.4
      })
      const pole = new THREE.Mesh(poleGeo, poleMat)
      pole.position.y = 4
      group.add(pole)

      const flagGeo = new THREE.PlaneGeometry(3, 2)
      const flagMat = new THREE.MeshBasicMaterial({
        color: index === 2 ? 0xff4444 : 0x44ff44,
        side: THREE.DoubleSide
      })
      const flag = new THREE.Mesh(flagGeo, flagMat)
      flag.position.set(1.5, 6.5, 0)
      group.add(flag)

      const beaconGeo = new THREE.SphereGeometry(0.5, 16, 16)
      const beaconMat = new THREE.MeshBasicMaterial({
        color: index === 2 ? 0xff0000 : 0x00ff00,
        transparent: true,
        opacity: 0.8
      })
      const beacon = new THREE.Mesh(beaconGeo, beaconMat)
      beacon.position.y = 8.5
      group.add(beacon)

      group.position.set(cp.x, cp.y, cp.z)
      group.userData = {
        index,
        type: 'checkpoint',
        label: cp.label,
        passed: false,
        beacon
      }

      this.scene.add(group)
      this.checkpoints.push(group)
    })
  }

  update(deltaTime, playerPosition) {
    const time = Date.now() * 0.001

    this.collectibles.forEach(marker => {
      if (marker.userData.collected) return

      marker.rotation.y += marker.userData.rotationSpeed * deltaTime
      marker.position.y = marker.userData.baseY + 
        Math.sin(time * marker.userData.bobSpeed) * marker.userData.bobAmplitude
    })

    if (this.checkpoints) {
      this.checkpoints.forEach(cp => {
        if (cp.userData.beacon) {
          cp.userData.beacon.scale.setScalar(
            1 + Math.sin(time * 3) * 0.3
          )
        }
      })
    }

    return this.checkCollisions(playerPosition)
  }

  checkCollisions(playerPosition) {
    let collected = false

    this.collectibles.forEach(marker => {
      if (marker.userData.collected) return

      const dist = playerPosition.distanceTo(marker.position)
      if (dist < 2) {
        marker.userData.collected = true
        this.collectedCount++
        collected = true
        this.collectEffect(marker.position)
        this.scene.remove(marker)
      }
    })

    return { collected, count: this.collectedCount, total: this.totalCount }
  }

  collectEffect(position) {
    const particleCount = 20
    const group = new THREE.Group()

    for (let i = 0; i < particleCount; i++) {
      const geo = new THREE.SphereGeometry(0.1, 4, 4)
      const mat = new THREE.MeshBasicMaterial({
        color: 0xffd700,
        transparent: true,
        opacity: 1
      })
      const particle = new THREE.Mesh(geo, mat)
      
      const angle = Math.random() * Math.PI * 2
      const speed = 2 + Math.random() * 3
      particle.userData = {
        velocity: new THREE.Vector3(
          Math.cos(angle) * speed,
          2 + Math.random() * 3,
          Math.sin(angle) * speed
        ),
        life: 1
      }
      particle.position.copy(position)
      group.add(particle)
    }

    group.userData = { isEffect: true, life: 1 }
    this.scene.add(group)

    const animate = () => {
      if (!group.parent) return
      
      group.userData.life -= 0.02
      
      group.children.forEach(particle => {
        particle.userData.velocity.y -= 0.1
        particle.position.add(
          particle.userData.velocity.clone().multiplyScalar(0.02)
        )
        particle.material.opacity = group.userData.life
      })

      if (group.userData.life > 0) {
        requestAnimationFrame(animate)
      } else {
        this.scene.remove(group)
      }
    }
    animate()
  }

  checkCheckpoints(playerPosition) {
    if (!this.checkpoints) return { passed: false, checkpoint: null }

    for (let i = 0; i < this.checkpoints.length; i++) {
      const cp = this.checkpoints[i]
      if (cp.userData.passed) continue

      const dist = new THREE.Vector2(
        playerPosition.x - cp.position.x,
        playerPosition.z - cp.position.z
      ).length()

      if (dist < 5 && Math.abs(playerPosition.y - cp.position.y) < 10) {
        cp.userData.passed = true
        return {
          passed: true,
          checkpoint: cp.userData,
          index: i,
          isLast: i === this.checkpoints.length - 1
        }
      }
    }

    return { passed: false, checkpoint: null }
  }

  getProgress() {
    return {
      collected: this.collectedCount,
      total: this.totalCount,
      percentage: this.totalCount > 0 
        ? (this.collectedCount / this.totalCount) * 100 
        : 0
    }
  }

  reset() {
    this.collectibles.forEach(c => this.scene.remove(c))
    if (this.checkpoints) {
      this.checkpoints.forEach(cp => this.scene.remove(cp))
    }
    this.collectibles = []
    this.checkpoints = []
    this.collectedCount = 0
    this.totalCount = 0
  }
}
