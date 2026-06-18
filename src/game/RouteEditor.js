import * as THREE from 'three'

const STORAGE_KEY = 'parkour_city_routes'

const WAYPOINT_COLORS = {
  waypoint: 0x00ff88,
  checkpoint: 0xff6b6b,
  start: 0x4488ff,
  finish: 0xffd700,
  action: 0xaa44ff
}

export class RouteEditor {
  constructor(scene, cityBuilder) {
    this.scene = scene
    this.cityBuilder = cityBuilder
    this.waypoints = []
    this.checkpoints = []
    this.isEditing = false
    this.selectedWaypoint = null
    this.routeMeshes = []
    this.previewMesh = null
    this.ghostPreview = null

    this.routes = {}
    this.currentRouteName = null
    this.playbackGhostMesh = null
    this.isPlaying = false
    this.playbackProgress = 0
    this.playbackSpeed = 1.0
    this._dashOffset = 0
    this._dashLine = null
    this._arrowMeshes = []
    this._labelSprites = []
    this._heightIndicators = []
    this._animFrameId = null
  }

  createRoute(name) {
    if (this.routes[name]) return null
    this.routes[name] = {
      name,
      waypoints: [],
      checkpoints: []
    }
    if (!this.currentRouteName) {
      this.currentRouteName = name
    }
    return this.routes[name]
  }

  switchRoute(name) {
    if (!this.routes[name]) return false
    this._saveCurrentRouteState()
    this.currentRouteName = name
    this._loadRouteState(name)
    this.updateRouteVisuals()
    return true
  }

  deleteRoute(name) {
    if (!this.routes[name]) return false
    if (Object.keys(this.routes).length <= 1) return false
    delete this.routes[name]
    if (this.currentRouteName === name) {
      const remaining = Object.keys(this.routes)
      this.currentRouteName = remaining[0] || null
      if (this.currentRouteName) {
        this._loadRouteState(this.currentRouteName)
      } else {
        this.waypoints = []
        this.checkpoints = []
      }
      this.updateRouteVisuals()
    }
    return true
  }

  getRouteNames() {
    return Object.keys(this.routes)
  }

  duplicateRoute(sourceName, destName) {
    if (!this.routes[sourceName] || this.routes[destName]) return false
    const src = this.routes[sourceName]
    this.routes[destName] = {
      name: destName,
      waypoints: src.waypoints.map(wp => ({
        id: Date.now() + Math.random(),
        position: wp.position.clone(),
        type: wp.type,
        index: wp.index,
        action: wp.action || null
      })),
      checkpoints: []
    }
    const dest = this.routes[destName]
    dest.waypoints.forEach(wp => {
      if (wp.type === 'checkpoint') {
        dest.checkpoints.push(wp)
      }
    })
    return true
  }

  _saveCurrentRouteState() {
    if (!this.currentRouteName || !this.routes[this.currentRouteName]) return
    const route = this.routes[this.currentRouteName]
    route.waypoints = this.waypoints.map(wp => ({
      id: wp.id,
      position: wp.position.clone(),
      type: wp.type,
      index: wp.index,
      action: wp.action || null
    }))
    route.checkpoints = []
    route.waypoints.forEach(wp => {
      if (wp.type === 'checkpoint') {
        route.checkpoints.push(wp)
      }
    })
  }

  _loadRouteState(name) {
    const route = this.routes[name]
    if (!route) return
    this.waypoints = route.waypoints.map(wp => ({
      id: wp.id,
      position: wp.position.clone(),
      type: wp.type,
      index: wp.index,
      action: wp.action || null
    }))
    this.checkpoints = []
    this.waypoints.forEach(wp => {
      if (wp.type === 'checkpoint') {
        this.checkpoints.push(wp)
      }
    })
  }

  enable() {
    this.isEditing = true
    this.createPreviewMesh()
    if (Object.keys(this.routes).length === 0) {
      this.createRoute('default')
      this.currentRouteName = 'default'
    } else if (this.currentRouteName) {
      this._loadRouteState(this.currentRouteName)
    }
    this.updateRouteVisuals()
  }

