<template>
  <div class="game-container">
    <div ref="gameCanvas" class="game-canvas"></div>
    
    <div class="game-hud" v-if="gameState === 'playing'">
      <div class="hud-top">
        <div class="hud-item time">
          <span class="hud-label">时间</span>
          <span class="hud-value">{{ score.time }}</span>
        </div>
        <div class="hud-item score">
          <span class="hud-label">分数</span>
          <span class="hud-value">{{ score.total }}</span>
        </div>
        <div class="hud-item combo" v-if="score.combo > 1">
          <span class="hud-label">连击</span>
          <span class="hud-value combo-value">x{{ score.combo }}</span>
        </div>
      </div>
      
      <div class="hud-left">
        <div class="hud-item collectibles">
          <span class="hud-icon">⭐</span>
          <span class="hud-value">{{ score.collectiblesCollected }} / {{ score.totalCollectibles }}</span>
        </div>
      </div>
      
      <div class="hud-bottom">
        <div class="controls-hint">
          <span class="key">WASD</span> 移动
          <span class="key">空格</span> 跳跃
          <span class="key">Shift</span> 翻滚
          <span class="key">鼠标</span> 视角
          <span class="key">ESC</span> 暂停
        </div>
      </div>
      
      <div class="player-states">
        <div class="state-badge" :class="{ active: playerState.isJumping }">跳跃</div>
        <div class="state-badge" :class="{ active: playerState.isRolling }">翻滚</div>
        <div class="state-badge" :class="{ active: playerState.isClimbing }">攀爬</div>
      </div>
    </div>

    <div class="menu-overlay start-menu" v-if="gameState === 'menu'">
      <div class="menu-content">
        <h1 class="game-title">跑酷城市</h1>
        <p class="game-subtitle">Parkour City</p>
        <p class="game-desc">在开放城市中自由奔跑，收集标记，完成路线，挑战最高分！</p>
        
        <div class="menu-buttons">
          <button class="btn btn-primary" @click="startGame">
            开始游戏
          </button>
        </div>
        
        <div class="instructions">
          <h3>操作说明</h3>
          <div class="instruction-grid">
            <div class="instruction-item">
              <span class="key-icon">W A S D</span>
              <span>移动</span>
            </div>
            <div class="instruction-item">
              <span class="key-icon">空格</span>
              <span>跳跃</span>
            </div>
            <div class="instruction-item">
              <span class="key-icon">Shift</span>
              <span>翻滚</span>
            </div>
            <div class="instruction-item">
              <span class="key-icon">鼠标拖动</span>
              <span>旋转视角</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="menu-overlay pause-menu" v-if="gameState === 'paused'">
      <div class="menu-content">
        <h2 class="menu-title">游戏暂停</h2>
        
        <div class="menu-buttons">
          <button class="btn btn-primary" @click="resumeGame">
            继续游戏
          </button>
          <button class="btn btn-secondary" @click="restartGame">
            重新开始
          </button>
        </div>
        
        <p class="pause-hint">按 ESC 继续游戏</p>
      </div>
    </div>

    <div class="menu-overlay finish-menu" v-if="gameState === 'finished'">
      <div class="menu-content">
        <h2 class="menu-title">路线完成！</h2>
        
        <div class="grade-display">
          <div class="grade-letter" :style="{ color: finalScore?.grade?.color }">
            {{ finalScore?.grade?.grade }}
          </div>
          <div class="grade-label">评级</div>
        </div>
        
        <div class="final-score">
          <div class="score-row total">
            <span>总分</span>
            <span class="score-value">{{ finalScore?.totalScore }}</span>
          </div>
          
          <div class="score-breakdown">
            <div class="score-row">
              <span>时间奖励</span>
              <span>+{{ finalScore?.timeScore }}</span>
            </div>
            <div class="score-row">
              <span>流畅度</span>
              <span>+{{ finalScore?.flowScore }}</span>
            </div>
            <div class="score-row">
              <span>收集奖励</span>
              <span>+{{ finalScore?.collectibleBonus }}</span>
            </div>
            <div class="score-row" v-if="finalScore?.perfectBonus">
              <span>完美奖励</span>
              <span>+{{ finalScore?.perfectBonus }}</span>
            </div>
          </div>
        </div>
        
        <div class="stats-grid">
          <div class="stat-item">
            <span class="stat-value">{{ finalScore?.time }}</span>
            <span class="stat-label">用时</span>
          </div>
          <div class="stat-item">
            <span class="stat-value">{{ finalScore?.flowCombo }}</span>
            <span class="stat-label">最大连击</span>
          </div>
          <div class="stat-item">
            <span class="stat-value">{{ finalScore?.collectiblesCollected }}/{{ finalScore?.totalCollectibles }}</span>
            <span class="stat-label">收集</span>
          </div>
          <div class="stat-item">
            <span class="stat-value">{{ finalScore?.jumps }}</span>
            <span class="stat-label">跳跃</span>
          </div>
        </div>
        
        <div class="menu-buttons">
          <button class="btn btn-primary" @click="restartGame">
            再来一次
          </button>
        </div>
        
        <p class="restart-hint">按 R 键快速重玩</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { GameEngine } from './game/GameEngine.js'

