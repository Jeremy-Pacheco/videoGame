import { Player } from './Player'
import { Enemy } from './Enemy'
import { Projectile } from './Projectile'
import { ExperienceOrb } from './ExperienceOrb'

export class Game {
  private canvas: HTMLCanvasElement
  private ctx: CanvasRenderingContext2D
  private player: Player
  private enemies: Enemy[] = []
  private projectiles: Projectile[] = []
  private experienceOrbs: ExperienceOrb[] = []

  private lastTime: number = 0
  private enemySpawnTimer: number = 0
  private enemySpawnInterval: number = 2000 // ms
  private projectileTimer: number = 0
  private projectileInterval: number = 500 // ms

  private gameTime: number = 0
  private score: number = 0
  private isGameOver: boolean = false
  private isPaused: boolean = false

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas
    this.ctx = canvas.getContext('2d')!
    this.player = new Player(canvas.width / 2, canvas.height / 2)

    this.setupPauseControl()
  }

  private setupPauseControl(): void {
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' || e.key === 'p') {
        this.isPaused = !this.isPaused
      }
      if (e.key === 'r' && this.isGameOver) {
        this.restart()
      }
    })
  }

  private restart(): void {
    this.player = new Player(this.canvas.width / 2, this.canvas.height / 2)
    this.enemies = []
    this.projectiles = []
    this.experienceOrbs = []
    this.gameTime = 0
    this.score = 0
    this.isGameOver = false
    this.enemySpawnInterval = 2000
  }

  update(timestamp: number): void {
    const deltaTime = timestamp - this.lastTime
    this.lastTime = timestamp

    if (this.isPaused || this.isGameOver) return

    this.gameTime += deltaTime

    // Actualizar jugador
    this.player.update(this.canvas.width, this.canvas.height)

    // Spawn de enemigos
    this.enemySpawnTimer += deltaTime
    if (this.enemySpawnTimer >= this.enemySpawnInterval) {
      this.spawnEnemy()
      this.enemySpawnTimer = 0
      // Aumentar dificultad con el tiempo
      this.enemySpawnInterval = Math.max(500, 2000 - this.gameTime / 100)
    }

    // Disparo automático
    this.projectileTimer += deltaTime
    if (this.projectileTimer >= this.projectileInterval) {
      this.shootProjectile()
      this.projectileTimer = 0
    }

    // Actualizar enemigos
    this.enemies.forEach((enemy) => {
      enemy.update(this.player.centerX, this.player.centerY)

      // Colisión con jugador
      if (enemy.collidesWith(this.player.centerX, this.player.centerY, this.player.size / 2)) {
        if (enemy.canDamagePlayer()) {
          this.player.takeDamage(enemy.damage)
        }
      }
    })

    // Actualizar proyectiles
    this.projectiles.forEach((projectile) => {
      projectile.update(deltaTime)
    })

    // Colisión proyectiles-enemigos
    this.projectiles.forEach((projectile) => {
      this.enemies.forEach((enemy) => {
        if (enemy.isAlive && projectile.collidesWith(enemy.centerX, enemy.centerY, enemy.size / 2)) {
          enemy.takeDamage(projectile.damage)
          projectile.lifetime = projectile.maxLifetime // Marcar para eliminar

          if (!enemy.isAlive) {
            this.score += 10
            this.experienceOrbs.push(new ExperienceOrb(enemy.x, enemy.y, enemy.experienceValue))
          }
        }
      })
    })

    // Actualizar orbes de experiencia
    this.experienceOrbs.forEach((orb) => {
      orb.update(this.player.centerX, this.player.centerY)

      // Recoger orbe
      if (orb.collidesWith(this.player.centerX, this.player.centerY, this.player.size / 2)) {
        this.player.addExperience(orb.value)
        orb.value = 0 // Marcar para eliminar
      }
    })

    // Limpiar entidades
    this.enemies = this.enemies.filter((e) => e.isAlive)
    this.projectiles = this.projectiles.filter(
      (p) => !p.isExpired && !p.isOutOfBounds(this.canvas.width, this.canvas.height)
    )
    this.experienceOrbs = this.experienceOrbs.filter((o) => o.value > 0)

    // Game Over
    if (!this.player.isAlive) {
      this.isGameOver = true
    }
  }

  private spawnEnemy(): void {
    // Spawn en los bordes del canvas
    const side = Math.floor(Math.random() * 4)
    let x: number, y: number

    switch (side) {
      case 0: // Arriba
        x = Math.random() * this.canvas.width
        y = -30
        break
      case 1: // Derecha
        x = this.canvas.width + 30
        y = Math.random() * this.canvas.height
        break
      case 2: // Abajo
        x = Math.random() * this.canvas.width
        y = this.canvas.height + 30
        break
      default: // Izquierda
        x = -30
        y = Math.random() * this.canvas.height
    }

    const level = Math.floor(this.gameTime / 30000) + 1 // Subir nivel cada 30s
    this.enemies.push(new Enemy(x, y, level))
  }

  private shootProjectile(): void {
    // Encontrar el enemigo más cercano
    let nearestEnemy: Enemy | null = null
    let nearestDistance = Infinity

    for (const enemy of this.enemies) {
      const dx = enemy.x - this.player.centerX
      const dy = enemy.y - this.player.centerY
      const distance = Math.sqrt(dx * dx + dy * dy)

      if (distance < nearestDistance) {
        nearestDistance = distance
        nearestEnemy = enemy
      }
    }

    if (nearestEnemy) {
      const damage = 10 + this.player.level * 2
      this.projectiles.push(
        new Projectile(
          this.player.centerX,
          this.player.centerY,
          (nearestEnemy as Enemy).x,
          (nearestEnemy as Enemy).y,
          damage
        )
      )
    }
  }

  draw(): void {
    // Fondo
    this.ctx.fillStyle = '#1a1a2e'
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height)

    // Grid de fondo
    this.drawGrid()

    // Dibujar orbes de experiencia
    this.experienceOrbs.forEach((orb) => orb.draw(this.ctx))

    // Dibujar proyectiles
    this.projectiles.forEach((projectile) => projectile.draw(this.ctx))

    // Dibujar enemigos
    this.enemies.forEach((enemy) => enemy.draw(this.ctx))

    // Dibujar jugador
    this.player.draw(this.ctx)

    // UI
    this.drawUI()

    // Pantalla de pausa
    if (this.isPaused) {
      this.drawPauseScreen()
    }

    // Pantalla de Game Over
    if (this.isGameOver) {
      this.drawGameOverScreen()
    }
  }

  private drawGrid(): void {
    const gridSize = 50
    this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)'
    this.ctx.lineWidth = 1

    for (let x = 0; x < this.canvas.width; x += gridSize) {
      this.ctx.beginPath()
      this.ctx.moveTo(x, 0)
      this.ctx.lineTo(x, this.canvas.height)
      this.ctx.stroke()
    }

    for (let y = 0; y < this.canvas.height; y += gridSize) {
      this.ctx.beginPath()
      this.ctx.moveTo(0, y)
      this.ctx.lineTo(this.canvas.width, y)
      this.ctx.stroke()
    }
  }

  private drawUI(): void {
    const ctx = this.ctx

    // Panel superior
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)'
    ctx.fillRect(10, 10, 250, 100)

    ctx.fillStyle = '#fff'
    ctx.font = '16px Arial'
    ctx.fillText(`Nivel: ${this.player.level}`, 20, 35)
    ctx.fillText(`Puntuación: ${this.score}`, 20, 55)
    ctx.fillText(`Tiempo: ${Math.floor(this.gameTime / 1000)}s`, 20, 75)
    ctx.fillText(`Enemigos: ${this.enemies.length}`, 20, 95)

    // Barra de experiencia
    const expBarWidth = 200
    const expBarHeight = 20
    const expBarX = this.canvas.width / 2 - expBarWidth / 2
    const expBarY = this.canvas.height - 40

    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)'
    ctx.fillRect(expBarX - 5, expBarY - 5, expBarWidth + 10, expBarHeight + 10)

    ctx.fillStyle = '#333'
    ctx.fillRect(expBarX, expBarY, expBarWidth, expBarHeight)

    const expPercent = this.player.experience / this.player.experienceToNextLevel
    ctx.fillStyle = '#9c27b0'
    ctx.fillRect(expBarX, expBarY, expBarWidth * expPercent, expBarHeight)

    ctx.fillStyle = '#fff'
    ctx.font = '12px Arial'
    ctx.textAlign = 'center'
    ctx.fillText(
      `EXP: ${this.player.experience}/${this.player.experienceToNextLevel}`,
      this.canvas.width / 2,
      expBarY + 15
    )
    ctx.textAlign = 'left'

    // Controles
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)'
    ctx.font = '12px Arial'
    ctx.fillText('WASD/Flechas: Mover | P/ESC: Pausar', 10, this.canvas.height - 10)
  }

  private drawPauseScreen(): void {
    const ctx = this.ctx

    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)'
    ctx.fillRect(0, 0, this.canvas.width, this.canvas.height)

    ctx.fillStyle = '#fff'
    ctx.font = '48px Arial'
    ctx.textAlign = 'center'
    ctx.fillText('PAUSADO', this.canvas.width / 2, this.canvas.height / 2)
    ctx.font = '24px Arial'
    ctx.fillText('Presiona P o ESC para continuar', this.canvas.width / 2, this.canvas.height / 2 + 50)
    ctx.textAlign = 'left'
  }

  private drawGameOverScreen(): void {
    const ctx = this.ctx

    ctx.fillStyle = 'rgba(0, 0, 0, 0.8)'
    ctx.fillRect(0, 0, this.canvas.width, this.canvas.height)

    ctx.fillStyle = '#f44336'
    ctx.font = '64px Arial'
    ctx.textAlign = 'center'
    ctx.fillText('GAME OVER', this.canvas.width / 2, this.canvas.height / 2 - 50)

    ctx.fillStyle = '#fff'
    ctx.font = '32px Arial'
    ctx.fillText(`Puntuación Final: ${this.score}`, this.canvas.width / 2, this.canvas.height / 2 + 20)
    ctx.fillText(`Nivel Alcanzado: ${this.player.level}`, this.canvas.width / 2, this.canvas.height / 2 + 60)
    ctx.fillText(`Tiempo: ${Math.floor(this.gameTime / 1000)}s`, this.canvas.width / 2, this.canvas.height / 2 + 100)

    ctx.font = '24px Arial'
    ctx.fillStyle = '#4caf50'
    ctx.fillText('Presiona R para reiniciar', this.canvas.width / 2, this.canvas.height / 2 + 160)
    ctx.textAlign = 'left'
  }
}