  disable() {
    this.isEditing = false
    this.stopPlayback()
    this.clearRouteVisuals()
    if (this.previewMesh) {
      this.scene.remove(this.previewMesh)
      this.previewMesh = null
    }
    if (this.ghostPreview) {
      this.scene.remove(this.ghostPreview)
      this.ghostPreview = null
    }
  }

  createPreviewMesh() {
    const geo = new THREE.SphereGeometry(0.5, 16, 16)
    const mat = new THREE.MeshBasicMaterial({
      color: 0x00ff88,
      transparent: true,
      opacity: 0.6
    })
    this.previewMesh = new THREE.Mesh(geo, mat)
    this.previewMesh.visible = false
    this.scene.add(this.previewMesh)

    const ghostGeo = new THREE.CylinderGeometry(0.3, 0.3, 2, 8)
    const ghostMat = new THREE.MeshBasicMaterial({
      color: 0x4ecdc4,
      transparent: true,
      opacity: 0.4
    })
    this.ghostPreview = new THREE.Mesh(ghostGeo, ghostMat)
    this.ghostPreview.visible = false
    this.scene.add(this.ghostPreview)
  }

  addWaypoint(position, type = 'waypoint', action = null) {
    const waypoint = {
      id: Date.now() + Math.random(),
      position: position.clone(),
      type,
      index: this.waypoints.length,
      action: type === 'action' ? (action || 'vault') : null
    }
    this.waypoints.push(waypoint)
    if (type === 'checkpoint') {
      this.checkpoints.push(waypoint)
    }
    this._syncRoute()
    this.updateRouteVisuals()
    return waypoint
  }

  addCheckpoint(position) {
    return this.addWaypoint(position, 'checkpoint')
  }

  removeWaypoint(index) {
    if (index >= 0 && index < this.waypoints.length) {
      const removed = this.waypoints.splice(index, 1)[0]
      if (removed.type === 'checkpoint') {
        const cpIdx = this.checkpoints.indexOf(removed)
        if (cpIdx !== -1) this.checkpoints.splice(cpIdx, 1)
      }
      this.waypoints.forEach((w, i) => w.index = i)
      this._syncRoute()
      this.updateRouteVisuals()
    }
  }

  moveWaypoint(index, newPosition) {
    if (index >= 0 && index < this.waypoints.length) {
      this.waypoints[index].position.copy(newPosition)
      this._syncRoute()
      this.updateRouteVisuals()
    }
  }

  insertWaypoint(index, position, type = 'waypoint', action = null) {
    if (index < 0 || index > this.waypoints.length) return null
    const waypoint = {
      id: Date.now() + Math.random(),
      position: position.clone(),
      type,
      index,
      action: type === 'action' ? (action || 'vault') : null
    }
    this.waypoints.splice(index, 0, waypoint)
    this.waypoints.forEach((w, i) => w.index = i)
    if (type === 'checkpoint') {
      this.checkpoints.push(waypoint)
    }
    this._syncRoute()
    this.updateRouteVisuals()
    return waypoint
  }

  _syncRoute() {
    if (!this.currentRouteName || !this.routes[this.currentRouteName]) return
    const route = this.routes[this.currentRouteName]
    route.waypoints = this.waypoints.map(wp => ({
      id: wp.id,
      position: wp.position.clone(),
      type: wp.type,
      index: wp.index,
      action: wp.action || null
    }))
    route.checkpoints = []
    route.waypoints.forEach(wp => {
      if (wp.type === 'checkpoint') {
        route.checkpoints.push(wp)
      }
    })
  }

  clearRouteVisuals() {
    this.routeMeshes.forEach(m => this.scene.remove(m))
    this.routeMeshes = []
    this._arrowMeshes.forEach(m => this.scene.remove(m))
    this._arrowMeshes = []
    this._labelSprites.forEach(s => this.scene.remove(s))
    this._labelSprites = []
    this._heightIndicators.forEach(m => this.scene.remove(m))
    this._heightIndicators = []
    if (this._dashLine) {
      this.scene.remove(this._dashLine)
      this._dashLine = null
    }
    if (this._animFrameId) {
      cancelAnimationFrame(this._animFrameId)
      this._animFrameId = null
    }
  }

