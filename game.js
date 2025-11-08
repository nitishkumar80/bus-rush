// Bus Rush - Endless Runner Game
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Set canvas size
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Game state
let gameState = 'start'; // start, playing, gameover
let score = 0;
let distance = 0;
let gameSpeed = 5;
let gamesPlayed = 0;

// Player
const player = {
    lane: 1, // 0 = left, 1 = middle, 2 = right
    y: canvas.height - 150,
    width: 50,
    height: 70,
    jumping: false,
    jumpSpeed: 0,
    gravity: 0.8,
    jumpPower: -15,
    color: '#FF6B6B'
};

// Lanes
const lanes = [
    canvas.width / 2 - 150,
    canvas.width / 2,
    canvas.width / 2 + 150
];

// Obstacles
let obstacles = [];
let powerUps = [];
let coins = [];

// Road animation
let roadOffset = 0;

// Touch controls
let touchStartX = 0;
let touchStartY = 0;

// Event listeners
document.getElementById('startButton').addEventListener('click', startGame);
document.getElementById('restartButton').addEventListener('click', restartGame);

document.addEventListener('keydown', handleKeyPress);
document.addEventListener('touchstart', handleTouchStart);
document.addEventListener('touchend', handleTouchEnd);

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    player.y = canvas.height - 150;
    updateLanes();
});

function updateLanes() {
    lanes[0] = canvas.width / 2 - 150;
    lanes[1] = canvas.width / 2;
    lanes[2] = canvas.width / 2 + 150;
}

function handleKeyPress(e) {
    if (gameState !== 'playing') return;
    
    if (e.code === 'Space' && !player.jumping) {
        jump();
    } else if (e.code === 'ArrowLeft') {
        changeLane(-1);
    } else if (e.code === 'ArrowRight') {
        changeLane(1);
    }
}

function handleTouchStart(e) {
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
}

function handleTouchEnd(e) {
    if (gameState !== 'playing') return;
    
    const touchEndX = e.changedTouches[0].screenX;
    const touchEndY = e.changedTouches[0].screenY;
    
    const deltaX = touchEndX - touchStartX;
    const deltaY = touchEndY - touchStartY;
    
    // Detect swipe
    if (Math.abs(deltaX) > 50) {
        if (deltaX > 0) {
            changeLane(1);
        } else {
            changeLane(-1);
        }
    } else if (Math.abs(deltaY) < 30 && !player.jumping) {
        jump();
    }
}

function jump() {
    if (!player.jumping) {
        player.jumping = true;
        player.jumpSpeed = player.jumpPower;
    }
}

function changeLane(direction) {
    player.lane += direction;
    if (player.lane < 0) player.lane = 0;
    if (player.lane > 2) player.lane = 2;
}

function startGame() {
    document.getElementById('startScreen').style.display = 'none';
    gameState = 'playing';
    resetGame();
    gameLoop();
}

function restartGame() {
    document.getElementById('gameOverScreen').style.display = 'none';
    gameState = 'playing';
    resetGame();
    gameLoop();
}

function resetGame() {
    score = 0;
    distance = 0;
    gameSpeed = 5;
    obstacles = [];
    powerUps = [];
    coins = [];
    player.lane = 1;
    player.jumping = false;
    player.jumpSpeed = 0;
    roadOffset = 0;
    updateScore();
    updateDistance();
}

function updateScore() {
    document.getElementById('score').textContent = Math.floor(score);
}

function updateDistance() {
    document.getElementById('distance').textContent = Math.floor(distance);
}

function spawnObstacle() {
    if (Math.random() < 0.02) {
        const lane = Math.floor(Math.random() * 3);
        obstacles.push({
            lane: lane,
            y: -100,
            width: 80,
            height: 100,
            type: 'bus',
            color: '#FFA500'
        });
    }
}

function spawnCoin() {
    if (Math.random() < 0.015) {
        const lane = Math.floor(Math.random() * 3);
        coins.push({
            lane: lane,
            y: -50,
            width: 30,
            height: 30,
            collected: false
        });
    }
}

function spawnPowerUp() {
    if (Math.random() < 0.005) {
        const lane = Math.floor(Math.random() * 3);
        powerUps.push({
            lane: lane,
            y: -50,
            width: 40,
            height: 40,
            type: 'shield',
            active: false
        });
    }
}

