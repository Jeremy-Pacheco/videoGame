export class Player {
  x: number
  y: number
  size: number
  color: string
  speed: number
  health: number
  maxHealth: number
  level: number
  experience: number
  experienceToNextLevel: number

  // Control de movimiento
  private keys: { [key: string]: boolean } = {}

  constructor(x: number, y: number) {
    this.x = x
    this.y = y
    this.size = 30
    this.color = '#4a90d9'
    this.speed = 4
    this.health = 100
    this.maxHealth = 100
    this.level = 1
    this.experience = 0
    this.experienceToNextLevel = 100

    this.setupControls()
  }

  private setupControls(): void {
    window.addEventListener('keydown', (e) => {
      this.keys[e.key.toLowerCase()] = true
    })
    window.addEventListener('keyup', (e) => {
      this.keys[e.key.toLowerCase()] = false
    })
  }

  update(canvasWidth: number, canvasHeight: number): void {
    // Movimiento WASD
    if (this.keys['w'] || this.keys['arrowup']) {
      this.y -= this.speed
    }
    if (this.keys['s'] || this.keys['arrowdown']) {
      this.y += this.speed
    }
    if (this.keys['a'] || this.keys['arrowleft']) {
      this.x -= this.speed
    }
    if (this.keys['d'] || this.keys['arrowright']) {
      this.x += this.speed
    }

    // Límites del canvas
    this.x = Math.max(this.size / 2, Math.min(canvasWidth - this.size / 2, this.x))
    this.y = Math.max(this.size / 2, Math.min(canvasHeight - this.size / 2, this.y))
  }

  draw(ctx: CanvasRenderingContext2D): void {
    // Cuerpo del jugador
    ctx.fillStyle = this.color
    ctx.beginPath()
    ctx.arc(this.x, this.y, this.size / 2, 0, Math.PI * 2)
    ctx.fill()

    // Borde
    ctx.strokeStyle = '#2d5a87'
    ctx.lineWidth = 3
    ctx.stroke()

    // Barra de vida sobre el jugador
    const barWidth = 40
    const barHeight = 6
    const barX = this.x - barWidth / 2
    const barY = this.y - this.size / 2 - 15

    // Fondo de la barra
    ctx.fillStyle = '#333'
    ctx.fillRect(barX, barY, barWidth, barHeight)

    // Vida actual
    const healthPercent = this.health / this.maxHealth
    ctx.fillStyle = healthPercent > 0.5 ? '#4caf50' : healthPercent > 0.25 ? '#ff9800' : '#f44336'
    ctx.fillRect(barX, barY, barWidth * healthPercent, barHeight)
  }

  takeDamage(amount: number): void {
    this.health -= amount
    if (this.health < 0) this.health = 0
  }

  addExperience(amount: number): boolean {
    this.experience += amount
    if (this.experience >= this.experienceToNextLevel) {
      this.levelUp()
      return true
    }
    return false
  }

  private levelUp(): void {
    this.level++
    this.experience -= this.experienceToNextLevel
    this.experienceToNextLevel = Math.floor(this.experienceToNextLevel * 1.5)
    this.maxHealth += 10
    this.health = this.maxHealth
    this.speed += 0.2
  }

  get centerX(): number {
    return this.x
  }

  get centerY(): number {
    return this.y
  }

  get isAlive(): boolean {
    return this.health > 0
  }
}