  updateRouteVisuals() {
    this.clearRouteVisuals()

    if (this.waypoints.length < 1) return

    this._createHeightIndicators()
    this._createAnimatedRouteLine()
    this._createDirectionArrows()
    this._createDistanceLabels()

    for (let i = 0; i < this.waypoints.length; i++) {
      const wp = this.waypoints[i]
      const color = WAYPOINT_COLORS[wp.type] || WAYPOINT_COLORS.waypoint
      const geo = new THREE.SphereGeometry(0.4, 12, 12)
      const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.8 })
      const mesh = new THREE.Mesh(geo, mat)
      mesh.position.copy(wp.position)
      this.scene.add(mesh)
      this.routeMeshes.push(mesh)

      if (wp.type === 'checkpoint') {
        const poleGeo = new THREE.CylinderGeometry(0.1, 0.1, 5, 8)
        const poleMat = new THREE.MeshBasicMaterial({ color: 0xff4444 })
        const pole = new THREE.Mesh(poleGeo, poleMat)
        pole.position.copy(wp.position)
        pole.position.y += 2.5
        this.scene.add(pole)
        this.routeMeshes.push(pole)
      }

      if (wp.type === 'start') {
        const ringGeo = new THREE.TorusGeometry(0.7, 0.1, 8, 24)
        const ringMat = new THREE.MeshBasicMaterial({ color: WAYPOINT_COLORS.start })
        const ring = new THREE.Mesh(ringGeo, ringMat)
        ring.position.copy(wp.position)
        ring.position.y += 1.5
        ring.rotation.x = Math.PI / 2
        this.scene.add(ring)
        this.routeMeshes.push(ring)
      }

      if (wp.type === 'finish') {
        const ringGeo = new THREE.TorusGeometry(0.7, 0.15, 8, 24)
        const ringMat = new THREE.MeshBasicMaterial({ color: WAYPOINT_COLORS.finish })
        const ring = new THREE.Mesh(ringGeo, ringMat)
        ring.position.copy(wp.position)
        ring.position.y += 1.5
        ring.rotation.x = Math.PI / 2
        this.scene.add(ring)
        this.routeMeshes.push(ring)
      }

      if (wp.type === 'action') {
        const diaGeo = new THREE.OctahedronGeometry(0.5)
        const diaMat = new THREE.MeshBasicMaterial({ color: WAYPOINT_COLORS.action, transparent: true, opacity: 0.9 })
        const dia = new THREE.Mesh(diaGeo, diaMat)
        dia.position.copy(wp.position)
        dia.position.y += 1.2
        this.scene.add(dia)
        this.routeMeshes.push(dia)
      }

