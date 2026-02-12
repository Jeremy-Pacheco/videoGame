export class Enemy {
  x: number
  y: number
  size: number
  color: string
  speed: number
  health: number
  maxHealth: number
  damage: number
  experienceValue: number
  private lastDamageTime: number = 0
  private damageCooldown: number = 500 // ms entre daños

  constructor(x: number, y: number, level: number = 1) {
    this.x = x
    this.y = y
    this.size = 20 + Math.random() * 10
    this.color = this.getColorByLevel(level)
    this.speed = 1 + Math.random() * 0.5 + level * 0.1
    this.maxHealth = 20 + level * 10
    this.health = this.maxHealth
    this.damage = 5 + level * 2
    this.experienceValue = 10 + level * 5
  }

  private getColorByLevel(level: number): string {
    const colors = ['#8b0000', '#a52a2a', '#b22222', '#dc143c', '#ff0000']
    return colors[Math.min(level - 1, colors.length - 1)]
  }

  update(playerX: number, playerY: number): void {
    // Perseguir al jugador
    const dx = playerX - this.x
    const dy = playerY - this.y
    const distance = Math.sqrt(dx * dx + dy * dy)

    if (distance > 0) {
      this.x += (dx / distance) * this.speed
      this.y += (dy / distance) * this.speed
    }
  }

  draw(ctx: CanvasRenderingContext2D): void {
    // Cuerpo del enemigo
    ctx.fillStyle = this.color
    ctx.beginPath()
    ctx.arc(this.x, this.y, this.size / 2, 0, Math.PI * 2)
    ctx.fill()

    // Ojos malvados
    ctx.fillStyle = '#fff'
    const eyeOffset = this.size / 6
    ctx.beginPath()
    ctx.arc(this.x - eyeOffset, this.y - eyeOffset, 3, 0, Math.PI * 2)
    ctx.arc(this.x + eyeOffset, this.y - eyeOffset, 3, 0, Math.PI * 2)
    ctx.fill()

    // Pupilas
    ctx.fillStyle = '#000'
    ctx.beginPath()
    ctx.arc(this.x - eyeOffset, this.y - eyeOffset, 1.5, 0, Math.PI * 2)
    ctx.arc(this.x + eyeOffset, this.y - eyeOffset, 1.5, 0, Math.PI * 2)
    ctx.fill()

    // Barra de vida
    if (this.health < this.maxHealth) {
      const barWidth = this.size
      const barHeight = 4
      const barX = this.x - barWidth / 2
      const barY = this.y - this.size / 2 - 10

      ctx.fillStyle = '#333'
      ctx.fillRect(barX, barY, barWidth, barHeight)

      const healthPercent = this.health / this.maxHealth
      ctx.fillStyle = '#f44336'
      ctx.fillRect(barX, barY, barWidth * healthPercent, barHeight)
    }
  }

  takeDamage(amount: number): void {
    this.health -= amount
  }

  canDamagePlayer(): boolean {
    const now = Date.now()
    if (now - this.lastDamageTime > this.damageCooldown) {
      this.lastDamageTime = now
      return true
    }
    return false
  }

  get isAlive(): boolean {
    return this.health > 0
  }

  get centerX(): number {
    return this.x
  }

  get centerY(): number {
    return this.y
  }

  collidesWith(x: number, y: number, radius: number): boolean {
    const dx = this.x - x
    const dy = this.y - y
    const distance = Math.sqrt(dx * dx + dy * dy)
    return distance < this.size / 2 + radius
  }
}
