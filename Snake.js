export default class Snake {
  constructor(startX, startY, length, cellSize) {
    this.cellSize = cellSize;
    this.dirX = 1;
    this.dirY = 0;

    // Flat array: [x0, y0, x1, y1, ...]
    this.body = [];

    for (let i = 0; i < length; i++) {
      this.body.push(startX - i, startY);
    }
  }

  setDirection(dx, dy) {
    // prevent reverse direction
    if (dx === -this.dirX && dy === -this.dirY) return;
    this.dirX = dx;
    this.dirY = dy;
  }

  move(grow = false) {
    const headX = this.body[0] + this.dirX;
    const headY = this.body[1] + this.dirY;

    // add new head
    this.body.unshift(headX, headY);

    // remove tail unless growing
    if (!grow) {
      this.body.pop();
      this.body.pop();
    }
  }

  render(ctx) {
    const radius = this.cellSize * 0.5;

    for (let i = 0; i < this.body.length; i += 2) {
      ctx.fillStyle = "#2ecc71";
      const px = this.body[i] * this.cellSize + this.cellSize / 2;
      const py = this.body[i + 1] * this.cellSize + this.cellSize / 2;

      ctx.beginPath();
      ctx.arc(px, py, i === 0 ? radius + 1 : radius, 0, Math.PI * 2);
      ctx.fill();
      if (i === 0) {
        const forwardOffset = radius * 0.35;
        const eyeSpacing = radius * 0.3;
        const eyeRadius = radius * 0.17;

        const perpX = -this.dirY;
        const perpY = this.dirX;

        const eye1X = px + this.dirX * forwardOffset + perpX * eyeSpacing;
        const eye1Y = py + this.dirY * forwardOffset + perpY * eyeSpacing;

        const eye2X = px + this.dirX * forwardOffset - perpX * eyeSpacing;
        const eye2Y = py + this.dirY * forwardOffset - perpY * eyeSpacing;

        ctx.fillStyle = "#1C352D";
        ctx.strokeStyle = "#EAFEF7";
        ctx.lineWidth = 4;

        ctx.beginPath();
        ctx.arc(eye1X, eye1Y, eyeRadius, 0, Math.PI * 2);
        ctx.arc(eye2X, eye2Y, eyeRadius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fill();
      }
    }
  }
}