      if (this.selectedWaypoint !== null && this.selectedWaypoint === i) {
        const selGeo = new THREE.RingGeometry(0.6, 0.8, 24)
        const selMat = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, transparent: true, opacity: 0.7 })
        const selMesh = new THREE.Mesh(selGeo, selMat)
        selMesh.position.copy(wp.position)
        selMesh.position.y += 0.1
        selMesh.rotation.x = -Math.PI / 2
        this.scene.add(selMesh)
        this.routeMeshes.push(selMesh)
      }
    }

    this._startDashAnimation()
  }

  _createHeightIndicators() {
    for (let i = 0; i < this.waypoints.length; i++) {
      const wp = this.waypoints[i]
      const groundY = this._getGroundY(wp.position)
      if (wp.position.y - groundY > 1) {
        const lineGeo = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(wp.position.x, groundY, wp.position.z),
          wp.position.clone()
        ])
        const lineMat = new THREE.LineDashedMaterial({
          color: 0xaaaaaa,
          dashSize: 0.3,
          gapSize: 0.2,
          transparent: true,
          opacity: 0.5
        })
        const line = new THREE.Line(lineGeo, lineMat)
        line.computeLineDistances()
        this.scene.add(line)
        this._heightIndicators.push(line)
      }
    }
  }

  _getGroundY(position) {
    if (this.cityBuilder && typeof this.cityBuilder.getGroundHeight === 'function') {
      return this.cityBuilder.getGroundHeight(position.x, position.z)
    }
    return 0
  }

  _createAnimatedRouteLine() {
    if (this.waypoints.length < 2) return
    const points = this.waypoints.map(wp => wp.position.clone())
    const lineGeo = new THREE.BufferGeometry().setFromPoints(points)
    const lineMat = new THREE.LineDashedMaterial({
      color: 0x00ff88,
      dashSize: 0.6,
      gapSize: 0.4,
      transparent: true,
      opacity: 0.6
    })
    this._dashLine = new THREE.Line(lineGeo, lineMat)
    this._dashLine.computeLineDistances()
    this.scene.add(this._dashLine)
  }

  _startDashAnimation() {
    if (this._animFrameId) cancelAnimationFrame(this._animFrameId)
    const animate = () => {
      if (!this._dashLine) return
      this._dashOffset -= 0.02
      this._dashLine.material.dashOffset = this._dashOffset
      this._animFrameId = requestAnimationFrame(animate)
    }
    animate()
  }

  _createDirectionArrows() {
    for (let i = 0; i < this.waypoints.length - 1; i++) {
      const from = this.waypoints[i].position
      const to = this.waypoints[i + 1].position
      const mid = new THREE.Vector3().addVectors(from, to).multiplyScalar(0.5)
      const dir = new THREE.Vector3().subVectors(to, from).normalize()
      const arrowLen = 0.8
      const arrowGeo = new THREE.ConeGeometry(0.25, arrowLen, 6)
      const arrowMat = new THREE.MeshBasicMaterial({ color: 0x00ff88, transparent: true, opacity: 0.7 })
      const arrow = new THREE.Mesh(arrowGeo, arrowMat)
      arrow.position.copy(mid)
      arrow.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir)
      this.scene.add(arrow)
      this._arrowMeshes.push(arrow)
    }
  }

  _createDistanceLabels() {
    for (let i = 0; i < this.waypoints.length - 1; i++) {
      const from = this.waypoints[i].position
      const to = this.waypoints[i + 1].position
      const mid = new THREE.Vector3().addVectors(from, to).multiplyScalar(0.5)
      const dist = from.distanceTo(to)
      const canvas = document.createElement('canvas')
      canvas.width = 128
      canvas.height = 48
      const ctx = canvas.getContext('2d')
      ctx.fillStyle = 'rgba(0,0,0,0.6)'
      ctx.fillRect(0, 0, 128, 48)
      ctx.fillStyle = '#ffffff'
      ctx.font = 'bold 22px monospace'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(dist.toFixed(1) + 'm', 64, 24)
      const texture = new THREE.CanvasTexture(canvas)
      const spriteMat = new THREE.SpriteMaterial({ map: texture, transparent: true, opacity: 0.8 })
      const sprite = new THREE.Sprite(spriteMat)
      sprite.position.copy(mid)
      sprite.position.y += 1
      sprite.scale.set(2, 0.75, 1)
      this.scene.add(sprite)
      this._labelSprites.push(sprite)
    }
  }

  updatePreview(worldPos, snapToGrid = true) {
    if (!this.isEditing || !this.previewMesh) return

    let pos = worldPos.clone()
    if (snapToGrid) {
      pos.x = Math.round(pos.x / 2) * 2
      pos.z = Math.round(pos.z / 2) * 2
    }

    this.previewMesh.position.copy(pos)
    this.previewMesh.visible = true

    if (this.ghostPreview) {
      this.ghostPreview.position.copy(pos)
      this.ghostPreview.position.y += 1
      this.ghostPreview.visible = true
    }
  }

  saveRoutes() {
    this._saveCurrentRouteState()
    const data = {}
    for (const name of Object.keys(this.routes)) {
      const route = this.routes[name]
      data[name] = {
        name: route.name,
        waypoints: route.waypoints.map(wp => ({
          position: { x: wp.position.x, y: wp.position.y, z: wp.position.z },
          type: wp.type,
          index: wp.index,
          action: wp.action || null
        }))
      }
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
      return true
    } catch (e) {
      return false
    }
  }

  loadRoutes() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return false
      const data = JSON.parse(raw)
      this.routes = {}
      for (const name of Object.keys(data)) {
        const r = data[name]
        this.routes[name] = {
          name: r.name,
          waypoints: r.waypoints.map((wp, i) => ({
            id: Date.now() + i + Math.random(),
            position: new THREE.Vector3(wp.position.x, wp.position.y, wp.position.z),
            type: wp.type,
            index: wp.index,
            action: wp.action || null
          })),
          checkpoints: []
        }
        this.routes[name].waypoints.forEach(wp => {
          if (wp.type === 'checkpoint') {
            this.routes[name].checkpoints.push(wp)
          }
        })
      }
      const names = Object.keys(this.routes)
      if (names.length > 0) {
        this.currentRouteName = names[0]
        this._loadRouteState(this.currentRouteName)
        this.updateRouteVisuals()
      }
      return true
    } catch (e) {
      return false
    }
  }

  exportRoute(name) {
    const route = this.routes[name]
    if (!route) return null
    return JSON.stringify({
      name: route.name,
      waypoints: route.waypoints.map(wp => ({
        position: { x: wp.position.x, y: wp.position.y, z: wp.position.z },
        type: wp.type,
        index: wp.index,
        action: wp.action || null
      }))
    })
  }

  importRoute(jsonString) {
    try {
      const data = JSON.parse(jsonString)
      if (!data.name || !data.waypoints) return false
      const name = data.name
      this.routes[name] = {
        name,
        waypoints: data.waypoints.map((wp, i) => ({
          id: Date.now() + i + Math.random(),
          position: new THREE.Vector3(wp.position.x, wp.position.y, wp.position.z),
          type: wp.type,
          index: wp.index,
          action: wp.action || null
        })),
        checkpoints: []
      }
      this.routes[name].waypoints.forEach(wp => {
        if (wp.type === 'checkpoint') {
          this.routes[name].checkpoints.push(wp)
        }
      })
      return true
    } catch (e) {
      return false
    }
  }

  startPlayback() {
    if (this.waypoints.length < 2) return
    this.isPlaying = true
    this.playbackProgress = 0

    if (!this.playbackGhostMesh) {
      const bodyGeo = new THREE.CylinderGeometry(0.3, 0.3, 1.6, 8)
      const bodyMat = new THREE.MeshBasicMaterial({ color: 0x4ecdc4, transparent: true, opacity: 0.5 })
      this.playbackGhostMesh = new THREE.Mesh(bodyGeo, bodyMat)
      const headGeo = new THREE.SphereGeometry(0.25, 8, 8)
      const headMat = new THREE.MeshBasicMaterial({ color: 0x4ecdc4, transparent: true, opacity: 0.6 })
      const head = new THREE.Mesh(headGeo, headMat)
      head.position.y = 1.05
      this.playbackGhostMesh.add(head)
    }
    this.playbackGhostMesh.position.copy(this.waypoints[0].position)
    this.playbackGhostMesh.visible = true
    this.scene.add(this.playbackGhostMesh)
  }

  stopPlayback() {
    this.isPlaying = false
    this.playbackProgress = 0
    if (this.playbackGhostMesh) {
      this.playbackGhostMesh.visible = false
      this.scene.remove(this.playbackGhostMesh)
    }
  }

  updatePlayback(deltaTime) {
    if (!this.isPlaying || this.waypoints.length < 2) return
    const totalLen = this._getTotalPathLength()
    if (totalLen <= 0) return
    const speed = (5 * this.playbackSpeed) / totalLen
    this.playbackProgress += speed * deltaTime
    if (this.playbackProgress >= 1) {
      this.playbackProgress = 1
      this.stopPlayback()
      return
    }
    const pos = this._getPositionAlongRoute(this.playbackProgress)
    if (pos && this.playbackGhostMesh) {
      this.playbackGhostMesh.position.copy(pos)
      if (this.playbackProgress < 1) {
        const lookAhead = Math.min(this.playbackProgress + 0.01, 1)
        const nextPos = this._getPositionAlongRoute(lookAhead)
        if (nextPos) {
          const dir = new THREE.Vector3().subVectors(nextPos, pos)
          if (dir.length() > 0.01) {
            dir.normalize()
            this.playbackGhostMesh.lookAt(
              this.playbackGhostMesh.position.x + dir.x,
              this.playbackGhostMesh.position.y + dir.y,
              this.playbackGhostMesh.position.z + dir.z
            )
          }
        }
      }
    }
  }

  _getPositionAlongRoute(t) {
    if (this.waypoints.length < 2) return null
    const clamped = Math.max(0, Math.min(1, t))
    const totalLen = this._getTotalPathLength()
    if (totalLen <= 0) return this.waypoints[0].position.clone()
    const targetDist = clamped * totalLen
    let accumulated = 0
    for (let i = 0; i < this.waypoints.length - 1; i++) {
      const segLen = this.waypoints[i].position.distanceTo(this.waypoints[i + 1].position)
      if (accumulated + segLen >= targetDist) {
        const segT = segLen > 0 ? (targetDist - accumulated) / segLen : 0
        return new THREE.Vector3().lerpVectors(
          this.waypoints[i].position,
          this.waypoints[i + 1].position,
          segT
        )
      }
      accumulated += segLen
    }
    return this.waypoints[this.waypoints.length - 1].position.clone()
  }

  _getTotalPathLength() {
    let total = 0
    for (let i = 0; i < this.waypoints.length - 1; i++) {
      total += this.waypoints[i].position.distanceTo(this.waypoints[i + 1].position)
    }
    return total
  }

  validateRoute() {
    const hasStart = this.waypoints.some(wp => wp.type === 'start')
    const hasFinish = this.waypoints.some(wp => wp.type === 'finish')
    const errors = []
    if (!hasStart) errors.push('Route missing a start waypoint')
    if (!hasFinish) errors.push('Route missing a finish waypoint')
    if (this.waypoints.length < 2) errors.push('Route needs at least 2 waypoints')
    return {
      valid: errors.length === 0,
      errors
    }
  }

  getRouteLength() {
    return this._getTotalPathLength()
  }

  getRouteDifficulty() {
    if (this.waypoints.length < 2) return 0
    let totalDist = 0
    let totalHeightChange = 0
    let maxGap = 0
    for (let i = 0; i < this.waypoints.length - 1; i++) {
      const dist = this.waypoints[i].position.distanceTo(this.waypoints[i + 1].position)
      totalDist += dist
      maxGap = Math.max(maxGap, dist)
      const heightDiff = Math.abs(this.waypoints[i + 1].position.y - this.waypoints[i].position.y)
      totalHeightChange += heightDiff
    }
    const actionCount = this.waypoints.filter(wp => wp.type === 'action').length
    const distScore = Math.min(totalDist / 200, 5)
    const gapScore = Math.min(maxGap / 15, 5)
    const heightScore = Math.min(totalHeightChange / 50, 5)
    const actionScore = Math.min(actionCount * 0.5, 5)
    const raw = (distScore * 0.3 + gapScore * 0.3 + heightScore * 0.2 + actionScore * 0.2)
    return Math.round(raw * 2) / 2
  }

  getRouteData() {
    return {
      waypoints: this.waypoints.map(wp => ({
        position: { x: wp.position.x, y: wp.position.y, z: wp.position.z },
        type: wp.type,
        index: wp.index,
        action: wp.action || null
      })),
      checkpointCount: this.checkpoints.length
    }
  }

  loadRouteData(data) {
    this.waypoints = []
    this.checkpoints = []
    if (!data || !data.waypoints) return

    data.waypoints.forEach((wp, i) => {
      const waypoint = {
        id: Date.now() + i,
        position: new THREE.Vector3(wp.position.x, wp.position.y, wp.position.z),
        type: wp.type,
        index: i,
        action: wp.action || null
      }
      this.waypoints.push(waypoint)
      if (wp.type === 'checkpoint') {
        this.checkpoints.push(waypoint)
      }
    })
    this._syncRoute()
    this.updateRouteVisuals()
  }

  clear() {
    this.waypoints = []
    this.checkpoints = []
    this._syncRoute()
    this.clearRouteVisuals()
  }

  getState() {
    return {
      isEditing: this.isEditing,
      waypointCount: this.waypoints.length,
      checkpointCount: this.checkpoints.length,
      selectedWaypoint: this.selectedWaypoint,
      currentRouteName: this.currentRouteName,
      routeNames: this.getRouteNames(),
      isPlaying: this.isPlaying,
      playbackProgress: this.playbackProgress,
      playbackSpeed: this.playbackSpeed
    }
  }
}
