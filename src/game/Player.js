import * as THREE from 'three'

export class Player {
  constructor(scene, camera) {
    this.scene = scene
    this.camera = camera

    this.position = new THREE.Vector3(0, 1.7, 50)
    this.velocity = new THREE.Vector3(0, 0, 0)
    this.acceleration = new THREE.Vector3(0, 0, 0)

    this.radius = 0.5
    this.height = 1.7

    this.baseSpeed = 12
    this.speed = 12
    this.jumpForce = 10
    this.gravity = -25
    this.groundY = 0

    this.isGrounded = true
    this.isJumping = false
    this.isRolling = false
    this.isClimbing = false
    this.rollTimer = 0
    this.rollDuration = 0.5

    this.isWallRunning = false
    this.wallRunSide = 0
    this.wallRunTimer = 0
    this.wallRunMaxDuration = 1.5
    this.wallRunNormal = new THREE.Vector3()
    this.wallRunEntrySpeed = 0

    this.isCatLeaping = false
    this.catLeapTarget = null

    this.isKongVaulting = false
    this.kongVaultTimer = 0
    this.kongVaultDuration = 0.4

    this.isPrecisionJumping = false
    this.precisionJumpTarget = null
    this.precisionJumpLockTimer = 0

    this.isSpeedDescending = false
    this.speedDescendWall = null
    this.speedDescendSliding = false

    this.isLandingRolling = false
    this.landingRollTimer = 0
    this.landingRollDuration = 0.4

    this.isCatGrabbing = false
    this.catGrabLedge = null
    this.catGrabStamina = 100
    this.catGrabMaxStamina = 100
    this.catGrabDrainRate = 15

    this.hasDoubleJumped = false
    this.canDoubleJump = false

    this.inertia = 0.92
    this.airInertia = 0.98
    this.momentumInertia = 0.96
    this.currentMomentum = 0
    this.maxMomentum = 1.5
    this.momentumDecayRate = 0.3
    this.momentumGainRate = 0.8

    this.landingVelocityThreshold = 8
    this.hardLandingThreshold = 15
    this.landingRollMinVelocity = 12

    this.wallRunGravityScale = 0.3
    this.wallRunSpeedDecay = 0.98
    this.wallRunMinSpeed = 6

    this.catLeapChainBonus = 1.2
    this.comboActionWindow = 2000

    this.vaultHeightThreshold = 2.5
    this.vaultMaxObstacleHeight = 3

    this.moveDirection = new THREE.Vector3()
    this.cameraAngle = 0
    this.cameraPitch = 0.3
    this.cameraDistance = 10
    this.cameraHeight = 5

    this.flowScore = 0
    this.consecutiveActions = 0
    this.lastActionTime = 0
    this.comboActions = new Set()

    this.skillEffects = {}

    this.wallRunCooldown = 0
    this.kongVaultCooldown = 0
    this.precisionCooldown = 0

    this.landingImpactVelocity = 0
    this.isLanding = false
    this.landingTimer = 0
    this.landingDuration = 0.15

    this.wallRunJumpBoost = 1.3
    this.catLeapChainWindow = 0
    this.catLeapChainDuration = 0.5

    this.trailParticles = []
    this.trailTimer = 0
    this.trailInterval = 0.05
    this.trailMaxCount = 30

    this.createMesh()
    this.setupCamera()
  }

  setSkillEffects(effects) {
    this.skillEffects = effects || {}
    if (!effects) return
    
    if (effects.jumpForceBonus) {
      this.jumpForce = 10 + effects.jumpForceBonus
    }
    
    if (effects.wallRunDuration) {
      this.wallRunMaxDuration = effects.wallRunDuration
    }
    
    if (effects.canDoubleJump) {
      this.canDoubleJump = true
    }
    
    if (effects.rollDurationBonus) {
      this.rollDuration = 0.5 + effects.rollDurationBonus
    }
    
    if (effects.speedBonus) {
      this.speed = this.baseSpeed * (1 + effects.speedBonus)
    }
    
    if (effects.descentSpeed) {
      this.skillEffects.descentSpeed = effects.descentSpeed
    }
    
    if (effects.catLeapRange) {
      this.skillEffects.catLeapRange = effects.catLeapRange
    }
    
    if (effects.precisionBonus) {
      this.skillEffects.precisionBonus = effects.precisionBonus
    }
    
    if (effects.vaultSpeedBonus) {
      this.skillEffects.vaultSpeedBonus = effects.vaultSpeedBonus
    }
    
    if (effects.flowSpeedBonus) {
      this.skillEffects.flowSpeedBonus = effects.flowSpeedBonus
    }
    
    if (effects.airControlBonus) {
      this.skillEffects.airControlBonus = effects.airControlBonus
    }
    
    if (effects.comboScoreMultiplier) {
      this.skillEffects.comboScoreMultiplier = effects.comboScoreMultiplier
    }
    
    if (effects.momentumRetention) {
      this.skillEffects.momentumRetention = effects.momentumRetention
    }
    
    if (effects.airComboBonus) {
      this.skillEffects.airComboBonus = effects.airComboBonus
    }
    
    if (effects.fallDamageReduction !== undefined) {
      this.skillEffects.fallDamageReduction = effects.fallDamageReduction
    }
    
    if (effects.rollSpeedBonus) {
      this.skillEffects.rollSpeedBonus = effects.rollSpeedBonus
    }
    
    if (effects.wallRunJumpBonus) {
      this.wallRunJumpBoost = 1.3 + effects.wallRunJumpBonus
    }
  }

