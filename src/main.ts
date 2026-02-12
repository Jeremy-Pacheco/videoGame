import './style.css'
import { Game } from './models/Game'

const canvas = document.querySelector('canvas')!

// Configurar tamaño del canvas a pantalla completa
function resizeCanvas(): void {
  canvas.width = window.innerWidth
  canvas.height = window.innerHeight
}

resizeCanvas()
window.addEventListener('resize', resizeCanvas)

// Crear instancia del juego
const game = new Game(canvas)

// Game loop
function gameLoop(timestamp: number): void {
  game.update(timestamp)
  game.draw()
  requestAnimationFrame(gameLoop)
}

requestAnimationFrame(gameLoop)
