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
        <div class="hud-item momentum" v-if="playerState.momentum > 0.3">
          <span class="hud-label">动能</span>
          <div class="momentum-bar">
            <div class="momentum-fill" :style="{ width: (playerState.momentum * 100) + '%' }"></div>
          </div>
        </div>
      </div>
      
      <div class="hud-left">
        <div class="hud-item collectibles">
          <span class="hud-icon">⭐</span>
          <span class="hud-value">{{ score.collectiblesCollected }} / {{ score.totalCollectibles }}</span>
        </div>
        <div class="hud-item online-badge" v-if="score.onlineRace">
          <span class="hud-icon">🌐</span>
          <span class="hud-value">在线竞速</span>
        </div>
      </div>

    <div class="race-position-panel" v-if="score.onlineRace && racePosition">
      <div class="race-position-content">
        <span class="race-position-label">当前排名</span>
        <span class="race-position-value">
          <span class="race-position-number">{{ racePosition.position }}</span>
          <span class="race-position-total"> / {{ racePosition.total }}</span>
        </span>
      </div>
    </div>

      <div class="free-roam-panel" v-if="gameMode === 'free' && score.freeRoamStats">
        <div class="roam-stat">
          <span class="roam-label">探索进度</span>
          <div class="roam-bar">
            <div class="roam-fill" :style="{ width: score.freeRoamStats.percentage + '%' }"></div>
          </div>
          <span class="roam-value">{{ Math.floor(score.freeRoamStats.percentage) }}%</span>
        </div>
        <div class="roam-stat">
          <span class="roam-label">已探索区域</span>
          <span class="roam-value">{{ score.freeRoamStats.areasExplored }} / {{ score.freeRoamStats.totalAreas }}</span>
        </div>
        <div class="roam-stat">
          <span class="roam-label">🔮 秘密收集</span>
          <span class="roam-value">{{ score.freeRoamStats.secretsCollected }} / {{ score.freeRoamStats.totalSecrets }}</span>
        </div>
        <div class="roam-stat">
          <span class="roam-label">📏 移动距离</span>
          <span class="roam-value">{{ score.freeRoamStats.distanceTraveled }}m</span>
        </div>
        <div class="roam-stat">
          <span class="roam-label">🏔 最高高度</span>
          <span class="roam-value">{{ score.freeRoamStats.maxHeight }}m</span>
        </div>
        <div class="roam-stat">
          <span class="roam-label">⭐ 探索分数</span>
          <span class="roam-value gold">{{ score.freeRoamStats.score }}</span>
        </div>
      </div>
      
      <div class="hud-bottom">
        <div class="controls-hint">
          <span class="key">WASD</span> 移动
          <span class="key">空格</span> 跳跃
          <span class="key">Shift</span> 翻滚
          <span class="key">Q</span> 墙壁跑
          <span class="key">V</span> 金刚跳
          <span class="key">E</span> 精准跳
          <span class="key">C</span> 速降
          <span class="key">F</span> 猫跳
          <span class="key">鼠标</span> 视角
          <span class="key">ESC</span> 暂停
        </div>
      </div>
      
      <div class="player-states">
        <div class="state-badge" :class="{ active: playerState.isJumping }">跳跃</div>
        <div class="state-badge" :class="{ active: playerState.isRolling }">翻滚</div>
        <div class="state-badge" :class="{ active: playerState.isClimbing }">攀爬</div>
        <div class="state-badge" :class="{ active: playerState.isLanding }">着陆</div>
        <div class="state-badge advanced" :class="{ active: playerState.isWallRunning }">墙壁跑</div>
        <div class="state-badge advanced" :class="{ active: playerState.isCatGrabbing }">反抓</div>
        <div class="state-badge advanced" :class="{ active: playerState.isKongVaulting }">金刚跳</div>
        <div class="state-badge advanced" :class="{ active: playerState.isPrecisionJumping }">精准跳</div>
        <div class="state-badge advanced" :class="{ active: playerState.isSpeedDescending }">速降</div>
        <div class="state-badge advanced" :class="{ active: playerState.isLandingRolling }">落地翻滚</div>
      </div>

      <div class="stamina-bar" v-if="playerState.isCatGrabbing">
        <span class="stamina-label">抓取体力</span>
        <div class="stamina-fill-container">
          <div class="stamina-fill" :style="{ width: (playerState.catGrabStamina * 100) + '%' }"></div>
        </div>
      </div>

      <div class="editor-hint" v-if="gameMode === 'editor'">
        <span class="key">N</span> 添加路径点
        <span class="key">M</span> 添加检查点
        <span class="key">B</span> 添加起点
        <span class="key">G</span> 添加终点
        <span class="key">X</span> 添加动作点
        <span class="key">Z</span> 撤销
        <span class="key">P</span> 预览路线
        <span class="key">S</span> 保存路线
        <span class="key">L</span> 加载路线
      </div>

      <div class="editor-panel" v-if="gameMode === 'editor'">
        <div class="editor-title">📐 路线编辑器</div>
        <div class="editor-stats">
          <span>路径点: {{ editorStats.waypointCount }}</span>
          <span>检查点: {{ editorStats.checkpointCount }}</span>
          <span>难度: {{ editorStats.difficulty.toFixed(1) }}</span>
          <span>长度: {{ editorStats.length.toFixed(0) }}m</span>
        </div>
        <div class="editor-buttons">
          <button class="editor-btn" @click="saveCurrentRoute">💾 保存</button>
          <button class="editor-btn" @click="showRouteList = !showRouteList">📂 路线</button>
          <button class="editor-btn" @click="exportCurrentRoute">📤 导出</button>
          <button class="editor-btn" @click="importRoutePrompt">📥 导入</button>
          <button class="editor-btn danger" @click="clearEditorRoute">🗑 清空</button>
        </div>
        <div class="route-list" v-if="showRouteList">
          <div class="route-list-title">我的路线</div>
          <div class="route-list-items">
            <div 
              class="route-list-item" 
              v-for="routeName in editorRouteNames" 
              :key="routeName"
              @click="loadEditorRoute(routeName)"
            >
              {{ routeName }}
            </div>
          </div>
          <div class="route-list-empty" v-if="editorRouteNames.length === 0">
            暂无保存的路线
          </div>
        </div>
      </div>
    </div>

    <div class="menu-overlay start-menu" v-if="gameState === 'menu' && !showMapSelect && !showSkillTree && !showLeaderboard && !showRouteEditor && !showOnlineRace && !showWeeklyChallenge">
      <div class="menu-content">
        <h1 class="game-title">跑酷城市</h1>
        <p class="game-subtitle">Parkour City</p>
        <p class="game-desc">在开放城市中自由奔跑，掌握高级跑酷动作，挑战全球排行榜！</p>
        
        <div class="menu-buttons">
          <button class="btn btn-primary" @click="startRace">
            🏁 竞速模式
          </button>
          <button class="btn btn-accent" @click="startOnlineRace">
            🌐 在线竞速
          </button>
          <button class="btn btn-accent" @click="startFreeRoam">
            🗺 自由模式
          </button>
          <button class="btn btn-secondary" @click="showMapSelect = true">
            🌍 选择地图
          </button>
          <button class="btn btn-secondary" @click="showSkillTree = true">
            ⚡ 技能树
          </button>
          <button class="btn btn-secondary" @click="openLeaderboard">
            🏆 排行榜
          </button>
          <button class="btn btn-secondary" @click="startEditor">
            📐 路线编辑器
          </button>
          <button class="btn btn-weekly" @click="loadWeeklyChallenge(); showWeeklyChallenge = true">
            🎯 每周挑战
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
              <span class="key-icon">Q</span>
              <span>墙壁跑</span>
            </div>
            <div class="instruction-item">
              <span class="key-icon">V</span>
              <span>金刚跳</span>
            </div>
            <div class="instruction-item">
              <span class="key-icon">E</span>
              <span>精准跳</span>
            </div>
            <div class="instruction-item">
              <span class="key-icon">C</span>
              <span>速降</span>
            </div>
            <div class="instruction-item">
              <span class="key-icon">F</span>
              <span>猫跳</span>
            </div>
            <div class="instruction-item">
              <span class="key-icon">鼠标拖动</span>
              <span>旋转视角</span>
            </div>
            <div class="instruction-item">
              <span class="key-icon">Tab</span>
              <span>自由模式统计</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="menu-overlay" v-if="showMapSelect">
      <div class="menu-content wide">
        <h2 class="menu-title">选择地图</h2>
        <div class="map-grid">
          <div 
            class="map-card" 
            v-for="map in availableMaps" 
            :key="map.id"
            :class="{ selected: selectedMapId === map.id }"
            @click="selectedMapId = map.id"
          >
            <div class="map-preview" :class="'map-' + map.id"></div>
            <div class="map-name">{{ map.name }}</div>
          </div>
        </div>
        <div class="menu-buttons horizontal">
          <button class="btn btn-primary" @click="confirmMapSelect">确认</button>
          <button class="btn btn-secondary" @click="showMapSelect = false">返回</button>
        </div>
      </div>
    </div>

    <div class="menu-overlay" v-if="showSkillTree">
      <div class="menu-content wide">
        <h2 class="menu-title">技能树 <span class="skill-points">技能点: {{ skillPoints }}</span></h2>
        
        <div class="skill-branches">
          <div class="skill-branch" v-for="branch in skillBranches" :key="branch.name">
            <h3 class="branch-title">{{ branch.label }}</h3>
            <div class="skill-list">
              <div 
                class="skill-item" 
                v-for="skill in branch.skills" 
                :key="skill.id"
                :class="{ 
                  unlocked: skill.level > 0, 
                  available: skill.canUnlock,
                  locked: !skill.canUnlock && skill.level === 0
                }"
                @click="tryUnlockSkill(skill.id)"
              >
                <span class="skill-icon">{{ skill.icon }}</span>
                <span class="skill-name">{{ skill.name }}</span>
                <span class="skill-level" v-if="skill.maxLevel > 1">{{ skill.level }}/{{ skill.maxLevel }}</span>
                <span class="skill-desc">{{ skill.description }}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div class="menu-buttons horizontal">
          <button class="btn btn-secondary" @click="showSkillTree = false">返回</button>
        </div>
      </div>
    </div>

    <div class="menu-overlay" v-if="showLeaderboard">
      <div class="menu-content wide">
        <h2 class="menu-title">排行榜</h2>
        
        <div class="leaderboard-tabs">
          <button 
            class="tab-btn" 
            v-for="map in availableMaps" 
            :key="map.id"
            :class="{ active: leaderboardMapId === map.id }"
            @click="leaderboardMapId = map.id"
          >
            {{ map.name }}
          </button>
        </div>
        
        <div class="leaderboard-list">
          <div class="leaderboard-header">
            <span>排名</span>
            <span>玩家</span>
            <span>分数</span>
            <span>时间</span>
            <span>评级</span>
          </div>
          <div class="leaderboard-row" v-for="(entry, idx) in leaderboardEntries" :key="idx">
            <span class="rank" :class="'rank-' + (idx + 1)">{{ idx + 1 }}</span>
            <span class="player-name">{{ entry.name }}</span>
            <span class="player-score">{{ entry.score }}</span>
            <span class="player-time">{{ formatTime(entry.time) }}</span>
            <span class="player-grade">{{ entry.grade }}</span>
          </div>
          <div class="leaderboard-empty" v-if="leaderboardEntries.length === 0">
            暂无记录，快去挑战吧！
          </div>
        </div>
        
        <div class="menu-buttons horizontal">
          <button class="btn btn-secondary" @click="showLeaderboard = false">返回</button>
        </div>
      </div>
    </div>

    <div class="menu-overlay" v-if="showOnlineRace">
      <div class="menu-content">
        <h2 class="menu-title">🌐 在线竞速</h2>
        <p class="race-desc">与全球玩家实时竞速！选择对手数量开始比赛。</p>
        
        <div class="race-settings">
          <div class="race-option">
            <span>对手数量</span>
            <div class="race-count-btns">
              <button class="count-btn" :class="{ active: onlineRaceCount === 2 }" @click="onlineRaceCount = 2">2人</button>
              <button class="count-btn" :class="{ active: onlineRaceCount === 4 }" @click="onlineRaceCount = 4">4人</button>
              <button class="count-btn" :class="{ active: onlineRaceCount === 6 }" @click="onlineRaceCount = 6">6人</button>
            </div>
          </div>
        </div>

        <div class="menu-buttons">
          <button class="btn btn-primary" @click="startOnlineRaceGame">开始竞速</button>
          <button class="btn btn-secondary" @click="showOnlineRace = false">返回</button>
        </div>
      </div>
    </div>

    <div class="menu-overlay" v-if="showWeeklyChallenge">
      <div class="menu-content wide">
        <h2 class="menu-title">🎯 每周挑战</h2>
        
        <div class="weekly-info" v-if="weeklyChallenge">
          <div class="weekly-header">
            <div class="weekly-badge">WEEKLY</div>
            <div class="weekly-countdown" v-if="weeklyChallenge.timeLeft">
              剩余: {{ weeklyChallenge.timeLeft }}
            </div>
          </div>
          
          <div class="weekly-details">
            <div class="weekly-detail-item">
              <span class="detail-icon">🗺</span>
              <span class="detail-label">地图</span>
              <span class="detail-value">{{ getMapName(weeklyChallenge.mapId) }}</span>
            </div>
            <div class="weekly-detail-item">
              <span class="detail-icon">⚡</span>
              <span class="detail-label">特殊规则</span>
              <span class="detail-value">{{ weeklyChallenge.modifier }}</span>
            </div>
            <div class="weekly-detail-item">
              <span class="detail-icon">⏰</span>
              <span class="detail-label">截止时间</span>
              <span class="detail-value">{{ formatDeadline(weeklyChallenge.deadline) }}</span>
            </div>
          </div>
          
          <div class="weekly-status" :class="{ completed: weeklyChallenge.completed }">
            {{ weeklyChallenge.completed ? '✅ 已完成' : '⏳ 进行中' }}
          </div>
          
          <div class="weekly-best" v-if="weeklyChallenge.bestScore > 0">
            <span class="best-label">个人最佳</span>
            <span class="best-score">{{ weeklyChallenge.bestScore }}</span>
          </div>
          
          <div class="weekly-reward">
            <div class="reward-icon">🎁</div>
            <div class="reward-info">
              <div class="reward-title">挑战奖励</div>
              <div class="reward-desc">完成挑战可获得 5 技能点，进入前3名额外获得 10 技能点！</div>
            </div>
          </div>
          
          <div class="weekly-leaderboard">
            <h3 class="leaderboard-subtitle">🏆 全球排行榜</h3>
            <div class="leaderboard-mini">
              <div 
                class="leaderboard-mini-row" 
                v-for="(run, idx) in weeklyChallenge.topRuns" 
                :key="idx"
              >
                <span class="mini-rank" :class="'rank-' + (idx + 1)">{{ idx + 1 }}</span>
                <span class="mini-name">{{ run.playerName }}</span>
                <span class="mini-time">{{ formatTime(run.time) }}</span>
                <span class="mini-score">{{ run.score }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="menu-buttons">
          <button class="btn btn-primary" @click="startWeeklyChallenge" v-if="weeklyChallenge && !weeklyChallenge.completed">
            🚀 接受挑战
          </button>
          <button class="btn btn-primary" @click="startWeeklyChallenge" v-if="weeklyChallenge && weeklyChallenge.completed">
            🔄 再次挑战
          </button>
          <button class="btn btn-secondary" @click="showWeeklyChallenge = false">返回</button>
        </div>
      </div>
    </div>

    <div class="menu-overlay pause-menu" v-if="gameState === 'paused'">
      <div class="menu-content">
        <h2 class="menu-title">游戏暂停</h2>
        
        <div class="menu-buttons">
          <button class="btn btn-primary" @click="resumeGame">继续游戏</button>
          <button class="btn btn-secondary" @click="restartGame">重新开始</button>
          <button class="btn btn-secondary" @click="backToMenu">返回主菜单</button>
        </div>
        
        <p class="pause-hint">按 ESC 继续游戏</p>
      </div>
    </div>

    <div class="menu-overlay finish-menu" v-if="gameState === 'finished'">
      <div class="menu-content">
        <h2 class="menu-title">{{ onlineRaceResults ? '🏁 竞速结果' : '路线完成！' }}</h2>
        
        <div v-if="onlineRaceResults" class="race-results">
          <div class="race-result-row" v-for="(result, idx) in onlineRaceResults" :key="idx" :class="{ 'is-player': result.isPlayer }">
            <span class="race-rank">#{{ result.rank }}</span>
            <span class="race-name">{{ result.name }}</span>
            <span class="race-score">{{ result.score }}</span>
            <span class="race-time">{{ formatTime(result.time) }}</span>
            <span class="race-grade">{{ result.grade }}</span>
          </div>
        </div>

        <template v-if="!onlineRaceResults">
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
              <div class="score-row penalty" v-if="finalScore?.fallPenalty > 0">
                <span>坠落惩罚</span>
                <span>-{{ finalScore?.fallPenalty }}</span>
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
        </template>
        
        <div class="menu-buttons">
          <button class="btn btn-primary" @click="restartGame">再来一次</button>
          <button class="btn btn-secondary" @click="backToMenu">主菜单</button>
        </div>
        
        <p class="restart-hint">按 R 键快速重玩</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { GameEngine } from './game/GameEngine.js'

const gameCanvas = ref(null)
const gameState = ref('menu')
const gameMode = ref('race')
const finalScore = ref(null)

const showMapSelect = ref(false)
const showSkillTree = ref(false)
const showLeaderboard = ref(false)
const showOnlineRace = ref(false)
const showWeeklyChallenge = ref(false)
const selectedMapId = ref('default')
const leaderboardMapId = ref('default')
const onlineRaceCount = ref(4)
const weeklyChallenge = ref(null)
const onlineRaceResults = ref(null)
const showRouteList = ref(false)

const editorStats = ref({
  waypointCount: 0,
  checkpointCount: 0,
  difficulty: 0,
  length: 0
})

const editorRouteNames = ref([])
const racePosition = ref(null)

const loadWeeklyChallenge = () => {
  if (gameEngine) {
    weeklyChallenge.value = gameEngine.getWeeklyChallenge()
  }
}

const score = ref({
  total: 0,
  flow: 0,
  collectible: 0,
  combo: 0,
  maxCombo: 0,
  time: '00:00.00',
  collectiblesCollected: 0,
  totalCollectibles: 0,
  freeRoamStats: null,
  onlineRace: false
})

const playerState = ref({
  isGrounded: true,
  isJumping: false,
  isRolling: false,
  isClimbing: false,
  isWallRunning: false,
  isCatGrabbing: false,
  isKongVaulting: false,
  isPrecisionJumping: false,
  isSpeedDescending: false,
  isLandingRolling: false,
  isLanding: false,
  speed: 0,
  momentum: 0,
  catGrabStamina: 1
})

let gameEngine = null

const availableMaps = computed(() => {
  if (!gameEngine) return []
  return gameEngine.getAvailableMaps()
})

const skillPoints = computed(() => {
  if (!gameEngine) return 0
  return gameEngine.getSkillTree().skillPoints
})

const skillBranches = computed(() => {
  if (!gameEngine) return []
  const tree = gameEngine.getSkillTree()
  const branches = [
    { name: 'movement', label: '🏃 移动' },
    { name: 'acrobatics', label: '🤸 杂技' },
    { name: 'advanced', label: '🔥 高级' },
    { name: 'combo', label: '⚡ 组合' }
  ]
  return branches.map(b => ({
    ...b,
    skills: tree.getBranchSkills(b.name).map(s => ({
      id: s.id,
      name: s.name,
      description: s.description,
      icon: s.icon,
      maxLevel: s.maxLevel,
      level: tree.getSkillLevel(s.id),
      canUnlock: tree.canUnlock(s.id)
    }))
  }))
})

const leaderboardEntries = computed(() => {
  if (!gameEngine) return []
  return gameEngine.getLeaderboard(leaderboardMapId.value)
})

onMounted(() => {
  gameEngine = new GameEngine(gameCanvas.value)
  
  gameEngine.onStateChange = (state, result) => {
    gameState.value = state
    if (state === 'finished' && result) {
      finalScore.value = result
      onlineRaceResults.value = gameEngine.getOnlineRaceResults()
    }
  }
  
  gameEngine.onScoreUpdate = (newScore) => {
    score.value = { ...newScore }
  }
  
  const updatePlayerState = () => {
    if (gameEngine && gameState.value === 'playing') {
      playerState.value = gameEngine.getPlayerState()
      
      if (gameMode.value === 'editor') {
        const routeEditor = gameEngine.routeEditor
        if (routeEditor) {
          editorStats.value = {
            waypointCount: routeEditor.waypoints.length,
            checkpointCount: routeEditor.checkpoints.length,
            difficulty: routeEditor.getRouteDifficulty(),
            length: routeEditor.getRouteLength()
          }
          editorRouteNames.value = routeEditor.getRouteNames()
        }
      }
      
      if (score.value && score.value.onlineRace) {
        racePosition.value = gameEngine.getOnlineRacePosition()
      } else {
        racePosition.value = null
      }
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

const startRace = () => {
  if (gameEngine) {
    gameMode.value = 'race'
    gameEngine.setGameMode('race')
    gameEngine.startGame()
  }
}

const startOnlineRace = () => {
  if (gameEngine) {
    weeklyChallenge.value = gameEngine.getWeeklyChallenge()
  }
  showOnlineRace.value = true
}

const startFreeRoam = () => {
  if (gameEngine) {
    gameMode.value = 'free'
    gameEngine.setGameMode('free')
    gameEngine.startGame()
  }
}

const startEditor = () => {
  if (gameEngine) {
    gameMode.value = 'editor'
    gameEngine.setGameMode('editor')
    gameEngine.startGame()
  }
}

const startOnlineRaceGame = () => {
  if (gameEngine) {
    showOnlineRace.value = false
    gameMode.value = 'race'
    gameEngine.startOnlineRace(onlineRaceCount.value)
  }
}

const startWeeklyChallenge = () => {
  if (gameEngine && weeklyChallenge.value) {
    showWeeklyChallenge.value = false
    gameEngine.changeMap(weeklyChallenge.value.mapId)
    gameMode.value = 'race'
    gameEngine.setGameMode('race')
    gameEngine.startGame()
  }
}

const resumeGame = () => {
  if (gameEngine) {
    gameEngine.resumeGame()
  }
}

const restartGame = () => {
  onlineRaceResults.value = null
  if (gameEngine) {
    gameEngine.restartGame()
  }
}

const backToMenu = () => {
  onlineRaceResults.value = null
  if (gameEngine) {
    gameEngine.isRunning = false
    gameEngine.gameState = 'menu'
    gameState.value = 'menu'
  }
}

const confirmMapSelect = () => {
  if (gameEngine) {
    gameEngine.changeMap(selectedMapId.value)
  }
  showMapSelect.value = false
}

const tryUnlockSkill = (skillId) => {
  if (gameEngine) {
    gameEngine.unlockSkill(skillId)
  }
}

const openLeaderboard = () => {
  leaderboardMapId.value = selectedMapId.value
  showLeaderboard.value = true
}

const formatTime = (seconds) => {
  if (!seconds) return '--:--'
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
}

const getMapName = (mapId) => {
  const names = { default: '默认城市', paris: '巴黎', hongkong: '香港', dubai: '迪拜', newyork: '纽约' }
  return names[mapId] || mapId
}

const formatDeadline = (timestamp) => {
  if (!timestamp) return ''
  const d = new Date(timestamp)
  return `${d.getMonth() + 1}/${d.getDate()} ${d.getHours()}:${d.getMinutes().toString().padStart(2, '0')}`
}

const saveCurrentRoute = () => {
  if (!gameEngine) return
  const routeName = prompt('请输入路线名称:', `路线_${Date.now()}`)
  if (routeName) {
    const routeEditor = gameEngine.routeEditor
    if (routeEditor) {
      routeEditor.createRoute(routeName)
      routeEditor.saveRoutes()
      editorRouteNames.value = routeEditor.getRouteNames()
      alert(`路线 "${routeName}" 已保存！`)
    }
  }
}

const loadEditorRoute = (routeName) => {
  if (!gameEngine) return
  const routeEditor = gameEngine.routeEditor
  if (routeEditor) {
    routeEditor.switchRoute(routeName)
    showRouteList.value = false
  }
}

const clearEditorRoute = () => {
  if (!gameEngine) return
  if (confirm('确定要清空当前路线吗？')) {
    const routeEditor = gameEngine.routeEditor
    if (routeEditor) {
      routeEditor.clear()
    }
  }
}

const exportCurrentRoute = () => {
  if (!gameEngine) return
  const routeEditor = gameEngine.routeEditor
  if (routeEditor) {
    const routeData = routeEditor.getRouteData()
    const jsonStr = JSON.stringify(routeData, null, 2)
    navigator.clipboard.writeText(jsonStr).then(() => {
      alert('路线数据已复制到剪贴板！')
    }).catch(() => {
      const blob = new Blob([jsonStr], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `route_${Date.now()}.json`
      a.click()
      URL.revokeObjectURL(url)
    })
  }
}

const importRoutePrompt = () => {
  const jsonStr = prompt('请粘贴路线JSON数据:')
  if (jsonStr && gameEngine) {
    try {
      const routeEditor = gameEngine.routeEditor
      if (routeEditor) {
        const routeName = prompt('请输入路线名称:', `导入路线_${Date.now()}`)
        if (routeName) {
          routeEditor.importRoute(jsonStr)
          routeEditor.saveRoutes()
          editorRouteNames.value = routeEditor.getRouteNames()
          alert('路线导入成功！')
        }
      }
    } catch (e) {
      alert('导入失败：JSON格式错误')
    }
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
  gap: 20px;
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

.momentum-bar {
  width: 80px;
  height: 8px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 4px;
  overflow: hidden;
  margin-top: 4px;
}

.momentum-fill {
  height: 100%;
  background: linear-gradient(90deg, #3498db, #e74c3c);
  border-radius: 4px;
  transition: width 0.2s;
}

.hud-left {
  position: absolute;
  top: 20px;
  left: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.hud-item.collectibles {
  display: flex;
  align-items: center;
  gap: 10px;
}

.hud-item.online-badge {
  background: rgba(46, 204, 113, 0.6);
  border-color: #2ecc71;
}

.hud-icon {
  font-size: 24px;
}

.free-roam-panel {
  position: absolute;
  top: 80px;
  left: 20px;
  background: rgba(155, 89, 182, 0.7);
  backdrop-filter: blur(10px);
  padding: 12px 16px;
  border-radius: 10px;
  border: 1px solid rgba(155, 89, 182, 0.5);
}

.roam-stat {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 6px;
  color: #fff;
  font-size: 13px;
}

.roam-stat:last-child {
  margin-bottom: 0;
}

.roam-label {
  color: rgba(255, 255, 255, 0.8);
  min-width: 80px;
}

.roam-bar {
  flex: 1;
  height: 8px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 4px;
  overflow: hidden;
}

.roam-fill {
  height: 100%;
  background: linear-gradient(90deg, #9b59b6, #e74c3c);
  border-radius: 4px;
  transition: width 0.3s;
}

.roam-value {
  color: #ffd700;
  font-weight: bold;
  min-width: 40px;
  text-align: right;
}

.roam-value.gold {
  color: #ffd700;
  text-shadow: 0 0 10px rgba(255, 215, 0, 0.5);
}

.race-position-panel {
  position: absolute;
  top: 140px;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(135deg, rgba(231, 76, 60, 0.85), rgba(192, 57, 43, 0.85));
  backdrop-filter: blur(15px);
  padding: 12px 30px;
  border-radius: 25px;
  color: #fff;
  border: 2px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 8px 32px rgba(231, 76, 60, 0.4);
  animation: racePositionPulse 2s ease-in-out infinite;
}

@keyframes racePositionPulse {
  0%, 100% {
    box-shadow: 0 8px 32px rgba(231, 76, 60, 0.4);
  }
  50% {
    box-shadow: 0 8px 48px rgba(231, 76, 60, 0.6);
  }
}

.race-position-content {
  display: flex;
  align-items: center;
  gap: 12px;
}

.race-position-label {
  font-size: 14px;
  opacity: 0.9;
}

.race-position-value {
  font-weight: bold;
}

.race-position-number {
  font-size: 32px;
  font-weight: 900;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
}

.race-position-total {
  font-size: 18px;
  opacity: 0.8;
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
  font-size: 12px;
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
  justify-content: center;
}

.key {
  display: inline-block;
  background: rgba(255, 255, 255, 0.2);
  padding: 3px 8px;
  border-radius: 4px;
  font-family: monospace;
  font-size: 11px;
  font-weight: bold;
}

.player-states {
  position: absolute;
  right: 20px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.state-badge {
  background: rgba(0, 0, 0, 0.5);
  color: rgba(255, 255, 255, 0.5);
  padding: 5px 12px;
  border-radius: 16px;
  font-size: 12px;
  transition: all 0.3s ease;
  border: 1px solid transparent;
}

.state-badge.active {
  background: rgba(52, 152, 219, 0.8);
  color: #fff;
  border-color: #3498db;
  box-shadow: 0 0 12px rgba(52, 152, 219, 0.5);
}

.state-badge.advanced.active {
  background: rgba(155, 89, 182, 0.8);
  border-color: #9b59b6;
  box-shadow: 0 0 12px rgba(155, 89, 182, 0.5);
}

.stamina-bar {
  position: absolute;
  bottom: 60px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.6);
  padding: 8px 16px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.stamina-label {
  color: rgba(255, 255, 255, 0.8);
  font-size: 12px;
}

.stamina-fill-container {
  width: 120px;
  height: 8px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 4px;
  overflow: hidden;
}

.stamina-fill {
  height: 100%;
  background: linear-gradient(90deg, #e74c3c, #2ecc71);
  border-radius: 4px;
  transition: width 0.1s;
}

.editor-hint {
  position: absolute;
  top: 80px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(155, 89, 182, 0.7);
  backdrop-filter: blur(10px);
  padding: 8px 16px;
  border-radius: 8px;
  color: #fff;
  font-size: 13px;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: center;
}

.editor-panel {
  position: absolute;
  bottom: 80px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(155, 89, 182, 0.85);
  backdrop-filter: blur(15px);
  padding: 16px 20px;
  border-radius: 12px;
  color: #fff;
  min-width: 400px;
  border: 1px solid rgba(155, 89, 182, 0.5);
}

.editor-title {
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 12px;
  text-align: center;
}

.editor-stats {
  display: flex;
  gap: 15px;
  justify-content: center;
  margin-bottom: 12px;
  flex-wrap: wrap;
  font-size: 13px;
}

.editor-stats span {
  background: rgba(255, 255, 255, 0.15);
  padding: 4px 10px;
  border-radius: 6px;
}

.editor-buttons {
  display: flex;
  gap: 8px;
  justify-content: center;
  flex-wrap: wrap;
}

.editor-btn {
  padding: 8px 14px;
  border: none;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.15);
  color: #fff;
  cursor: pointer;
  font-size: 13px;
  transition: all 0.2s;
  font-family: inherit;
}

.editor-btn:hover {
  background: rgba(255, 255, 255, 0.25);
  transform: translateY(-1px);
}

.editor-btn.danger {
  background: rgba(231, 76, 60, 0.6);
}

.editor-btn.danger:hover {
  background: rgba(231, 76, 60, 0.8);
}

.route-list {
  margin-top: 15px;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 8px;
  padding: 12px;
  max-height: 200px;
  overflow-y: auto;
}

.route-list-title {
  font-size: 14px;
  font-weight: bold;
  margin-bottom: 8px;
  color: rgba(255, 255, 255, 0.9);
}

.route-list-items {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.route-list-item {
  padding: 8px 12px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 13px;
}

.route-list-item:hover {
  background: rgba(255, 255, 255, 0.2);
}

.route-list-empty {
  text-align: center;
  color: rgba(255, 255, 255, 0.5);
  font-size: 13px;
  padding: 10px;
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
  max-height: 90vh;
  overflow-y: auto;
}

.menu-content.wide {
  max-width: 700px;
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
  margin-bottom: 25px;
}

.skill-points {
  font-size: 18px;
  color: #ffd700;
  margin-left: 15px;
}

.menu-buttons {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 20px;
}

.menu-buttons.horizontal {
  flex-direction: row;
  justify-content: center;
  gap: 15px;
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

.btn-accent {
  background: linear-gradient(135deg, #9b59b6, #8e44ad);
  color: #fff;
  box-shadow: 0 4px 15px rgba(155, 89, 182, 0.4);
}

.btn-accent:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(155, 89, 182, 0.6);
}

.btn-secondary {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.2);
}

.btn-weekly {
  background: linear-gradient(135deg, #e67e22, #d35400);
  color: #fff;
  box-shadow: 0 4px 15px rgba(230, 126, 34, 0.4);
}

.btn-weekly:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(230, 126, 34, 0.6);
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
  gap: 12px;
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

.map-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 15px;
  margin-bottom: 25px;
}

.map-card {
  border: 2px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
}

.map-card:hover {
  border-color: rgba(255, 255, 255, 0.3);
  transform: translateY(-2px);
}

.map-card.selected {
  border-color: #3498db;
  box-shadow: 0 0 20px rgba(52, 152, 219, 0.4);
}

.map-preview {
  height: 80px;
  width: 100%;
}

.map-default { background: linear-gradient(135deg, #87ceeb, #3a3a3a); }
.map-paris { background: linear-gradient(135deg, #c8b8a0, #e8d8c8); }
.map-hongkong { background: linear-gradient(135deg, #1a1a2e, #ff6b9d); }
.map-dubai { background: linear-gradient(135deg, #f5deb3, #c9a96e); }
.map-newyork { background: linear-gradient(135deg, #708090, #2ecc71); }

.map-name {
  padding: 10px;
  color: #fff;
  font-weight: bold;
  font-size: 14px;
}

.skill-branches {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-bottom: 25px;
}

.branch-title {
  color: rgba(255, 255, 255, 0.8);
  font-size: 16px;
  margin-bottom: 10px;
}

.skill-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.skill-item {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  padding: 8px 10px;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: left;
}

.skill-item.unlocked {
  border-color: #2ecc71;
  background: rgba(46, 204, 113, 0.1);
}

.skill-item.available {
  border-color: #f1c40f;
  background: rgba(241, 196, 15, 0.1);
}

.skill-item.available:hover {
  background: rgba(241, 196, 15, 0.2);
  transform: scale(1.02);
}

.skill-item.locked {
  opacity: 0.5;
  cursor: not-allowed;
}

.skill-icon {
  font-size: 18px;
  margin-right: 6px;
}

.skill-name {
  color: #fff;
  font-weight: bold;
  font-size: 13px;
}

.skill-level {
  color: #f1c40f;
  font-size: 11px;
  margin-left: 6px;
}

.skill-desc {
  display: block;
  color: rgba(255, 255, 255, 0.6);
  font-size: 11px;
  margin-top: 3px;
}

.leaderboard-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
  flex-wrap: wrap;
  justify-content: center;
}

.tab-btn {
  padding: 8px 16px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.05);
  color: rgba(255, 255, 255, 0.7);
  cursor: pointer;
  font-size: 13px;
  font-family: inherit;
  transition: all 0.2s;
}

.tab-btn.active {
  background: rgba(52, 152, 219, 0.3);
  border-color: #3498db;
  color: #fff;
}

.leaderboard-list {
  margin-bottom: 20px;
}

.leaderboard-header {
  display: grid;
  grid-template-columns: 60px 1fr 80px 80px 50px;
  gap: 10px;
  padding: 10px;
  color: rgba(255, 255, 255, 0.5);
  font-size: 12px;
  text-transform: uppercase;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.leaderboard-row {
  display: grid;
  grid-template-columns: 60px 1fr 80px 80px 50px;
  gap: 10px;
  padding: 10px;
  color: rgba(255, 255, 255, 0.8);
  font-size: 14px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.rank {
  font-weight: bold;
}

.rank-1 { color: #ffd700; }
.rank-2 { color: #c0c0c0; }
.rank-3 { color: #cd7f32; }

.leaderboard-empty {
  color: rgba(255, 255, 255, 0.5);
  padding: 30px;
  font-size: 14px;
}

.race-desc {
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 20px;
}

.race-settings {
  margin-bottom: 20px;
}

.race-option {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 15px;
}

.race-count-btns {
  display: flex;
  gap: 8px;
}

.count-btn {
  padding: 8px 20px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.05);
  color: rgba(255, 255, 255, 0.7);
  cursor: pointer;
  font-family: inherit;
  font-size: 14px;
  transition: all 0.2s;
}

.count-btn.active {
  background: rgba(52, 152, 219, 0.3);
  border-color: #3498db;
  color: #fff;
}

.weekly-info {
  background: linear-gradient(135deg, rgba(230, 126, 34, 0.15), rgba(211, 84, 0, 0.15));
  border: 1px solid rgba(230, 126, 34, 0.4);
  border-radius: 16px;
  padding: 25px;
  margin-bottom: 20px;
  text-align: left;
}

.weekly-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.weekly-badge {
  background: linear-gradient(135deg, #e67e22, #d35400);
  padding: 6px 16px;
  border-radius: 20px;
  font-weight: bold;
  font-size: 12px;
  letter-spacing: 2px;
  box-shadow: 0 4px 15px rgba(230, 126, 34, 0.4);
}

.weekly-countdown {
  color: #ffd700;
  font-weight: bold;
  font-size: 13px;
  text-shadow: 0 0 10px rgba(255, 215, 0, 0.5);
}

.weekly-details {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 15px;
}

.weekly-detail-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 15px;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 8px;
}

.detail-icon {
  font-size: 20px;
  width: 30px;
  text-align: center;
}

.detail-label {
  color: rgba(255, 255, 255, 0.6);
  font-size: 13px;
  min-width: 70px;
}

.detail-value {
  color: rgba(255, 255, 255, 0.95);
  font-size: 14px;
  font-weight: 500;
}

.weekly-status {
  text-align: center;
  padding: 10px;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 8px;
  font-weight: bold;
  font-size: 14px;
  margin-bottom: 15px;
}

.weekly-status.completed {
  color: #2ecc71;
  background: rgba(46, 204, 113, 0.15);
}

.weekly-best {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 15px;
  background: linear-gradient(90deg, rgba(241, 196, 15, 0.15), rgba(243, 156, 18, 0.15));
  border-radius: 8px;
  margin-bottom: 15px;
}

.best-label {
  color: rgba(255, 255, 255, 0.7);
  font-size: 13px;
}

.best-score {
  color: #ffd700;
  font-size: 20px;
  font-weight: bold;
  text-shadow: 0 0 10px rgba(255, 215, 0, 0.5);
}

.weekly-reward {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px;
  background: linear-gradient(135deg, rgba(155, 89, 182, 0.15), rgba(142, 68, 173, 0.15));
  border-radius: 10px;
  border: 1px solid rgba(155, 89, 182, 0.3);
  margin-bottom: 20px;
}

.reward-icon {
  font-size: 36px;
}

.reward-title {
  color: #fff;
  font-weight: bold;
  font-size: 14px;
  margin-bottom: 4px;
}

.reward-desc {
  color: rgba(255, 255, 255, 0.6);
  font-size: 12px;
  line-height: 1.4;
}

.weekly-leaderboard {
  background: rgba(0, 0, 0, 0.2);
  border-radius: 10px;
  padding: 15px;
}

.leaderboard-subtitle {
  color: rgba(255, 255, 255, 0.9);
  font-size: 14px;
  margin-bottom: 10px;
  text-align: center;
}

.leaderboard-mini {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.leaderboard-mini-row {
  display: grid;
  grid-template-columns: 40px 1fr 70px 70px;
  gap: 8px;
  padding: 8px 10px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 6px;
  font-size: 13px;
  align-items: center;
}

.mini-rank {
  font-weight: bold;
  text-align: center;
}

.mini-rank.rank-1 { color: #ffd700; }
.mini-rank.rank-2 { color: #bdc3c7; }
.mini-rank.rank-3 { color: #cd7f32; }

.mini-name {
  color: rgba(255, 255, 255, 0.85);
}

.mini-time {
  color: rgba(255, 255, 255, 0.7);
  text-align: right;
}

.mini-score {
  color: #ffd700;
  text-align: right;
  font-weight: 500;
}

.race-results {
  margin-bottom: 20px;
}

.race-result-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  color: rgba(255, 255, 255, 0.8);
  font-size: 14px;
}

.race-result-row.is-player {
  background: rgba(52, 152, 219, 0.2);
  border-radius: 6px;
  border: 1px solid rgba(52, 152, 219, 0.3);
}

.race-rank {
  font-weight: bold;
  min-width: 30px;
}

.race-name {
  flex: 1;
}

.race-score {
  min-width: 60px;
  text-align: right;
}

.race-time {
  min-width: 60px;
  text-align: right;
}

.race-grade {
  min-width: 30px;
  text-align: center;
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
  from { transform: scale(0.5); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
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

.score-row.penalty {
  color: #e74c3c;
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
