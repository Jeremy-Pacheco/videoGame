export class Projectile {
  x: number
  y: number
  size: number
  color: string
  speed: number
  damage: number
  directionX: number
  directionY: number
  lifetime: number
  maxLifetime: number

  constructor(x: number, y: number, targetX: number, targetY: number, damage: number = 10) {
    this.x = x
    this.y = y
    this.size = 8
    this.color = '#ffeb3b'
    this.speed = 8
    this.damage = damage
    this.maxLifetime = 2000 // 2 segundos
    this.lifetime = 0

    // Calcular dirección hacia el objetivo
    const dx = targetX - x
    const dy = targetY - y
    const distance = Math.sqrt(dx * dx + dy * dy)

    if (distance > 0) {
      this.directionX = dx / distance
      this.directionY = dy / distance
    } else {
      // Dirección aleatoria si no hay objetivo
      const angle = Math.random() * Math.PI * 2
      this.directionX = Math.cos(angle)
      this.directionY = Math.sin(angle)
    }
  }

  update(deltaTime: number): void {
    this.x += this.directionX * this.speed
    this.y += this.directionY * this.speed
    this.lifetime += deltaTime
  }

  draw(ctx: CanvasRenderingContext2D): void {
    // Brillo exterior
    ctx.fillStyle = 'rgba(255, 235, 59, 0.3)'
    ctx.beginPath()
    ctx.arc(this.x, this.y, this.size * 1.5, 0, Math.PI * 2)
    ctx.fill()

    // Proyectil principal
    ctx.fillStyle = this.color
    ctx.beginPath()
    ctx.arc(this.x, this.y, this.size / 2, 0, Math.PI * 2)
    ctx.fill()

    // Centro brillante
    ctx.fillStyle = '#fff'
    ctx.beginPath()
    ctx.arc(this.x, this.y, this.size / 4, 0, Math.PI * 2)
    ctx.fill()
  }

  get isExpired(): boolean {
    return this.lifetime >= this.maxLifetime
  }

  isOutOfBounds(canvasWidth: number, canvasHeight: number): boolean {
    return (
      this.x < -50 ||
      this.x > canvasWidth + 50 ||
      this.y < -50 ||
      this.y > canvasHeight + 50
    )
  }

  collidesWith(x: number, y: number, radius: number): boolean {
    const dx = this.x - x
    const dy = this.y - y
    const distance = Math.sqrt(dx * dx + dy * dy)
    return distance < this.size / 2 + radius
  }
}
