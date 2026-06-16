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
    
    this.moveDirection = new THREE.Vector3()
    this.cameraAngle = 0
    this.cameraPitch = 0.3
    this.cameraDistance = 10
    this.cameraHeight = 5
    
    this.flowScore = 0
    this.consecutiveActions = 0
    this.lastActionTime = 0
    
    this.createMesh()
    this.setupCamera()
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
    const leftEye = new THREE.Mesh(
      new THREE.SphereGeometry(0.05, 8, 8),
      eyeMat
    )
    leftEye.position.set(-0.1, 1.75, 0.2)
    this.group.add(leftEye)
    
    const rightEye = new THREE.Mesh(
      new THREE.SphereGeometry(0.05, 8, 8),
      eyeMat
    )
    rightEye.position.set(0.1, 1.75, 0.2)
    this.group.add(rightEye)

    const armMat = new THREE.MeshStandardMaterial({
      color: 0x2980b9,
      roughness: 0.5
    })
    
    this.leftArm = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.1, 0.6, 4, 8),
      armMat
    )
    this.leftArm.position.set(-0.5, 1, 0)
    this.leftArm.rotation.z = 0.2
    this.leftArm.castShadow = true
    this.group.add(this.leftArm)
    
    this.rightArm = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.1, 0.6, 4, 8),
      armMat
    )
    this.rightArm.position.set(0.5, 1, 0)
    this.rightArm.rotation.z = -0.2
    this.rightArm.castShadow = true
    this.group.add(this.rightArm)

    const legMat = new THREE.MeshStandardMaterial({
      color: 0x2c3e50,
      roughness: 0.6
    })
    
    this.leftLeg = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.12, 0.6, 4, 8),
      legMat
    )
    this.leftLeg.position.set(-0.2, 0.3, 0)
    this.leftLeg.castShadow = true
    this.group.add(this.leftLeg)
    
    this.rightLeg = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.12, 0.6, 4, 8),
      legMat
    )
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
    if (this.isRolling) {
      this.rollTimer -= deltaTime
      if (this.rollTimer <= 0) {
        this.isRolling = false
        this.height = 1.7
        this.group.scale.y = 1
        this.group.position.y = this.position.y
      } else {
        this.height = 0.8
        this.group.scale.y = 0.5
        this.group.position.y = this.position.y - 0.4
      }
    }

    const moveDir = new THREE.Vector3()
    const forward = new THREE.Vector3(
      -Math.sin(this.cameraAngle),
      0,
      -Math.cos(this.cameraAngle)
    )
    const right = new THREE.Vector3(
      Math.cos(this.cameraAngle),
      0,
      -Math.sin(this.cameraAngle)
    )

    if (keys.KeyW || keys.ArrowUp) moveDir.add(forward)
    if (keys.KeyS || keys.ArrowDown) moveDir.sub(forward)
    if (keys.KeyD || keys.ArrowRight) moveDir.add(right)
    if (keys.KeyA || keys.ArrowLeft) moveDir.sub(right)

    if (moveDir.length() > 0) {
      moveDir.normalize()
      const targetSpeed = this.isRolling ? this.speed * 1.5 : this.speed
      this.velocity.x = moveDir.x * targetSpeed
      this.velocity.z = moveDir.z * targetSpeed
      
      const targetRotation = Math.atan2(moveDir.x, moveDir.z)
      this.group.rotation.y = this.lerpAngle(
        this.group.rotation.y,
        targetRotation,
        deltaTime * 10
      )

      if (this.isGrounded) {
        this.runTime += deltaTime * 8
        const legSwing = Math.sin(this.runTime) * 0.5
        const armSwing = Math.sin(this.runTime + Math.PI) * 0.6
        
        this.leftLeg.rotation.x = legSwing
        this.rightLeg.rotation.x = -legSwing
        this.leftArm.rotation.x = armSwing
        this.rightArm.rotation.x = -armSwing
      }
    } else {
      const damping = Math.pow(0.85, deltaTime * 60)
      this.velocity.x *= damping
      this.velocity.z *= damping
      
      const rotationDamping = Math.pow(0.9, deltaTime * 60)
      this.leftLeg.rotation.x *= rotationDamping
      this.rightLeg.rotation.x *= rotationDamping
      this.leftArm.rotation.x *= rotationDamping
      this.rightArm.rotation.x *= rotationDamping
    }

    if (this.isClimbing) {
      this.velocity.y = 5
      if (!keys.Space) {
        this.isClimbing = false
      }
    } else {
      this.velocity.y += this.gravity * deltaTime
    }

    if ((keys.Space || keys.KeyK) && this.isGrounded && !this.isJumping) {
      this.jump()
    }

    if ((keys.ShiftLeft || keys.KeyL) && this.isGrounded && !this.isRolling) {
      this.roll()
    }

    const horizontalVel = new THREE.Vector3(
      this.velocity.x * deltaTime,
      0,
      this.velocity.z * deltaTime
    )
    const collision = cityBuilder.checkWallCollision(
      this.position,
      horizontalVel,
      this.radius
    )
    
    this.position.x = collision.position.x
    this.position.z = collision.position.z
    this.velocity.x = collision.velocity.x / deltaTime
    this.velocity.z = collision.velocity.z / deltaTime

    this.position.y += this.velocity.y * deltaTime

    const groundCheck = cityBuilder.checkPlatformCollision(
      this.position,
      this.radius,
      this.height
    )

    this.groundY = groundCheck.groundY

    if (this.position.y <= this.groundY + this.height * 0.1) {
      this.position.y = this.groundY
      this.velocity.y = 0
      this.isGrounded = true
      this.isJumping = false
    } else {
      this.isGrounded = false
    }

    this.checkClimb(cityBuilder)

    this.group.position.copy(this.position)
    if (!this.isRolling) {
      this.group.position.y += this.height * 0.5
    }

    this.updateCamera(deltaTime)

    if (this.position.y < -50) {
      this.respawn()
      return { fell: true }
    }

    return { fell: false }
  }

  jump() {
    this.isJumping = true
    this.isGrounded = false
    this.velocity.y = this.jumpForce
    this.addFlowAction('jump')
  }

  roll() {
    this.isRolling = true
    this.rollTimer = this.rollDuration
    this.addFlowAction('roll')
  }

  checkClimb(cityBuilder) {
    if (!this.isGrounded && this.velocity.y < 0) {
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
  }

  addFlowAction(action) {
    const now = Date.now()
    if (now - this.lastActionTime < 1500) {
      this.consecutiveActions++
      this.flowScore += 10 * this.consecutiveActions
    } else {
      this.consecutiveActions = 1
      this.flowScore += 10
    }
    this.lastActionTime = now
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

    this.camera.position.lerp(
      new THREE.Vector3(targetX, targetY, targetZ),
      deltaTime * 5
    )

    const lookTarget = new THREE.Vector3(
      this.position.x,
      this.position.y + this.height * 0.7,
      this.position.z
    )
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
      speed: this.getSpeed(),
      flowScore: this.flowScore,
      consecutiveActions: this.consecutiveActions
    }
  }
}