const gameCanvas = ref(null)
const gameState = ref('menu')
const finalScore = ref(null)

const score = ref({
  total: 0,
  flow: 0,
  collectible: 0,
  combo: 0,
  maxCombo: 0,
  time: '00:00.00',
  collectiblesCollected: 0,
  totalCollectibles: 0
})

const playerState = ref({
  isGrounded: true,
  isJumping: false,
  isRolling: false,
  isClimbing: false,
  speed: 0
})

let gameEngine = null

onMounted(() => {
  gameEngine = new GameEngine(gameCanvas.value)
  
  gameEngine.onStateChange = (state, result) => {
    gameState.value = state
    if (state === 'finished' && result) {
      finalScore.value = result
    }
  }
  
  gameEngine.onScoreUpdate = (newScore) => {
    score.value = { ...newScore }
  }
  
  const updatePlayerState = () => {
    if (gameEngine && gameState.value === 'playing') {
      playerState.value = gameEngine.getPlayerState()
    }
    requestAnimationFrame(updatePlayerState)
  }
  updatePlayerState()
})

onUnmounted(() => {
  if (gameEngine) {
    gameEngine.destroy()
  }
})

const startGame = () => {
  if (gameEngine) {
    gameEngine.startGame()
  }
}

const resumeGame = () => {
  if (gameEngine) {
    gameEngine.resumeGame()
  }
}

const restartGame = () => {
  if (gameEngine) {
    gameEngine.restartGame()
  }
}
</script>

<style scoped>
.game-container {
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
  background: #1a1a2e;
}

.game-canvas {
  width: 100%;
  height: 100%;
}

.game-hud {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  z-index: 10;
}

.hud-top {
  position: absolute;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 30px;
  align-items: center;
}

.hud-item {
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(10px);
  padding: 10px 20px;
  border-radius: 10px;
  text-align: center;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.hud-label {
  display: block;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
  text-transform: uppercase;
  letter-spacing: 1px;
}

.hud-value {
  display: block;
  font-size: 24px;
  font-weight: bold;
  color: #fff;
}

.combo-value {
  color: #ffd700;
  animation: pulse 0.3s ease-in-out;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.2); }
}

.hud-left {
  position: absolute;
  top: 20px;
  left: 20px;
}

.hud-item.collectibles {
  display: flex;
  align-items: center;
  gap: 10px;
}

.hud-icon {
  font-size: 24px;
}

.hud-bottom {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
}

