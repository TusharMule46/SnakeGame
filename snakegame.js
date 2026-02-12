const board = document.querySelector('.board');
const startButton = document.querySelector(".start-game");
const modal = document.querySelector(".modal");
const gameOverScreen = document.querySelector(".game-over");
const gameRestart=document.querySelector(".btn-restart");

const highScoreElement=document.querySelector("#high-score")
const scoreElement=document.querySelector("#score")

const timeElement=document.querySelector("#time")
const blockHeight = 50;
const blockWidth = 50;

let highscore = Number(localStorage.getItem("highscore")) || 0;
highScoreElement.innerText = highscore;

let score=0
let time=`00-00`
let seconds = 0;
let minutes = 0;
let timerInterval = null;


// highScoreElement.innerText=highscore;



const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);
let intervalID = null;
let gameStarted = false;

// Initialize game state
let snake = [{ x: 1, y: 2 }];
let direction = 'down';
let nextDirection = 'down';
let food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols)
};

// Create grid blocks
const blocks = {};
for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
        const block = document.createElement('div');
        block.classList.add("block");
        board.appendChild(block);
        blocks[`${row}-${col}`] = block;
    }
}

// Render game state
function render() {
    // Clear all blocks
    for (let key in blocks) {
        blocks[key].classList.remove("fill", "food");
    }
    
    // Draw snake
    snake.forEach(segment => {
        if (blocks[`${segment.x}-${segment.y}`]) {
            blocks[`${segment.x}-${segment.y}`].classList.add("fill");
        }
    });
    
    // Draw food
    if (blocks[`${food.x}-${food.y}`]) {
        blocks[`${food.x}-${food.y}`].classList.add("food");
    }
}

// Game loop
function gameLoop() {
    direction = nextDirection;
    
    // Calculate new head position
    let head = { ...snake[0] };
    
    if (direction === "left") {
        head.y -= 1;
    } else if (direction === "right") {
        head.y += 1;
    } else if (direction === "down") {
        head.x += 1;
    } else if (direction === "up") {
        head.x -= 1;
    }
    
    // Check wall collision
    if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
        gameOver();
        return;
    }
    
    // Check self collision
    if (snake.some(segment => segment.x === head.x && segment.y === head.y)) {
        gameOver();
        return;
    }
    
    // Add new head
    snake.unshift(head);



    // Check food collision
    if (head.x === food.x && head.y === food.y) {
          score+=10
    scoreElement.innerText=score;
    if(score>highscore){
        highscore=score;
        // highScoreElement.innerText=score
      localStorage.setItem("highscore", highscore.toString());
        highScoreElement.innerText = highscore;

    }
        // Generate new food (not on snake)
        do {
            food = {
                x: Math.floor(Math.random() * rows),
                y: Math.floor(Math.random() * cols)
            };
        } while (snake.some(segment => segment.x === food.x && segment.y === food.y));
    } else {
        // Remove tail if no food eaten
        snake.pop();
    }
    
    render();
}

// Game over
function gameOver() {
    clearInterval(intervalID);
     modal.style.display="flex"
    startButton.style.display="none"
  gameOverScreen.style.display = "flex";

  
}

// Start game
startButton.addEventListener("click", () => {
    if (gameStarted) return;
    
    modal.style.display = "none";
    gameStarted = true;
    
    // Reset game
    snake = [{ x: 1, y: 2 }];
    direction = 'down';
    nextDirection = 'down';
    
    render();
    intervalID = setInterval(gameLoop, 400);
});

// for restarting the game
gameRestart.addEventListener("click",()=>{
   clearInterval(intervalID);

    blocks[`${food.x}-${food.y}`].classList.remove("food")

    snake.forEach(segment=>{
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill")
    })

     score = 0;
    scoreElement.innerText = score;
    modal.style.display = "none";
    gameStarted = true;

    // Reset game
    snake = [{ x: 1, y: 2 }];
    direction = 'down';
 food= {x: Math.floor(Math.random() * rows),
                y: Math.floor(Math.random() * cols)}
    
    render();
    intervalID = setInterval(gameLoop, 400);
})


// Handle keyboard input
addEventListener("keydown", (event) => {
    if (!gameStarted) return;
    
    // Prevent reversing direction
    if (event.key === "ArrowUp" && direction !== "down") {
        nextDirection = "up";
    } else if (event.key === "ArrowDown" && direction !== "up") {
        nextDirection = "down";
    } else if (event.key === "ArrowRight" && direction !== "left") {
        nextDirection = "right";
    } else if (event.key === "ArrowLeft" && direction !== "right") {
        nextDirection = "left";
    }
});

// Initial render
render();
