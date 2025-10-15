const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const player = {
    x: 100,
    y: 500,
    width: 50,
    height: 50,
    speed: 5,
    velocityX: 0,
    velocityY: 0,
    jumping: false,
    grounded: false
};

const platforms = [
    {
        x: 0,
        y: 580,
        width: 800,
        height: 20
    },
    {
        x: 200,
        y: 450,
        width: 150,
        height: 20
    },
    {
        x: 400,
        y: 350,
        width: 150,
        height: 20
    }
];

const keys = {
    right: false,
    left: false,
    up: false
};

function keyDown(e) {
    if (e.key === 'ArrowRight' || e.key === 'd') {
        keys.right = true;
    }
    if (e.key === 'ArrowLeft' || e.key === 'a') {
        keys.left = true;
    }
    if (e.key === 'ArrowUp' || e.key === 'w') {
        keys.up = true;
    }
}

function keyUp(e) {
    if (e.key === 'ArrowRight' || e.key === 'd') {
        keys.right = false;
    }
    if (e.key === 'ArrowLeft' || e.key === 'a') {
        keys.left = false;
    }
    if (e.key === 'ArrowUp' || e.key === 'w') {
        keys.up = false;
    }
}

document.addEventListener('keydown', keyDown);
document.addEventListener('keyup', keyUp);

function update() {
    // Player movement
    if (keys.right) {
        player.velocityX = player.speed;
    } else if (keys.left) {
        player.velocityX = -player.speed;
    } else {
        player.velocityX = 0;
    }

    if (keys.up && player.grounded) {
        player.velocityY = -15;
        player.jumping = true;
        player.grounded = false;
    }

    // Apply gravity
    player.velocityY += 0.8;

    // Update player position
    player.x += player.velocityX;
    player.y += player.velocityY;

    // Collision detection with platforms
    player.grounded = false;
    for (let i = 0; i < platforms.length; i++) {
        const platform = platforms[i];
        if (
            player.x < platform.x + platform.width &&
            player.x + player.width > platform.x &&
            player.y < platform.y + platform.height &&
            player.y + player.height > platform.y
        ) {
            if (player.velocityY >= 0 && player.y + player.height - player.velocityY < platform.y) {
                player.grounded = true;
                player.jumping = false;
                player.y = platform.y - player.height;
                player.velocityY = 0;
            }
        }
    }
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw player
    ctx.fillStyle = 'red';
    ctx.fillRect(player.x, player.y, player.width, player.height);

    // Draw platforms
    ctx.fillStyle = 'green';
    for (let i = 0; i < platforms.length; i++) {
        const platform = platforms[i];
        ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
    }
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

gameLoop();
