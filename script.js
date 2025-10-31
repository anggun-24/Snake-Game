const canvas = document.getElementById('gamecanvas');
const ctx = canvas.getContext('2d');
const scoreelement = document.getElementById('score');
const gameoverelement = document.getElementById('gameover');

const gridSize = 20;
const gridWidth = canvas.width / gridSize;
const gridHeight = canvas.height / gridSize;

let snake = [{ x: Math.floor(gridWidth / 2), y: Math.floor(gridHeight / 2) }];
let food = { x: 5, y: 5 };
let direction = 'right';
let score = 0;
let gameRunning = true;

// Tambahkan variabel untuk musik
let backgroundMusic = new Audio('music1.mp3'); 
let eatSound = new Audio('music.mp3.mp3'); 
let gameOverSound = new Audio(''); 
backgroundMusic.loop = true; // Agar musik berputar terus-menerus

function draw() {
    ctx.fillStyle = 'rgba(230, 225, 225, 0.36)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = 'blue';
    snake.forEach(segment => {
        ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize, gridSize);
    });

    ctx.fillStyle = 'rgba(209, 31, 61, 1)';
    ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize, gridSize);
}

function update() {
    if (!gameRunning) return;
    const head = { ...snake[0] };

    if (direction === 'up') head.y--;
    if (direction === 'down') head.y++;
    if (direction === 'left') head.x--;
    if (direction === 'right') head.x++;

    if (head.x < 0 || head.x >= gridWidth || head.y < 0 || head.y >= gridHeight) {
        endGame();
        return;
    }

    for (let segment of snake) {
        if (segment.x === head.x && segment.y === head.y) {
            endGame();
            return;
        }
    }

    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
        score += 10;
        scoreelement.textContent = score;
        generateFood();
        eatSound.play(); // Mainkan suara saat makan
    } else {
        snake.pop();
    }
}

function generateFood() {
    food = {
        x: Math.floor(Math.random() * gridWidth),
        y: Math.floor(Math.random() * gridHeight),
    };

    if (snake.some(s => s.x === food.x && s.y === food.y)) {
        generateFood();
    }
}

function endGame() {
    gameRunning = false;
    if (gameoverelement) gameoverelement.style.display = 'block';
    backgroundMusic.pause(); // Hentikan musik latar belakang
    gameOverSound.play(); // Mainkan suara game over
}

function resetGame() {
    snake = [{ x: Math.floor(gridWidth / 2), y: Math.floor(gridHeight / 2) }];
    direction = 'right';
    score = 0;
    scoreelement.textContent = score;
    gameRunning = true;
    if (gameoverelement) gameoverelement.style.display = 'none';
    generateFood();
    backgroundMusic.currentTime = 0; // Reset musik ke awal
    backgroundMusic.play(); // Mulai musik latar belakang
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp' && direction !== 'down') direction = 'up';
    if (e.key === 'ArrowDown' && direction !== 'up') direction = 'down';
    if (e.key === 'ArrowLeft' && direction !== 'right') direction = 'left';
    if (e.key === 'ArrowRight' && direction !== 'left') direction = 'right';
});

function gameLoop() {
    update();
    draw();
}

// Tambahkan event listener untuk memulai musik setelah halaman dimuat
window.addEventListener('load', () => {
    backgroundMusic.play();
});

resetGame();
setInterval(gameLoop, 150);