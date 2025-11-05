// 1️⃣ Grab canvas and context
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// 2️⃣ Define variables
let highScore = 0;            // track high score
const boxSize = 20;           // size of each grid block
const gridSize = canvas.width / boxSize; // 20 cells for 400px
let snake = [{ x: 9, y: 9 }]; // start in middle
let direction = "RIGHT";       // starting direction
let food = { x: 0, y: 0 };     // will spawn later
let score = 0;
let game;

// 3️⃣ Spawn food in random place
function spawnFood() {
  food.x = Math.floor(Math.random() * gridSize);
  food.y = Math.floor(Math.random() * gridSize);
  
  // make sure food doesn't spawn inside snake
  for (let i = 0; i < snake.length; i++) {
    if (snake[i].x === food.x && snake[i].y === food.y) {
      spawnFood();
    }
  }
}

// 4️⃣ Draw everything
function draw() {
  // clear canvas
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // draw snake
  for (let i = 0; i < snake.length; i++) {
    ctx.fillStyle = i === 0 ? "lime" : "green"; // head lighter
    ctx.fillRect(snake[i].x * boxSize, snake[i].y * boxSize, boxSize, boxSize);
  }

  // draw food
  ctx.fillStyle = "red";
  ctx.fillRect(food.x * boxSize, food.y * boxSize, boxSize, boxSize);

  // draw score
  ctx.fillStyle = "white";
  ctx.font = "20px Arial";
  ctx.fillText("Score: " + score, 10, 20);
}

// 5️⃣ Move snake
function moveSnake() {
  const head = { ...snake[0] }; // copy head

  // move head in current direction
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;
  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;

  // check collisions
  if (head.x < 0 || head.x >= gridSize || head.y < 0 || head.y >= gridSize || snakeCollision(head)) {
    clearInterval(game);
    alert("Game Over! Your score: " + score);
    // Check if current score is higher than previous high score
    if (score > highScore) {
        highScore = score;
        document.getElementById("highScore").textContent = "High Score: " + highScore;
    }
    resetGame();
    return;
  }

  // add new head
  snake.unshift(head);

  // check if food eaten
  if (head.x === food.x && head.y === food.y) {
    score++;
    spawnFood(); // new food
  } else {
    snake.pop(); // remove tail if not eaten
  }
}

// 6️⃣ Check if snake hits itself
function snakeCollision(head) {
  for (let i = 0; i < snake.length; i++) {
    if (head.x === snake[i].x && head.y === snake[i].y) return true;
  }
  return false;
}

// 7️⃣ Handle keyboard input
document.addEventListener("keydown", function (e) {
  if (e.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
  if (e.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
  if (e.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
  if (e.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
});

// 8️⃣ Reset game
function resetGame() {
  snake = [{ x: 9, y: 9 }];
  direction = "RIGHT";
  score = 0;
  spawnFood();
  game = setInterval(update, 150);
}

// 9️⃣ Update loop
function update() {
  moveSnake();
  draw();
}

// 10️⃣ Start game
spawnFood();
game = setInterval(update, 150); // game speed (150ms per move)
