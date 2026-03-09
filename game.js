// Get canvas element and 2D context
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Game constants
const gridSize = 20;
const tileCount = canvas.width / gridSize;
const gameSpeed = 100; // milliseconds between game updates

// Game state variables
let snake = [{x: 10, y: 10}];
let food = {x: 15, y: 15};
let obstacles = [];
let dx = 0, dy = 0;
let score = 0;

// Initialize obstacles on the game board
function initializeObstacles() {
    obstacles = [];
    const obstacleCount = 5; // Number of obstacles to generate

    for (let i = 0; i < obstacleCount; i++) {
        let obstacle;
        let isValid = false;

        // Keep generating random positions until we find one that doesn't overlap with snake or food
        while (!isValid) {
            obstacle = {
                x: Math.floor(Math.random() * tileCount),
                y: Math.floor(Math.random() * tileCount)
            };

            // Check if obstacle overlaps with snake
            isValid = !snake.some(segment => segment.x === obstacle.x && segment.y === obstacle.y);

            // Check if obstacle overlaps with food
            isValid = isValid && !(food.x === obstacle.x && food.y === obstacle.y);
        }

        obstacles.push(obstacle);
    }
}

// Draw the game board, snake, food, and score
function drawGame() {
    // Draw black background
    ctx.fillStyle = '#2a2a2a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw snake in lime green
    ctx.fillStyle = 'lime';
    snake.forEach(segment => ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize - 2, gridSize - 2));

    // Draw food in red
    ctx.fillStyle = 'red';
    ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize - 2, gridSize - 2);

    // Draw obstacles in gray
    ctx.fillStyle = '#666666';
    obstacles.forEach(obstacle => ctx.fillRect(obstacle.x * gridSize, obstacle.y * gridSize, gridSize - 2, gridSize - 2));

    // Draw score text in white
    ctx.fillStyle = 'white';
    ctx.font = '20px Arial';
    ctx.fillText('Score: ' + score, 10, 30);
}

// Update snake position and handle food consumption
function moveSnake() {
    // Create new head based on current direction
    const head = {x: snake[0].x + dx, y: snake[0].y + dy};

    // Wrap around the walls
    head.x = (head.x + tileCount) % tileCount;
    head.y = (head.y + tileCount) % tileCount;

    snake.unshift(head);

    // Check if snake ate food
    if (head.x === food.x && head.y === food.y) {
        score++;
        // Generate new food at random location
        food = {x: Math.floor(Math.random() * tileCount), y: Math.floor(Math.random() * tileCount)};
    } else {
        // Remove tail if no food eaten
        snake.pop();
    }
}

// Check for collisions with snake body or obstacles
function checkCollision() {
    const head = snake[0];

    // Check self collision
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            return true;
        }
    }

    // Check obstacle collision
    for (let i = 0; i < obstacles.length; i++) {
        if (head.x === obstacles[i].x && head.y === obstacles[i].y) {
            return true;
        }
    }

    return false;
}

// Main game loop
function gameLoop() {
    moveSnake();

    // End game if collision detected
    if (checkCollision()) {
        alert('Game Over! Score: ' + score);
        document.location.reload();
    }

    drawGame();
}

// Handle keyboard input for snake direction
document.addEventListener('keydown', (e) => {
    // Prevent snake from reversing into itself
    if (e.key === 'ArrowLeft' && dx === 0) { dx = -1; dy = 0; }
    if (e.key === 'ArrowUp' && dy === 0) { dx = 0; dy = -1; }
    if (e.key === 'ArrowRight' && dx === 0) { dx = 1; dy = 0; }
    if (e.key === 'ArrowDown' && dy === 0) { dx = 0; dy = 1; }
});

// Initialize obstacles and start game loop
initializeObstacles();
setInterval(gameLoop, gameSpeed);