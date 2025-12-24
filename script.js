import Fruit from "./Fruit.js";
import Snake from "./Snake.js";

const overlay = document.getElementById("overlay");
const message = document.getElementById("message");
const playBtn = document.getElementById("play-btn");
const restartBtn = document.getElementById("restart-btn");
const highScoreText = document.getElementById("highScoreText");
const scoreText = document.getElementById("scoreText");

const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

const selfHitAudio = new Audio("./audio/scream.mp3");
const wallHitAudio = new Audio("./audio/hit.mp3");
const munchAudio = new Audio("./audio/munch.mp3");

canvas.width = 1100;
canvas.height = 500;
const CELL_SIZE = 50;

let gameRunning = false;

// canvas.width = Mathfloor(window.innerWidth / CELL_SIZE) * CELL_SIZE;
// canvas.height = floor(window.innerHeight / CELL_SIZE) * CELL_SIZE;

const cols = Math.floor(canvas.width / CELL_SIZE);
const rows = Math.floor(canvas.height / CELL_SIZE);

let key = "";
let score = 0;
let highScore = Number(localStorage.getItem("highScore")) || 0;
highScoreText.textContent = highScore;

window.addEventListener("keydown", (e) => {
  key = e.key;
});

function detectCollision(
  headPosition,
  snakeBody,
  fruitPosition,
  boardDimensions
) {
  let hitWall = false;
  let hitSelf = false;
  let ateFruit = false;
  if (
    headPosition.x >= boardDimensions.x ||
    headPosition.x < 0 ||
    headPosition.y >= boardDimensions.y ||
    headPosition.y < 0
  ) {
    hitWall = true;
  }
  for (let i = 4; i < snakeBody.length; i += 2) {
    if (
      snakeBody[i] === headPosition.x &&
      snakeBody[i + 1] === headPosition.y
    ) {
      hitSelf = true;
      break;
    }
  }

  if (
    headPosition.x === fruitPosition.x &&
    headPosition.y === fruitPosition.y
  ) {
    ateFruit = true;
  }
  return { hitWall, hitSelf, ateFruit };
}
function drawCheckerBoard(ctx, cols, rows, cellSize) {
  const light = "#2b2b2b";
  const dark = "#1f1f1f";

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      ctx.fillStyle = (row + col) % 2 === 0 ? light : dark;
      ctx.fillRect(col * cellSize, row * cellSize, cellSize, cellSize);
    }
  }
}

function saveScore(score) {
  localStorage.setItem("highScore", score);
}

function randomIntExclusive(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

function game() {
  const snake = new Snake(
    randomIntExclusive(2, cols - 1),
    randomIntExclusive(0, rows - 1),
    2,
    CELL_SIZE
  );
  const fruit = new Fruit(cols, rows, CELL_SIZE);
  fruit.spawn(snake.body);

  const intervalID = setInterval(() => {
    // ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawCheckerBoard(ctx, cols, rows, CELL_SIZE);
    switch (key) {
      case "ArrowUp":
        snake.setDirection(0, -1);
        break;

      case "ArrowDown":
        snake.setDirection(0, 1);
        break;

      case "ArrowLeft":
        snake.setDirection(-1, 0);
        break;

      case "ArrowRight":
        snake.setDirection(1, 0);
        break;
    }
    const nextHead = {
      x: snake.body[0] + snake.dirX,
      y: snake.body[1] + snake.dirY,
    };

    const { hitSelf, hitWall, ateFruit } = detectCollision(
      nextHead,
      snake.body,
      { x: fruit.x, y: fruit.y },
      { x: cols, y: rows }
    );
    if (hitSelf || hitWall) {
      hitSelf ? selfHitAudio.play() : wallHitAudio.play();
      gameRunning = false;
      saveScore(highScore);
      scoreText.textContent = "00";
      message.textContent = "Restart Game";
      playBtn.style.display = "none";
      restartBtn.style.display = "inline-block";
      overlay.style.visibility = "visible";
      clearInterval(intervalID);
    } else if (gameRunning) snake.move(ateFruit);

    if (ateFruit) {
      munchAudio.play();
      fruit.spawn(snake.body);
      score += 10;
      highScore = Math.max(highScore, score);
      highScoreText.textContent = highScore;
      scoreText.textContent = score;
    }

    fruit.render(ctx);
    snake.render(ctx);
  }, 400);
}

game();

playBtn.addEventListener("click", () => {
  gameRunning = true;
  overlay.style.visibility = "hidden";
});

restartBtn.addEventListener("click", () => {
  gameRunning = true;
  key = "";
  score = 0;
  game();
  overlay.style.visibility = "hidden";
});
