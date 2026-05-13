/*
  script.js
  - Interactive 2D game logic for Wynsvield's Gacha Café.
  - Simple POS cart and order summary functionality for the homepage.
*/

/**
 * Initialize the game if the canvas exists on the page.
 * This game uses arrow keys to move a catcher and collect falling items.
 */
function initGame() {
    const canvas = document.getElementById("gameCanvas");
    if (!canvas) {
        return;
    }

    const ctx = canvas.getContext("2d");
    const player = { x: 350, y: 450, width: 100, height: 20, speed: 25 };
    const food = { x: Math.random() * 750, y: 0, size: 30, speed: 4 };
    let score = 0;
    let gameOver = false;

    document.addEventListener("keydown", movePlayer);

    function movePlayer(event) {
        if (event.key === "ArrowLeft") {
            player.x -= player.speed;
        }
        if (event.key === "ArrowRight") {
            player.x += player.speed;
        }
        player.x = Math.max(0, Math.min(player.x, canvas.width - player.width));
    }

    function drawPlayer() {
        ctx.fillStyle = "#ffd965";
        ctx.fillRect(player.x, player.y, player.width, player.height);
    }

    function drawFood() {
        ctx.fillStyle = "#f35f5f";
        ctx.beginPath();
        ctx.arc(food.x, food.y, food.size, 0, Math.PI * 2);
        ctx.fill();
    }

    function drawScore() {
        ctx.fillStyle = "#ffffff";
        ctx.font = "24px Arial";
        ctx.fillText(`Score: ${score}`, 22, 38);
    }

    function updateFood() {
        food.y += food.speed;

        const caught =
            food.y + food.size > player.y &&
            food.x > player.x &&
            food.x < player.x + player.width;

        if (caught) {
            score += 1;
            resetFood();
        }

        if (food.y > canvas.height) {
            gameOver = true;
        }
    }

    function resetFood() {
        food.x = Math.random() * (canvas.width - food.size * 2) + food.size;
        food.y = 0;
    }

    function drawGameOver() {
        ctx.fillStyle = "#ffffff";
        ctx.font = "48px Arial";
        ctx.fillText("GAME OVER", 220, 250);
        ctx.font = "28px Arial";
        ctx.fillText(`Final Score: ${score}`, 260, 310);
    }

    function gameLoop() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        if (!gameOver) {
            drawPlayer();
            drawFood();
            drawScore();
            updateFood();
            requestAnimationFrame(gameLoop);
        } else {
            drawGameOver();
        }
    }

    gameLoop();
}

initGame();