  createMesh() {
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x3498db,
      roughness: 0.5,
      metalness: 0.3
    })

    const headMat = new THREE.MeshStandardMaterial({
      color: 0xf5cba7,
      roughness: 0.8
    })

    this.group = new THREE.Group()

    const body = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.35, 0.8, 4, 8),
      bodyMat
    )
    body.position.y = 1
    body.castShadow = true
    this.group.add(body)

    const head = new THREE.Mesh(
      new THREE.SphereGeometry(0.25, 16, 16),
      headMat
    )
    head.position.y = 1.7
    head.castShadow = true
    this.group.add(head)

    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x000000 })
    const leftEye = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), eyeMat)
    leftEye.position.set(-0.1, 1.75, 0.2)
    this.group.add(leftEye)

    const rightEye = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), eyeMat)
    rightEye.position.set(0.1, 1.75, 0.2)
    this.group.add(rightEye)

    const armMat = new THREE.MeshStandardMaterial({ color: 0x2980b9, roughness: 0.5 })

    this.leftArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.6, 4, 8), armMat)
    this.leftArm.position.set(-0.5, 1, 0)
    this.leftArm.rotation.z = 0.2
    this.leftArm.castShadow = true
    this.group.add(this.leftArm)

    this.rightArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.6, 4, 8), armMat)
    this.rightArm.position.set(0.5, 1, 0)
    this.rightArm.rotation.z = -0.2
    this.rightArm.castShadow = true
    this.group.add(this.rightArm)

    const legMat = new THREE.MeshStandardMaterial({ color: 0x2c3e50, roughness: 0.6 })

    this.leftLeg = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 0.6, 4, 8), legMat)
    this.leftLeg.position.set(-0.2, 0.3, 0)
    this.leftLeg.castShadow = true
    this.group.add(this.leftLeg)

    this.rightLeg = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 0.6, 4, 8), legMat)
    this.rightLeg.position.set(0.2, 0.3, 0)
    this.rightLeg.castShadow = true
    this.group.add(this.rightLeg)

    this.group.position.copy(this.position)
    this.scene.add(this.group)

    this.runTime = 0
  }

  setupCamera() {
    this.camera.position.set(0, 5, 60)
    this.camera.lookAt(this.position)
  }

  update(deltaTime, keys, cityBuilder) {
    this._tempCollisionBoxes = cityBuilder.getCollisionBoxes()
    
    this.updateTimers(deltaTime)
    this.updateRoll(deltaTime)
    this.updateLandingRoll(deltaTime)
    this.updateKongVault(deltaTime)
    this.updateWallRun(deltaTime)
    this.updateSpeedDescend(deltaTime)
    this.updateCatGrab(deltaTime, keys)
    this.updateLanding(deltaTime)
    this.updateMomentum(deltaTime)

    if (!this.isWallRunning && !this.isKongVaulting && !this.isCatGrabbing && !this.isSpeedDescending) {
      this.applyMovement(deltaTime, keys)
    }

    this.applyGravity(deltaTime)
    this.handleJumpInput(keys, cityBuilder)
    this.handleActionInput(keys, cityBuilder)

    this.applyWallCollision(cityBuilder, deltaTime)

    if (!this.isKongVaulting && !this.isCatGrabbing && !this.isSpeedDescending) {
      this.position.y += this.velocity.y * deltaTime
    }

    this.applyGroundCheck(cityBuilder)

    this.checkClimb(cityBuilder)
    this.checkWallRun(cityBuilder, keys)
    this.checkKongVault(cityBuilder, keys)
    this.checkCatGrab(cityBuilder)
    this.checkSpeedDescend(cityBuilder, keys)
    this.checkCatLeap(cityBuilder, keys)

    this.updateTrail(deltaTime)
    this.updateVisuals(deltaTime)
    this.updateCamera(deltaTime)

    if (this.position.y < -50) {
      this.respawn()
      return { fell: true }
    }

    return { fell: false }
  }

  updateTimers(deltaTime) {
    if (this.wallRunCooldown > 0) this.wallRunCooldown -= deltaTime
    if (this.kongVaultCooldown > 0) this.kongVaultCooldown -= deltaTime
    if (this.precisionCooldown > 0) this.precisionCooldown -= deltaTime
    if (this.catLeapChainWindow > 0) this.catLeapChainWindow -= deltaTime
  }

  updateMomentum(deltaTime) {
    const horizontalSpeed = new THREE.Vector2(this.velocity.x, this.velocity.z).length()
    const targetMomentum = Math.min(horizontalSpeed / this.speed, this.maxMomentum)
    
    if (horizontalSpeed > this.speed * 0.5 && this.isGrounded) {
      this.currentMomentum = THREE.MathUtils.lerp(
        this.currentMomentum,
        targetMomentum,
        deltaTime * this.momentumGainRate * 3
      )
    } else {
      const decayRate = this.isGrounded ? this.momentumDecayRate : this.momentumDecayRate * 0.5
      this.currentMomentum = THREE.MathUtils.lerp(
        this.currentMomentum,
        targetMomentum,
        deltaTime * decayRate * 3
      )
    }
    
    const momentumRetention = this.skillEffects.momentumRetention || 0
    if (momentumRetention > 0 && !this.isGrounded) {
      this.currentMomentum = Math.max(this.currentMomentum, momentumRetention * this.maxMomentum)
    }
  }

  updateRoll(deltaTime) {
    if (!this.isRolling) return
    this.rollTimer -= deltaTime
    if (this.rollTimer <= 0) {
      this.isRolling = false
      this.height = 1.7
      this.group.scale.y = 1
    } else {
      this.height = 0.8
      this.group.scale.y = 0.5
    }
  }

  updateLandingRoll(deltaTime) {
    if (!this.isLandingRolling) return
    this.landingRollTimer -= deltaTime
    if (this.landingRollTimer <= 0) {
      this.isLandingRolling = false
      this.height = 1.7
      this.group.scale.y = 1
    } else {
      this.height = 0.8
      this.group.scale.y = 0.5
      const rollSpeed = this.speed * (1 + (this.skillEffects.rollSpeedBonus || 0)) * 1.3
      const forward = new THREE.Vector3(-Math.sin(this.group.rotation.y), 0, -Math.cos(this.group.rotation.y))
      this.velocity.x = forward.x * rollSpeed
      this.velocity.z = forward.z * rollSpeed
    }
  }

  updateKongVault(deltaTime) {
    if (!this.isKongVaulting) return
    this.kongVaultTimer -= deltaTime
    if (this.kongVaultTimer <= 0) {
      this.isKongVaulting = false
      this.height = 1.7
      this.group.scale.y = 1
    } else {
      this.height = 0.8
      this.group.scale.y = 0.5
    }
  }

  updateWallRun(deltaTime) {
    if (!this.isWallRunning) return
    this.wallRunTimer -= deltaTime

    if (this.wallRunTimer <= 0 || this.isGrounded) {
      this.endWallRun()
      return
    }

    const forward = new THREE.Vector3(-Math.sin(this.cameraAngle), 0, -Math.cos(this.cameraAngle))
    const wallDir = new THREE.Vector3().crossVectors(this.wallRunNormal, new THREE.Vector3(0, 1, 0)).normalize()

    if (forward.dot(wallDir) < 0) wallDir.negate()

    const timeRatio = this.wallRunTimer / this.wallRunMaxDuration
    const gravityEffect = (1 - timeRatio) * 3
    
    const wallRunSpeed = Math.max(
      (this.wallRunEntrySpeed || this.speed) * 1.2 * Math.pow(this.wallRunSpeedDecay, deltaTime * 60),
      this.wallRunMinSpeed
    )
    
    this.velocity.x = wallDir.x * wallRunSpeed
    this.velocity.z = wallDir.z * wallRunSpeed
    this.velocity.y = 2 - gravityEffect * this.wallRunGravityScale

    const pushForce = 2
    this.position.x += this.wallRunNormal.x * pushForce * deltaTime * 0.5
    this.position.z += this.wallRunNormal.z * pushForce * deltaTime * 0.5

    const boxes = this._tempCollisionBoxes || []
    let stillOnWall = false
    for (const box of boxes) {
      const sides = [
        { normal: new THREE.Vector3(1, 0, 0), minAx: box.minX, maxAx: box.maxX, minAz: box.minZ, maxAz: box.maxZ },
        { normal: new THREE.Vector3(-1, 0, 0), minAx: box.minX, maxAx: box.maxX, minAz: box.minZ, maxAz: box.maxZ },
        { normal: new THREE.Vector3(0, 0, 1), minAx: box.minX, maxAx: box.maxX, minAz: box.minZ, maxAz: box.maxZ },
        { normal: new THREE.Vector3(0, 0, -1), minAx: box.minX, maxAx: box.maxX, minAz: box.minZ, maxAz: box.maxZ }
      ]
      for (const side of sides) {
        const dist = this.getDistToWallSide(side)
        if (dist < 2 && dist > 0) {
          stillOnWall = true
          break
        }
      }
      if (stillOnWall) break
    }
    
    if (!stillOnWall) {
      this.endWallRun()
    }
  }

  endWallRun() {
    this.isWallRunning = false
    this.wallRunCooldown = 0.3
    this.velocity.y = 3
  }

  updateSpeedDescend(deltaTime) {
    if (!this.isSpeedDescending) return
    const descentSpeed = this.skillEffects.descentSpeed || 12
    this.velocity.y = -descentSpeed
    this.velocity.x *= 0.95
    this.velocity.z *= 0.95
  }

  updateCatGrab(deltaTime, keys) {
    if (!this.isCatGrabbing) return
    this.velocity.set(0, 0, 0)
    this.catGrabStamina -= this.catGrabDrainRate * deltaTime

    if (this.catGrabStamina <= 0) {
      this.isCatGrabbing = false
      this.velocity.y = -3
      return
    }

    if (keys.Space || keys.KeyW || keys.ArrowUp) {
      this.isCatGrabbing = false
      this.velocity.y = this.jumpForce * 0.8
      this.catLeapChainWindow = this.catLeapChainDuration
      this.addFlowAction('catgrab_climb')
    }
    if (keys.KeyS || keys.ArrowDown) {
      this.isCatGrabbing = false
      this.velocity.y = -2
    }
  }

  updateLanding(deltaTime) {
    if (!this.isLanding) return
    this.landingTimer -= deltaTime
    if (this.landingTimer <= 0) {
      this.isLanding = false
    }
  }

  applyMovement(deltaTime, keys) {
    const moveDir = new THREE.Vector3()
    const forward = new THREE.Vector3(-Math.sin(this.cameraAngle), 0, -Math.cos(this.cameraAngle))
    const right = new THREE.Vector3(Math.cos(this.cameraAngle), 0, -Math.sin(this.cameraAngle))

    if (keys.KeyW || keys.ArrowUp) moveDir.add(forward)
    if (keys.KeyS || keys.ArrowDown) moveDir.sub(forward)
    if (keys.KeyD || keys.ArrowRight) moveDir.add(right)
    if (keys.KeyA || keys.ArrowLeft) moveDir.sub(right)

    const flowBonus = this.skillEffects.flowSpeedBonus || 0
    const comboMultiplier = 1 + (this.comboActions.size > 2 ? flowBonus * 0.5 : 0)
    const momentumBonus = 1 + this.currentMomentum * 0.2

    if (moveDir.length() > 0) {
      moveDir.normalize()
      const targetSpeed = this.speed * comboMultiplier * momentumBonus * (this.isRolling ? 1.5 : 1) * (this.isLandingRolling ? 1.3 : 1)
      const airControl = this.isGrounded ? 1 : (0.4 + (this.skillEffects.airControlBonus || 0))

      this.velocity.x += (moveDir.x * targetSpeed - this.velocity.x) * airControl * deltaTime * 8
      this.velocity.z += (moveDir.z * targetSpeed - this.velocity.z) * airControl * deltaTime * 8

      const targetRotation = Math.atan2(moveDir.x, moveDir.z)
      this.group.rotation.y = this.lerpAngle(this.group.rotation.y, targetRotation, deltaTime * 10)

      if (this.isGrounded && !this.isRolling && !this.isLandingRolling) {
        this.runTime += deltaTime * 8 * (1 + this.currentMomentum * 0.5)
        const legSwing = Math.sin(this.runTime) * 0.5
        const armSwing = Math.sin(this.runTime + Math.PI) * 0.6
        this.leftLeg.rotation.x = legSwing
        this.rightLeg.rotation.x = -legSwing
        this.leftArm.rotation.x = armSwing
        this.rightArm.rotation.x = -armSwing
      }
    } else {
      const dampingFactor = this.isGrounded ? this.inertia : this.airInertia
      const damping = Math.pow(dampingFactor, deltaTime * 60)
      this.velocity.x *= damping
      this.velocity.z *= damping

      const rotationDamping = Math.pow(0.9, deltaTime * 60)
      this.leftLeg.rotation.x *= rotationDamping
      this.rightLeg.rotation.x *= rotationDamping
      this.leftArm.rotation.x *= rotationDamping
      this.rightArm.rotation.x *= rotationDamping
    }
  }

  applyGravity(deltaTime) {
    if (this.isClimbing) {
      this.velocity.y = 5
      return
    }
    if (this.isWallRunning) return
    if (this.isCatGrabbing) return
    if (this.isSpeedDescending) return

    const fallMultiplier = this.velocity.y < 0 ? 1.3 : 1.0
    this.velocity.y += this.gravity * deltaTime * fallMultiplier
  }

  handleJumpInput(keys, cityBuilder) {
    if (!(keys.Space || keys.KeyK)) return

    if (this.isGrounded && !this.isJumping && !this.isRolling) {
      this.jump()
      return
    }

    if (this.isWallRunning) {
      this.wallRunJump()
      return
    }

    if (this.isCatGrabbing) {
      this.isCatGrabbing = false
      this.velocity.y = this.jumpForce * 0.8
      this.catLeapChainWindow = this.catLeapChainDuration
      this.addFlowAction('catgrab_jump')
      return
    }

    if (!this.isGrounded && !this.hasDoubleJumped && this.canDoubleJump) {
      this.doubleJump()
    }
  }

  handleActionInput(keys, cityBuilder) {
    if ((keys.ShiftLeft || keys.KeyL) && this.isGrounded && !this.isRolling && !this.isLandingRolling) {
      this.roll()
    }

    if (keys.KeyE && this.isGrounded && !this.isPrecisionJumping && this.precisionCooldown <= 0) {
      this.precisionJump()
    }
  }

  jump() {
    this.isJumping = true
    this.isGrounded = false
    this.velocity.y = this.jumpForce
    this.hasDoubleJumped = false
    this.addFlowAction('jump')
  }

  doubleJump() {
    this.hasDoubleJumped = true
    this.velocity.y = this.jumpForce * 0.75
    this.addFlowAction('doublejump')
  }

  wallRunJump() {
    this.isWallRunning = false
    this.wallRunCooldown = 0.3
    const boost = this.wallRunJumpBoost * (1 + this.currentMomentum * 0.3)
    this.velocity.y = this.jumpForce * 0.9 * boost
    this.velocity.x += this.wallRunNormal.x * 8
    this.velocity.z += this.wallRunNormal.z * 8
    this.addFlowAction('wallrunjump')
  }

  roll() {
    this.isRolling = true
    this.rollTimer = this.rollDuration
    this.addFlowAction('roll')
  }

  precisionJump() {
    this.isPrecisionJumping = true
    this.precisionCooldown = 0.8
    const precisionBonus = this.skillEffects.precisionBonus || 0
    const jumpDist = 1 + precisionBonus + this.currentMomentum * 0.3
    const forward = new THREE.Vector3(-Math.sin(this.group.rotation.y), 0, -Math.cos(this.group.rotation.y))
    this.velocity.x = forward.x * this.speed * jumpDist
    this.velocity.z = forward.z * this.speed * jumpDist
    this.velocity.y = this.jumpForce * 1.1
    this.isGrounded = false
    this.addFlowAction('precision')
    setTimeout(() => { this.isPrecisionJumping = false }, 600)
  }

  landingRoll() {
    this.isLandingRolling = true
    this.landingRollTimer = this.landingRollDuration
    this.addFlowAction('landingroll')
  }

  startKongVault() {
    this.isKongVaulting = true
    this.kongVaultTimer = this.kongVaultDuration
    this.kongVaultCooldown = 0.5
    this.velocity.y = 6
    const forward = new THREE.Vector3(-Math.sin(this.group.rotation.y), 0, -Math.cos(this.group.rotation.y))
    const vaultSpeed = this.speed * (1.5 + (this.skillEffects.vaultSpeedBonus || 0)) * (1 + this.currentMomentum * 0.2)
    this.velocity.x = forward.x * vaultSpeed
    this.velocity.z = forward.z * vaultSpeed
    this.addFlowAction('kongvault')
  }

  startCatGrab(ledge) {
    this.isCatGrabbing = true
    this.catGrabLedge = ledge
    this.catGrabStamina = this.catGrabMaxStamina
    this.velocity.set(0, 0, 0)
    if (ledge) {
      this.position.y = ledge.maxY + 0.2
      this.position.x = ledge.minX > this.position.x ? ledge.minX - 0.3 : ledge.maxX + 0.3
    }
  }

  startSpeedDescend() {
    this.isSpeedDescending = true
    this.addFlowAction('speeddescend')
  }

  startCatLeap(target) {
    this.isCatLeaping = true
    this.catLeapTarget = target
    const dir = target.clone().sub(this.position).normalize()
    const range = 1 + (this.skillEffects.catLeapRange || 0) + this.currentMomentum * 0.3
    
    const chainBonus = this.catLeapChainWindow > 0 ? this.catLeapChainBonus : 1.0
    
    this.velocity.x = dir.x * this.speed * range * chainBonus
    this.velocity.z = dir.z * this.speed * range * chainBonus
    this.velocity.y = this.jumpForce * 0.6 * chainBonus
    this.isGrounded = false
    
    this.catLeapChainWindow = this.catLeapChainDuration
    
    this.addFlowAction('catleap')
    
    if (chainBonus > 1.0) {
      this.addFlowAction('chain_catleap')
    }
    
    setTimeout(() => { this.isCatLeaping = false }, 800)
  }

  applyWallCollision(cityBuilder, deltaTime) {
    if (this.isKongVaulting) return
    const horizontalVel = new THREE.Vector3(this.velocity.x * deltaTime, 0, this.velocity.z * deltaTime)
    const collision = cityBuilder.checkWallCollision(this.position, horizontalVel, this.radius)
    this.position.x = collision.position.x
    this.position.z = collision.position.z
    if (deltaTime > 0) {
      this.velocity.x = collision.velocity.x / deltaTime
      this.velocity.z = collision.velocity.z / deltaTime
    }
  }

  applyGroundCheck(cityBuilder) {
    const groundCheck = cityBuilder.checkPlatformCollision(this.position, this.radius, this.height)
    this.groundY = groundCheck.groundY

    if (this.position.y <= this.groundY + this.height * 0.1) {
      const fallSpeed = this.velocity.y
      this.landingImpactVelocity = Math.abs(fallSpeed)
      this.position.y = this.groundY
      this.velocity.y = 0

      if (!this.isGrounded) {
        const horizontalSpeed = new THREE.Vector2(this.velocity.x, this.velocity.z).length()
        
        if (fallSpeed < -this.hardLandingThreshold) {
          this.isLanding = true
          this.landingTimer = this.landingDuration * 1.5
          
          const momentumLoss = 0.5
          this.velocity.x *= momentumLoss
          this.velocity.z *= momentumLoss
          this.currentMomentum *= 0.3
        } else if (fallSpeed < -this.landingVelocityThreshold) {
          this.isLanding = true
          this.landingTimer = this.landingDuration
        }
        
        const shouldAutoRoll = fallSpeed < -this.landingRollMinVelocity && 
                              horizontalSpeed > this.speed * 0.5 &&
                              !this.isLandingRolling &&
                              !this.isRolling
        
        if (shouldAutoRoll) {
          const hasLandingRollSkill = this.skillEffects.fallDamageReduction !== undefined
          if (hasLandingRollSkill) {
            this.landingRoll()
            
            const rollBonus = 1 + (this.skillEffects.rollSpeedBonus || 0)
            this.velocity.x *= rollBonus
            this.velocity.z *= rollBonus
            this.currentMomentum = Math.min(this.currentMomentum * 1.2, this.maxMomentum)
          }
        }
        
        if (this.isLanding && !this.isLandingRolling && fallSpeed < -this.landingVelocityThreshold) {
          this.currentMomentum *= 0.7
        }
        
        this.isSpeedDescending = false
      }

      this.isGrounded = true
      this.isJumping = false
      this.hasDoubleJumped = false
      this.isPrecisionJumping = false
    } else {
      this.isGrounded = false
    }
  }

  checkClimb(cityBuilder) {
    if (this.isGrounded || this.velocity.y >= 0 || this.isWallRunning || this.isCatGrabbing) return
    const boxes = cityBuilder.getCollisionBoxes()
    for (const box of boxes) {
      const horizontalDist = Math.sqrt(
        Math.pow(this.position.x - (box.minX + box.maxX) / 2, 2) +
        Math.pow(this.position.z - (box.minZ + box.maxZ) / 2, 2)
      )
      const nearWall = horizontalDist < box.width / 2 + this.radius + 1
      const belowTop = this.position.y < box.maxY - 0.5
      const aboveBottom = this.position.y > box.minY + 1
      if (nearWall && belowTop && aboveBottom && this.velocity.y < -2) {
        this.isClimbing = true
        this.velocity.y = 0
        this.addFlowAction('climb')
        break
      }
    }
  }

  checkWallRun(cityBuilder, keys) {
    if (this.isGrounded || this.isWallRunning || this.isCatGrabbing) return
    if (this.wallRunCooldown > 0) return
    if (!keys.KeyQ) return

    const boxes = cityBuilder.getCollisionBoxes()
    const forward = new THREE.Vector3(-Math.sin(this.cameraAngle), 0, -Math.cos(this.cameraAngle))

    for (const box of boxes) {
      if (this.position.y < box.minY || this.position.y > box.maxY) continue

      const sides = [
        { normal: new THREE.Vector3(1, 0, 0), minAx: box.minX, maxAx: box.maxX, minAz: box.minZ, maxAz: box.maxZ },
        { normal: new THREE.Vector3(-1, 0, 0), minAx: box.minX, maxAx: box.maxX, minAz: box.minZ, maxAz: box.maxZ },
        { normal: new THREE.Vector3(0, 0, 1), minAx: box.minX, maxAx: box.maxX, minAz: box.minZ, maxAz: box.maxZ },
        { normal: new THREE.Vector3(0, 0, -1), minAx: box.minX, maxAx: box.maxX, minAz: box.minZ, maxAz: box.maxZ }
      ]

      for (const side of sides) {
        const dist = this.getDistToWallSide(side)
        if (dist < 1.2 && dist > 0) {
          this.isWallRunning = true
          this.wallRunNormal = side.normal.clone()
          this.wallRunTimer = this.wallRunMaxDuration
          this.wallRunEntrySpeed = new THREE.Vector2(this.velocity.x, this.velocity.z).length()
          this.velocity.y = 4
          this.addFlowAction('wallrun')
          return
        }
      }
    }
  }

  getDistToWallSide(side) {
    const px = this.position.x
    const pz = this.position.z

    if (Math.abs(side.normal.x) > 0) {
      if (pz < side.minAz || pz > side.maxAz) return Infinity
      return Math.abs(px - (side.normal.x > 0 ? side.minAx : side.maxAx))
    }
    if (Math.abs(side.normal.z) > 0) {
      if (px < side.minAx || px > side.maxAx) return Infinity
      return Math.abs(pz - (side.normal.z > 0 ? side.minAz : side.maxAz))
    }
    return Infinity
  }

  checkKongVault(cityBuilder, keys) {
    if (!keys.KeyV || this.isKongVaulting || !this.isGrounded || this.kongVaultCooldown > 0) return
    const boxes = cityBuilder.getCollisionBoxes()
    const forward = new THREE.Vector3(-Math.sin(this.group.rotation.y), 0, -Math.cos(this.group.rotation.y))
    const checkPos = this.position.clone().add(forward.clone().multiplyScalar(2))

    for (const box of boxes) {
      if (checkPos.x > box.minX && checkPos.x < box.maxX &&
          checkPos.z > box.minZ && checkPos.z < box.maxZ &&
          this.position.y >= box.minY - 0.5 && this.position.y <= box.minY + 2.5 &&
          box.height < 3) {
        this.startKongVault()
        return
      }
    }
  }

  checkCatGrab(cityBuilder) {
    if (this.isCatGrabbing || this.isGrounded || this.isWallRunning) return
    if (this.velocity.y > 0) return

    const boxes = cityBuilder.getCollisionBoxes()
    for (const box of boxes) {
      const edgeDist = Math.abs(this.position.y - box.maxY)
      if (edgeDist > 1.5) continue

      const nearSideX = (Math.abs(this.position.x - box.minX) < 1.5 || Math.abs(this.position.x - box.maxX) < 1.5)
      const nearSideZ = (Math.abs(this.position.z - box.minZ) < 1.5 || Math.abs(this.position.z - box.maxZ) < 1.5)
      const inX = this.position.x > box.minX - 1 && this.position.x < box.maxX + 1
      const inZ = this.position.z > box.minZ - 1 && this.position.z < box.maxZ + 1

      if ((nearSideX && inZ) || (nearSideZ && inX)) {
        this.startCatGrab(box)
        return
      }
    }
  }

  checkSpeedDescend(cityBuilder, keys) {
    if (!keys.KeyC || this.isGrounded || this.isSpeedDescending) return
    const boxes = cityBuilder.getCollisionBoxes()
    for (const box of boxes) {
      const dx = Math.abs(this.position.x - (box.minX + box.maxX) / 2)
      const dz = Math.abs(this.position.z - (box.minZ + box.maxZ) / 2)
      const nearWall = dx < box.width / 2 + this.radius + 0.5 && dz < box.depth / 2 + 0.5
      const besideWall = this.position.y > box.minY + 2 && this.position.y < box.maxY
      if (nearWall && besideWall) {
        this.startSpeedDescend()
        return
      }
    }
  }

  checkCatLeap(cityBuilder, keys) {
    if (!keys.KeyF || this.isCatLeaping || this.isGrounded) return
    if (this.catLeapChainWindow <= 0 && !this.isCatGrabbing) return

    const boxes = cityBuilder.getCollisionBoxes()
    const forward = new THREE.Vector3(-Math.sin(this.cameraAngle), 0, -Math.cos(this.cameraAngle))
    const checkPos = this.position.clone().add(forward.clone().multiplyScalar(4))

    for (const box of boxes) {
      if (checkPos.x > box.minX - 1 && checkPos.x < box.maxX + 1 &&
          checkPos.z > box.minZ - 1 && checkPos.z < box.maxZ + 1) {
        const target = new THREE.Vector3(
          (box.minX + box.maxX) / 2,
          box.maxY + 1,
          (box.minZ + box.maxZ) / 2
        )
        this.startCatLeap(target)
        return
      }
    }
  }

  updateTrail(deltaTime) {
    this.trailTimer -= deltaTime
    if (this.trailTimer <= 0 && (this.isWallRunning || this.isKongVaulting || this.isLandingRolling || this.currentMomentum > 0.8)) {
      this.trailTimer = this.trailInterval
      const geo = new THREE.SphereGeometry(0.1, 4, 4)
      const mat = new THREE.MeshBasicMaterial({
        color: this.isWallRunning ? 0x3498db : this.isKongVaulting ? 0x9b59b6 : 0xffd700,
        transparent: true,
        opacity: 0.6
      })
      const particle = new THREE.Mesh(geo, mat)
      particle.position.copy(this.position)
      particle.position.y += 0.5
      particle.userData.life = 0.5
      this.scene.add(particle)
      this.trailParticles.push(particle)

      if (this.trailParticles.length > this.trailMaxCount) {
        const old = this.trailParticles.shift()
        this.scene.remove(old)
        old.geometry.dispose()
        old.material.dispose()
      }
    }

    for (let i = this.trailParticles.length - 1; i >= 0; i--) {
      const p = this.trailParticles[i]
      p.userData.life -= deltaTime
      p.material.opacity = Math.max(0, p.userData.life)
      p.scale.setScalar(p.userData.life)
      if (p.userData.life <= 0) {
        this.scene.remove(p)
        p.geometry.dispose()
        p.material.dispose()
        this.trailParticles.splice(i, 1)
      }
    }
  }

  updateVisuals(deltaTime) {
    this.group.position.copy(this.position)
    if (!this.isRolling && !this.isLandingRolling && !this.isKongVaulting) {
      this.group.position.y += this.height * 0.5
    }

    if (this.isWallRunning) {
      this.group.rotation.z = this.wallRunSide * 0.3
      this.leftLeg.rotation.x = 0.5
      this.rightLeg.rotation.x = -0.5
    } else {
      this.group.rotation.z = 0
    }

    if (this.isCatGrabbing) {
      this.leftArm.rotation.x = -1.5
      this.rightArm.rotation.x = -1.5
      this.group.scale.y = 0.85
    } else if (!this.isRolling && !this.isLandingRolling && !this.isKongVaulting) {
      this.group.scale.y = 1
    }

    if (this.isLanding && !this.isLandingRolling) {
      const t = this.landingTimer / this.landingDuration
      this.group.scale.y = 0.85 + 0.15 * (1 - t)
    }

    if (this.isKongVaulting) {
      this.group.rotation.x = -0.5
      this.leftArm.rotation.x = -2.0
      this.rightArm.rotation.x = -2.0
    } else if (!this.isRolling && !this.isLandingRolling) {
      this.group.rotation.x = 0
    }
  }

  addFlowAction(action) {
    const now = Date.now()
    this.comboActions.add(action)

    const actionScores = {
      jump: 50,
      roll: 30,
      climb: 80,
      collect: 100,
      checkpoint: 200,
      doublejump: 75,
      wallrun: 120,
      wallrunjump: 150,
      landingroll: 100,
      kongvault: 150,
      precision: 200,
      catleap: 180,
      chain_catleap: 250,
      catgrab_jump: 130,
      catgrab_climb: 100,
      speeddescend: 90
    }

    const timeSinceLast = now - this.lastActionTime
    const baseScore = actionScores[action] || 10

    if (timeSinceLast < this.comboActionWindow) {
      this.consecutiveActions++
      const comboMult = this.skillEffects.comboScoreMultiplier || 1
      const momentumBonus = 1 + this.currentMomentum * 0.5
      const comboBonus = 1 + Math.min(this.consecutiveActions * 0.1, 2.0)
      
      const airComboBonus = !this.isGrounded && this.skillEffects.airComboBonus 
        ? (1 + this.skillEffects.airComboBonus) 
        : 1
      
      this.flowScore += Math.floor(baseScore * comboMult * momentumBonus * comboBonus * airComboBonus)
    } else {
      this.consecutiveActions = 1
      this.comboActions.clear()
      this.comboActions.add(action)
      this.flowScore += baseScore
    }
    this.lastActionTime = now

    setTimeout(() => { this.comboActions.delete(action) }, this.comboActionWindow)
  }

  getFlowScore() {
    const score = this.flowScore
    this.flowScore = 0
    return score
  }

  updateCamera(deltaTime) {
    const targetX = this.position.x + Math.sin(this.cameraAngle) * this.cameraDistance
    const targetY = this.position.y + this.cameraHeight + this.cameraPitch * 5
    const targetZ = this.position.z + Math.cos(this.cameraAngle) * this.cameraDistance

    const lerpSpeed = this.isWallRunning ? 6 : (this.isKongVaulting ? 8 : 5)
    this.camera.position.lerp(new THREE.Vector3(targetX, targetY, targetZ), deltaTime * lerpSpeed)

    const lookTarget = new THREE.Vector3(this.position.x, this.position.y + this.height * 0.7, this.position.z)
    this.camera.lookAt(lookTarget)
  }

  rotateCamera(deltaX, deltaY) {
    this.cameraAngle += deltaX * 0.003
    this.cameraPitch = Math.max(-0.8, Math.min(0.8, this.cameraPitch + deltaY * 0.003))
  }

  lerpAngle(a, b, t) {
    const diff = b - a
    const normalized = ((diff + Math.PI) % (Math.PI * 2)) - Math.PI
    return a + normalized * t
  }

  respawn() {
    this.position.set(0, 5, 50)
    this.velocity.set(0, 0, 0)
    this.resetActionStates()
  }

  resetActionStates() {
    this.isWallRunning = false
    this.isCatLeaping = false
    this.isKongVaulting = false
    this.isPrecisionJumping = false
    this.isSpeedDescending = false
    this.isLandingRolling = false
    this.isCatGrabbing = false
    this.isRolling = false
    this.isClimbing = false
    this.isJumping = false
    this.isLanding = false
    this.hasDoubleJumped = false
    this.height = 1.7
    this.group.scale.y = 1
    this.group.rotation.x = 0
    this.group.rotation.z = 0
    this.wallRunCooldown = 0
    this.kongVaultCooldown = 0
    this.precisionCooldown = 0
    this.catLeapChainWindow = 0
    this.currentMomentum = 0
    this.catGrabStamina = this.catGrabMaxStamina
  }

  getPosition() {
    return this.position.clone()
  }

  getSpeed() {
    return new THREE.Vector2(this.velocity.x, this.velocity.z).length()
  }

  getState() {
    return {
      position: this.position.clone(),
      velocity: this.velocity.clone(),
      isGrounded: this.isGrounded,
      isJumping: this.isJumping,
      isRolling: this.isRolling,
      isClimbing: this.isClimbing,
      isWallRunning: this.isWallRunning,
      isCatGrabbing: this.isCatGrabbing,
      isKongVaulting: this.isKongVaulting,
      isPrecisionJumping: this.isPrecisionJumping,
      isSpeedDescending: this.isSpeedDescending,
      isLandingRolling: this.isLandingRolling,
      isLanding: this.isLanding,
      speed: this.getSpeed(),
      flowScore: this.flowScore,
      consecutiveActions: this.consecutiveActions,
      comboActions: [...this.comboActions],
      momentum: this.currentMomentum,
      catGrabStamina: this.catGrabStamina / this.catGrabMaxStamina
    }
  }
}