.controls-hint {
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(10px);
  padding: 10px 20px;
  border-radius: 8px;
  color: rgba(255, 255, 255, 0.8);
  font-size: 13px;
  display: flex;
  gap: 15px;
  align-items: center;
}

.key {
  display: inline-block;
  background: rgba(255, 255, 255, 0.2);
  padding: 3px 8px;
  border-radius: 4px;
  font-family: monospace;
  font-size: 12px;
  font-weight: bold;
}

.player-states {
  position: absolute;
  right: 20px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.state-badge {
  background: rgba(0, 0, 0, 0.5);
  color: rgba(255, 255, 255, 0.5);
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 14px;
  transition: all 0.3s ease;
  border: 1px solid transparent;
}

.state-badge.active {
  background: rgba(52, 152, 219, 0.8);
  color: #fff;
  border-color: #3498db;
  box-shadow: 0 0 15px rgba(52, 152, 219, 0.5);
}

.menu-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(5px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
}

.menu-content {
  background: linear-gradient(145deg, #1e293b, #0f172a);
  padding: 40px 50px;
  border-radius: 20px;
  text-align: center;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.1);
  max-width: 500px;
  width: 90%;
}

.game-title {
  font-size: 48px;
  font-weight: bold;
  color: #fff;
  margin-bottom: 5px;
  text-shadow: 0 0 30px rgba(52, 152, 219, 0.5);
}

.game-subtitle {
  font-size: 18px;
  color: rgba(255, 255, 255, 0.5);
  margin-bottom: 20px;
  letter-spacing: 3px;
  text-transform: uppercase;
}

.game-desc {
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 30px;
  line-height: 1.6;
}

.menu-title {
  font-size: 32px;
  font-weight: bold;
  color: #fff;
  margin-bottom: 30px;
}

.menu-buttons {
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin-bottom: 20px;
}

.btn {
  padding: 14px 40px;
  border: none;
  border-radius: 10px;
  font-size: 18px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: inherit;
}

.btn-primary {
  background: linear-gradient(135deg, #3498db, #2980b9);
  color: #fff;
  box-shadow: 0 4px 15px rgba(52, 152, 219, 0.4);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(52, 152, 219, 0.6);
}

.btn-secondary {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.2);
}

.instructions {
  margin-top: 30px;
  padding-top: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.instructions h3 {
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 15px;
  font-size: 16px;
}

.instruction-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
}

.instruction-item {
  display: flex;
  flex-direction: column;
  gap: 5px;
  align-items: center;
}

.key-icon {
  background: rgba(255, 255, 255, 0.1);
  padding: 8px 15px;
  border-radius: 8px;
  font-family: monospace;
  font-size: 14px;
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.instruction-item span:last-child {
  color: rgba(255, 255, 255, 0.6);
  font-size: 13px;
}

.pause-hint,
.restart-hint {
  color: rgba(255, 255, 255, 0.5);
  font-size: 14px;
  margin-top: 15px;
}

.grade-display {
  margin-bottom: 30px;
}

.grade-letter {
  font-size: 80px;
  font-weight: bold;
  text-shadow: 0 0 30px currentColor;
  animation: gradeReveal 0.5s ease-out;
}

@keyframes gradeReveal {
  from {
    transform: scale(0.5);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

.grade-label {
  color: rgba(255, 255, 255, 0.6);
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 2px;
}

.final-score {
  margin-bottom: 25px;
}

.score-row {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  color: rgba(255, 255, 255, 0.7);
}

.score-row.total {
  font-size: 24px;
  font-weight: bold;
  color: #fff;
  padding: 15px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  margin-bottom: 10px;
}

.score-value {
  font-weight: bold;
}

.score-breakdown {
  font-size: 14px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
  margin-bottom: 30px;
  padding: 20px;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 12px;
}

.stat-item {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.stat-value {
  font-size: 20px;
  font-weight: bold;
  color: #fff;
}

.stat-label {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
  text-transform: uppercase;
  letter-spacing: 1px;
}
</style>