function drawRoad() {
    // Road background
    ctx.fillStyle = '#444';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Road lines
    ctx.strokeStyle = '#FFF';
    ctx.lineWidth = 5;
    ctx.setLineDash([30, 20]);
    
    for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(lanes[i] - 80, 0);
        ctx.lineTo(lanes[i] - 80, canvas.height);
        ctx.stroke();
        
        ctx.beginPath();
        ctx.moveTo(lanes[i] + 80, 0);
        ctx.lineTo(lanes[i] + 80, canvas.height);
        ctx.stroke();
    }
    
    ctx.setLineDash([]);
    
    // Moving road effect
    roadOffset += gameSpeed;
    if (roadOffset > 50) roadOffset = 0;
}

function drawPlayer() {
    const x = lanes[player.lane];
    const y = player.y + player.jumpSpeed;
    
    // Shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
    ctx.ellipse(x, player.y + 80, 25, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Skateboard
    ctx.fillStyle = '#8B4513';
    ctx.fillRect(x - 30, y + 60, 60, 10);
    
    // Wheels
    ctx.fillStyle = '#333';
    ctx.beginPath();
    ctx.arc(x - 20, y + 70, 5, 0, Math.PI * 2);
    ctx.arc(x + 20, y + 70, 5, 0, Math.PI * 2);
    ctx.fill();
    
    // Body
    ctx.fillStyle = player.color;
    ctx.fillRect(x - 20, y + 20, 40, 40);
    
    // Head
    ctx.fillStyle = '#FFD4A3';
    ctx.beginPath();
    ctx.arc(x, y, 15, 0, Math.PI * 2);
    ctx.fill();
    
    // Arms
    ctx.strokeStyle = player.color;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(x - 20, y + 30);
    ctx.lineTo(x - 35, y + 45);
    ctx.moveTo(x + 20, y + 30);
    ctx.lineTo(x + 35, y + 45);
    ctx.stroke();
}

function drawObstacles() {
    obstacles.forEach((obstacle, index) => {
        const x = lanes[obstacle.lane];
        obstacle.y += gameSpeed;
        
        // Draw bus
        ctx.fillStyle = obstacle.color;
        ctx.fillRect(x - obstacle.width / 2, obstacle.y, obstacle.width, obstacle.height);
        
        // Bus windows
        ctx.fillStyle = '#87CEEB';
        ctx.fillRect(x - 30, obstacle.y + 10, 25, 20);
        ctx.fillRect(x + 5, obstacle.y + 10, 25, 20);
        
        // Bus wheels
        ctx.fillStyle = '#000';
        ctx.beginPath();
        ctx.arc(x - 25, obstacle.y + obstacle.height, 10, 0, Math.PI * 2);
        ctx.arc(x + 25, obstacle.y + obstacle.height, 10, 0, Math.PI * 2);
        ctx.fill();
        
        // Remove off-screen obstacles
        if (obstacle.y > canvas.height) {
            obstacles.splice(index, 1);
            score += 10;
            updateScore();
        }
        
        // Collision detection
        if (checkCollision(obstacle)) {
            gameOver();
        }
    });
}

function drawCoins() {
    coins.forEach((coin, index) => {
        const x = lanes[coin.lane];
        coin.y += gameSpeed;
        
        if (!coin.collected) {
            // Draw coin
            ctx.fillStyle = '#FFD700';
            ctx.beginPath();
            ctx.arc(x, coin.y, 15, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.fillStyle = '#FFA500';
            ctx.beginPath();
            ctx.arc(x, coin.y, 10, 0, Math.PI * 2);
            ctx.fill();
            
            // Collect coin
            if (collectCoin(coin)) {
                coin.collected = true;
                score += 5;
                updateScore();
            }
        }
        
        // Remove off-screen coins
        if (coin.y > canvas.height) {
            coins.splice(index, 1);
        }
    });
}

function drawPowerUps() {
    powerUps.forEach((powerUp, index) => {
        const x = lanes[powerUp.lane];
        powerUp.y += gameSpeed;
        
        // Draw power-up
        ctx.fillStyle = '#00ff88';
        ctx.fillRect(x - 20, powerUp.y, 40, 40);
        
        ctx.fillStyle = '#fff';
        ctx.font = '24px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('★', x, powerUp.y + 28);
        
        // Remove off-screen power-ups
        if (powerUp.y > canvas.height) {
            powerUps.splice(index, 1);
        }
    });
}

function checkCollision(obstacle) {
    const playerX = lanes[player.lane];
    const playerY = player.y + player.jumpSpeed;
    
    if (player.lane === obstacle.lane) {
        if (playerY + 70 > obstacle.y && playerY < obstacle.y + obstacle.height) {
            return true;
        }
    }
    return false;
}

function collectCoin(coin) {
    const playerX = lanes[player.lane];
    const playerY = player.y + player.jumpSpeed;
    
    if (player.lane === coin.lane) {
        if (Math.abs(playerY + 35 - coin.y) < 40) {
            return true;
        }
    }
    return false;
}

function updatePlayer() {
    if (player.jumping) {
        player.jumpSpeed += player.gravity;
        player.y += player.jumpSpeed;
        
        if (player.y >= canvas.height - 150) {
            player.y = canvas.height - 150;
            player.jumping = false;
            player.jumpSpeed = 0;
        }
    }
}

function gameOver() {
    gameState = 'gameover';
    gamesPlayed++;
    
    document.getElementById('finalScore').textContent = 'Score: ' + Math.floor(score);
    document.getElementById('finalDistance').textContent = 'Distance: ' + Math.floor(distance) + 'm';
    
    // Show ad every 2 games
    if (gamesPlayed % 2 === 0) {
        showAd();
    } else {
        document.getElementById('gameOverScreen').style.display = 'flex';
    }
}

function showAd() {
    const adOverlay = document.getElementById('adOverlay');
    const adWrapper = document.getElementById('adWrapper');
    const adStatus = document.getElementById('adStatus');
    
    adOverlay.style.display = 'flex';
    adStatus.innerHTML = 'Game Over! Loading advertisement...';
    
    // Create fresh ad unit
    adWrapper.innerHTML = '<ins class="adsbygoogle" style="display:block; width: 100%; min-height: 250px;" data-ad-client="ca-pub-5333095933532737" data-ad-slot="9416992494" data-ad-format="auto" data-full-width-responsive="true"></ins>';
    
    setTimeout(function() {
        try {
            const containerWidth = adWrapper.offsetWidth;
            console.log('Ad container width:', containerWidth);
            
            if (containerWidth > 0) {
                (adsbygoogle = window.adsbygoogle || []).push({});
                console.log('Ad pushed successfully');
                
                setTimeout(function() {
                    const adIns = adWrapper.querySelector('.adsbygoogle');
                    if (adIns) {
                        const adStatusValue = adIns.getAttribute('data-ad-status');
                        console.log('Ad status:', adStatusValue);
                        
                        if (adStatusValue === 'filled') {
                            adStatus.innerHTML = 'Game Over!';
                        } else if (adStatusValue === 'unfilled') {
                            adStatus.innerHTML = 'Game Over!<p style="font-size: 14px; color: #888; margin-top: 10px;">Advertisement not available</p>';
                        }
                    }
                }, 3000);
            }
        } catch (e) {
            console.error('Ad error:', e);
            adStatus.innerHTML = 'Game Over!';
        }
    }, 500);
}

function closeAd() {
    document.getElementById('adOverlay').style.display = 'none';
    document.getElementById('gameOverScreen').style.display = 'flex';
    
    // Clear ad wrapper
    const adWrapper = document.getElementById('adWrapper');
    if (adWrapper) {
        adWrapper.innerHTML = '';
    }
}

function gameLoop() {
    if (gameState !== 'playing') return;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    drawRoad();
    drawPlayer();
    drawObstacles();
    drawCoins();
    drawPowerUps();
    
    updatePlayer();
    spawnObstacle();
    spawnCoin();
    spawnPowerUp();
    
    // Update game stats
    distance += gameSpeed / 10;
    score += 0.1;
    
    // Increase difficulty
    if (distance % 100 < 0.5) {
        gameSpeed += 0.1;
    }
    
    updateScore();
    updateDistance();
    
    requestAnimationFrame(gameLoop);
}

// Start message
console.log('🛹 Bus Rush Game Loaded! 🚌');
console.log('Press START to play!');
