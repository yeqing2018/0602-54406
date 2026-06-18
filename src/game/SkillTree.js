export class SkillTree {
  constructor() {
    this.skillPoints = 0
    this.unlockedSkills = new Set()
    this.skillLevels = {}
    this.defineSkills()
  }

  defineSkills() {
    this.skills = {
      sprintBoost: {
        id: 'sprintBoost',
        name: 'Sprint Boost',
        description: 'Increase base speed',
        maxLevel: 3,
        icon: '🏃',
        branch: 'movement',
        requires: [],
        effect: (level) => ({ speedBonus: level * 0.15 })
      },
      jumpForce: {
        id: 'jumpForce',
        name: 'Jump Force',
        description: 'Increase jump height',
        maxLevel: 3,
        icon: '⬆',
        branch: 'movement',
        requires: [],
        effect: (level) => ({ jumpForceBonus: level * 0.8 })
      },
      doubleJump: {
        id: 'doubleJump',
        name: 'Double Jump',
        description: 'Unlock double jump in mid-air',
        maxLevel: 1,
        icon: '🕊',
        branch: 'movement',
        requires: ['jumpForce'],
        effect: (level) => ({ canDoubleJump: level > 0 })
      },
      airControl: {
        id: 'airControl',
        name: 'Air Control',
        description: 'Better air movement control',
        maxLevel: 3,
        icon: '🌀',
        branch: 'movement',
        requires: ['jumpForce'],
        effect: (level) => ({ airControlBonus: level * 0.15 })
      },
      slide: {
        id: 'slide',
        name: 'Slide',
        description: 'Slide under obstacles',
        maxLevel: 2,
        icon: '🛷',
        branch: 'movement',
        requires: ['sprintBoost'],
        effect: (level) => ({ slideDistance: 1 + level * 0.5, slideSpeedBonus: level * 0.2 })
      },
      rollMastery: {
        id: 'rollMastery',
        name: 'Roll Mastery',
        description: 'Longer rolls, less recovery time',
        maxLevel: 3,
        icon: '🔄',
        branch: 'acrobatics',
        requires: [],
        effect: (level) => ({ rollSpeedBonus: level * 0.2, rollDurationBonus: level * 0.1 })
      },
      landingRoll: {
        id: 'landingRoll',
        name: 'Landing Roll',
        description: 'Auto landing roll from heights',
        maxLevel: 2,
        icon: '💨',
        branch: 'acrobatics',
        requires: ['rollMastery'],
        effect: (level) => ({ fallDamageReduction: level * 0.3 })
      },
      wallRun: {
        id: 'wallRun',
        name: 'Wall Run',
        description: 'Run along walls for longer durations',
        maxLevel: 3,
        icon: '🧱',
        branch: 'acrobatics',
        requires: [],
        effect: (level) => ({ wallRunDuration: 0.5 + level * 0.5 })
      },
      speedDescent: {
        id: 'speedDescent',
        name: 'Speed Descent',
        description: 'Faster wall descent',
        maxLevel: 2,
        icon: '⬇',
        branch: 'acrobatics',
        requires: ['wallRun'],
        effect: (level) => ({ descentSpeed: 8 + level * 4 })
      },
      balance: {
        id: 'balance',
        name: 'Balance',
        description: 'Better precision on narrow surfaces',
        maxLevel: 2,
        icon: '⚖',
        branch: 'acrobatics',
        requires: ['landingRoll'],
        effect: (level) => ({ balanceBonus: level * 0.25, narrowSurfaceSpeed: level * 0.15 })
      },
      kongVault: {
        id: 'kongVault',
        name: 'Kong Vault',
        description: 'Vault over obstacles while maintaining speed',
        maxLevel: 2,
        icon: '🦘',
        branch: 'advanced',
        requires: ['sprintBoost', 'rollMastery'],
        effect: (level) => ({ vaultSpeedBonus: level * 0.3 })
      },
      catLeap: {
        id: 'catLeap',
        name: 'Cat Leap',
        description: 'Grab distant edges',
        maxLevel: 2,
        icon: '🐱',
        branch: 'advanced',
        requires: ['jumpForce', 'airControl'],
        effect: (level) => ({ catLeapRange: 1 + level * 0.5 })
      },
      precisionJump: {
        id: 'precisionJump',
        name: 'Precision Jump',
        description: 'Precise landings on small targets',
        maxLevel: 2,
        icon: '🎯',
        branch: 'advanced',
        requires: ['doubleJump'],
        effect: (level) => ({ precisionBonus: level * 0.2 })
      },
      wallRunJumpBoost: {
        id: 'wallRunJumpBoost',
        name: 'Wall Run Jump Boost',
        description: 'Stronger jump off walls during wall run',
        maxLevel: 2,
        icon: '🚀',
        branch: 'advanced',
        requires: ['wallRun'],
        effect: (level) => ({ wallRunJumpBonus: level * 0.35 })
      },
      catGrabStamina: {
        id: 'catGrabStamina',
        name: 'Cat Grab Stamina',
        description: 'Hold ledges longer',
        maxLevel: 2,
        icon: '💪',
        branch: 'advanced',
        requires: ['catLeap'],
        effect: (level) => ({ ledgeHangDuration: 2 + level * 2 })
      },
      flowState: {
        id: 'flowState',
        name: 'Flow State',
        description: 'Speed increases with combos',
        maxLevel: 3,
        icon: '⚡',
        branch: 'combo',
        requires: ['kongVault', 'wallRun'],
        effect: (level) => ({ flowSpeedBonus: level * 0.1 })
      },
      comboMaster: {
        id: 'comboMaster',
        name: 'Combo Master',
        description: 'Combo score multiplier',
        maxLevel: 2,
        icon: '🔥',
        branch: 'combo',
        requires: ['flowState'],
        effect: (level) => ({ comboScoreMultiplier: 1 + level * 0.25 })
      },
      chainVault: {
        id: 'chainVault',
        name: 'Chain Vault',
        description: 'Chain multiple vaults together',
        maxLevel: 1,
        icon: '🔗',
        branch: 'combo',
        requires: ['kongVault', 'flowState'],
        effect: (level) => ({ canChainVault: level > 0 })
      },
      momentumKeeper: {
        id: 'momentumKeeper',
        name: 'Momentum Keeper',
        description: 'Maintain speed through actions',
        maxLevel: 2,
        icon: '🌀',
        branch: 'combo',
        requires: ['flowState'],
        effect: (level) => ({ momentumRetention: level * 0.2 })
      },
      aerialist: {
        id: 'aerialist',
        name: 'Aerialist',
        description: 'Enhanced air combos',
        maxLevel: 2,
        icon: '🦅',
        branch: 'combo',
        requires: ['airControl', 'comboMaster'],
        effect: (level) => ({ airComboBonus: level * 0.3 })
      }
    }
  }

  canUnlock(skillId) {
    const skill = this.skills[skillId]
    if (!skill) return false
    if (this.unlockedSkills.has(skillId) && this.getSkillLevel(skillId) >= skill.maxLevel) return false
    if (this.skillPoints <= 0) return false
    for (const req of skill.requires) {
      if (!this.unlockedSkills.has(req)) return false
    }
    return true
  }

  unlock(skillId) {
    if (!this.canUnlock(skillId)) return false
    this.skillPoints--
    if (!this.unlockedSkills.has(skillId)) {
      this.unlockedSkills.add(skillId)
      this.skillLevels[skillId] = 1
    } else {
      this.skillLevels[skillId]++
    }
    return true
  }

  getSkillLevel(skillId) {
    return this.skillLevels[skillId] || 0
  }

  getSkillCost(skillId) {
    return 1
  }

  getEffects() {
    const effects = {}
    for (const skillId of this.unlockedSkills) {
      const skill = this.skills[skillId]
      const level = this.getSkillLevel(skillId)
      const effect = skill.effect(level)
      Object.assign(effects, effect)
    }
    return effects
  }

  getTotalEffects() {
    const effects = {}
    for (const skillId of this.unlockedSkills) {
      const skill = this.skills[skillId]
      const level = this.getSkillLevel(skillId)
      const effect = skill.effect(level)
      for (const [key, value] of Object.entries(effect)) {
        if (typeof value === 'number' && typeof effects[key] === 'number') {
          effects[key] += value
        } else {
          effects[key] = value
        }
      }
    }
    return effects
  }

  addSkillPoints(count) {
    this.skillPoints += count
  }

  getState() {
    return {
      skillPoints: this.skillPoints,
      unlockedSkills: [...this.unlockedSkills],
      skillLevels: { ...this.skillLevels },
      effects: this.getEffects()
    }
  }

  resetBranch(branchName) {
    const branchSkillIds = Object.values(this.skills)
      .filter(s => s.branch === branchName)
      .map(s => s.id)
    let refund = 0
    for (const skillId of branchSkillIds) {
      if (this.unlockedSkills.has(skillId)) {
        refund += this.getSkillLevel(skillId)
        this.unlockedSkills.delete(skillId)
        delete this.skillLevels[skillId]
      }
    }
    this.skillPoints += refund
  }

  getBranchSkills(branchName) {
    return Object.values(this.skills).filter(s => s.branch === branchName)
  }
}
