export default class Fruit {
  constructor(cols, rows, cellSize) {
    this.cols = cols;
    this.rows = rows;
    this.cellSize = cellSize;

    this.x = 0;
    this.y = 0;
  }

  spawn(snakeBody) {
    let valid = false;

    while (!valid) {
      this.x = Math.floor(Math.random() * this.cols);
      this.y = Math.floor(Math.random() * this.rows);

      valid = true;

      // ensure fruit does not spawn on the snake
      for (let i = 0; i < snakeBody.length; i += 2) {
        if (snakeBody[i] === this.x && snakeBody[i + 1] === this.y) {
          valid = false;
          break;
        }
      }
    }
  }

  render(ctx) {
    ctx.fillStyle = "#e20000";

    const px = this.x * this.cellSize + this.cellSize / 2;
    const py = this.y * this.cellSize + this.cellSize / 2;
    const radius = this.cellSize * 0.5;

    ctx.beginPath();
    ctx.arc(px, py, radius, 0, Math.PI * 2);
    ctx.fill();
  }
}
