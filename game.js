// Game variables
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Stick figure properties
const stickFigure = {
    x: canvas.width / 2,
    y: canvas.height - 100,
    width: 20,
    height: 60,
    speed: 5,
    color: '#ffffff'
};

// Input handling
const keys = {
    a: false,
    d: false
};

// Event listeners for keyboard input
document.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() === 'a') {
        keys.a = true;
    }
    if (e.key.toLowerCase() === 'd') {
        keys.d = true;
    }
});

document.addEventListener('keyup', (e) => {
    if (e.key.toLowerCase() === 'a') {
        keys.a = false;
    }
    if (e.key.toLowerCase() === 'd') {
        keys.d = false;
    }
});

// Draw stick figure function
function drawStickFigure() {
    ctx.strokeStyle = stickFigure.color;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    
    const x = stickFigure.x;
    const y = stickFigure.y;
    
    // Head (circle)
    ctx.beginPath();
    ctx.arc(x, y - 30, 8, 0, Math.PI * 2);
    ctx.stroke();
    
    // Body (vertical line)
    ctx.beginPath();
    ctx.moveTo(x, y - 22);
    ctx.lineTo(x, y + 20);
    ctx.stroke();
    
    // Arms
    ctx.beginPath();
    ctx.moveTo(x, y - 10);
    ctx.lineTo(x - 15, y + 5);
    ctx.moveTo(x, y - 10);
    ctx.lineTo(x + 15, y + 5);
    ctx.stroke();
    
    // Legs
    ctx.beginPath();
    ctx.moveTo(x, y + 20);
    ctx.lineTo(x - 12, y + 40);
    ctx.moveTo(x, y + 20);
    ctx.lineTo(x + 12, y + 40);
    ctx.stroke();
}

// Update game state
function update() {
    // Handle movement
    if (keys.a && stickFigure.x > 20) {
        stickFigure.x -= stickFigure.speed;
    }
    if (keys.d && stickFigure.x < canvas.width - 20) {
        stickFigure.x += stickFigure.speed;
    }
}

// Clear canvas
function clearCanvas() {
    ctx.fillStyle = '#2c3e50';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

// Draw ground
function drawGround() {
    ctx.strokeStyle = '#34495e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, canvas.height - 50);
    ctx.lineTo(canvas.width, canvas.height - 50);
    ctx.stroke();
}

// Main game loop
function gameLoop() {
    clearCanvas();
    drawGround();
    update();
    drawStickFigure();
    requestAnimationFrame(gameLoop);
}

// Start the game
gameLoop();
