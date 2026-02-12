# 🎮 Vampire Survivors Clone

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

Un juego de acción y supervivencia inspirado en Vampire Survivors, desarrollado con TypeScript, Canvas API y Vite.

## 🌟 Características

- **Movimiento fluido**: Controla a tu personaje con WASD o las flechas del teclado
- **Disparo automático**: Los proyectiles se lanzan automáticamente hacia el enemigo más cercano
- **Sistema de enemigos**: Los enemigos aparecen desde los bordes y persiguen al jugador
- **Sistema de experiencia**: Recoge orbes de experiencia para subir de nivel
- **Progresión**: El jugador mejora su velocidad y vida al subir de nivel
- **Dificultad creciente**: Los enemigos aparecen más rápido y son más fuertes con el tiempo
- **Interfaz informativa**: Muestra nivel, puntuación, tiempo, enemigos y barras de vida/experiencia
- **Sistema de pausa**: Pausa el juego en cualquier momento
- **Game Over**: Reinicia el juego después de perder

## 🕹️ Controles

| Acción | Teclas |
|--------|--------|
| Movimiento | `WASD` o `Flechas` |
| Pausar | `P` o `ESC` |
| Reiniciar (tras Game Over) | `R` |

## 🚀 Instalación

```bash
# Instalar dependencias
pnpm install

# Iniciar servidor de desarrollo
pnpm dev

# Compilar para producción
pnpm build

# Vista previa de la compilación
pnpm preview
```

## 📁 Estructura del Proyecto

```
src/
├── main.ts                 # Punto de entrada y game loop
├── style.css              # Estilos globales
└── models/
    ├── Player.ts          # Clase del jugador
    ├── Enemy.ts           # Clase de enemigos
    ├── Projectile.ts      # Clase de proyectiles
    ├── ExperienceOrb.ts   # Clase de orbes de experiencia
    ├── Game.ts            # Lógica principal del juego
    └── Square.ts          # [Legacy] Clase de ejemplo
```

## 🎯 Mecánicas del Juego

### Jugador
- Vida inicial: 100 HP
- Velocidad base: 4
- Mejoras por nivel: +10 HP máxima, +0.2 velocidad
- Experiencia requerida aumenta un 50% por nivel

### Enemigos
- Aparecen desde los bordes del canvas
- Persiguen al jugador constantemente
- Dificultad aumenta cada 30 segundos
- Dejan orbes de experiencia al ser derrotados

### Proyectiles
- Disparo automático cada 500ms
- Apuntan al enemigo más cercano
- Daño escala con el nivel del jugador

### Sistema de Progresión
- Recoge orbes verdes para ganar experiencia
- Los orbes son atraídos al jugador en un rango de 100 unidades
- Sube de nivel para mejorar tus estadísticas

## 🛠️ Tecnologías

- **TypeScript**: Tipado estático para mayor robustez
- **Canvas API**: Renderizado 2D de alto rendimiento
- **Vite**: Build tool rápido y moderno
- **ESLint**: Linting y análisis de código

## 📝 Desarrollo

El juego utiliza:
- Patrón de clases orientado a objetos
- Game loop con `requestAnimationFrame`
- Detección de colisiones circular
- Canvas de pantalla completa responsive

## 🎨 Paleta de Colores

- Fondo: `#1a1a2e` (azul oscuro)
- Jugador: `#4a90d9` (azul)
- Enemigos: Tonos rojos (escalando con nivel)
- Proyectiles: `#ffeb3b` (amarillo)
- Experiencia: `#00e676` (verde)

## 📊 Próximas Mejoras

- [ ] Múltiples tipos de armas
- [ ] Power-ups y mejoras
- [ ] Sonidos y música
- [ ] Diferentes tipos de enemigos
- [ ] Sistema de oleadas/waves
- [ ] Tablero de puntuaciones
- [ ] Efectos de partículas
- [ ] Jefes (bosses)

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

<!-- import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
``` -->
