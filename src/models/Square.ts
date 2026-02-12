export class Square {
  x: number;
  y: number;
  size: number;
  color: string;

  constructor(x: number, y: number, size: number, color: string = '#ff0000') {
    this.x = x;
    this.y = y;
    this.size = size;
    this.color = color;
  }

  draw(ctx: CanvasRenderingContext2D): void {
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x, this.y, this.size, this.size);
  }

  update(dx: number = 0, dy: number = 0): void {
    this.x += dx;
    this.y += dy;
  }
}
