export class ExperienceOrb {
  x: number
  y: number
  size: number
  color: string
  value: number
  attractionRange: number
  speed: number
  private pulsePhase: number = 0

  constructor(x: number, y: number, value: number) {
    this.x = x
    this.y = y
    this.size = 10 + Math.min(value / 10, 10)
    this.color = '#00e676'
    this.value = value
    this.attractionRange = 100
    this.speed = 5
  }

  update(playerX: number, playerY: number): void {
    const dx = playerX - this.x
    const dy = playerY - this.y
    const distance = Math.sqrt(dx * dx + dy * dy)

    // Si está dentro del rango de atracción, moverse hacia el jugador
    if (distance < this.attractionRange && distance > 0) {
      const attractionStrength = 1 - distance / this.attractionRange
      this.x += (dx / distance) * this.speed * attractionStrength
      this.y += (dy / distance) * this.speed * attractionStrength
    }

    // Animación de pulso
    this.pulsePhase += 0.1
  }

  draw(ctx: CanvasRenderingContext2D): void {
    const pulse = 1 + Math.sin(this.pulsePhase) * 0.2
    const currentSize = this.size * pulse

    // Brillo exterior
    ctx.fillStyle = 'rgba(0, 230, 118, 0.2)'
    ctx.beginPath()
    ctx.arc(this.x, this.y, currentSize, 0, Math.PI * 2)
    ctx.fill()

    // Orbe principal
    ctx.fillStyle = this.color
    ctx.beginPath()
    ctx.arc(this.x, this.y, currentSize * 0.6, 0, Math.PI * 2)
    ctx.fill()

    // Centro brillante
    ctx.fillStyle = '#b9f6ca'
    ctx.beginPath()
    ctx.arc(this.x, this.y, currentSize * 0.3, 0, Math.PI * 2)
    ctx.fill()
  }

  collidesWith(x: number, y: number, radius: number): boolean {
    const dx = this.x - x
    const dy = this.y - y
    const distance = Math.sqrt(dx * dx + dy * dy)
    return distance < this.size / 2 + radius
  }
}
