/* Seleção dos elementos */
const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');
const gameBoard = document.querySelector('#game-board');

const startScreen = document.querySelector('#start-screen');
const gameOverScreen = document.querySelector('#game-over-screen');

const scoreDisplay = document.querySelector('#score');
const finalScore = document.querySelector('#final-score');
const bestScoreDisplay = document.querySelector('#best-score');

const startBtn = document.querySelector('#start-btn');
const restartBtn = document.querySelector('#restart-btn');
const backBtn = document.querySelector('#back-btn');

let score = 0;
let bestScore = localStorage.getItem("bestScore") || 0;

let gameLoop;
let scoreLoop;

/* Função iniciar jogo */
function startGame() {
    // Esconde telas e mostra o jogo
    startScreen.classList.add('hidden');
    gameOverScreen.classList.add('hidden');

    gameBoard.classList.remove('hidden');
    scoreDisplay.classList.remove('hidden');

    // Reset total do personagem e obstáculos
    resetMario();
    resetPipe();

    // Zera pontuação
    score = 0;
    scoreDisplay.textContent = score;

    // Reinicia contadores
    scoreLoop = setInterval(() => {
        score++;
        scoreDisplay.textContent = score;
    }, 100);

    // Reinicia loop principal
    runGameLoop();
}

/* Loop principal */
function runGameLoop() {
    gameLoop = setInterval(() => {

        const pipePosition = pipe.offsetLeft;
        const marioPosition = +window.getComputedStyle(mario).bottom.replace('px', '');

        if (pipePosition <= 120 && pipePosition > 0 && marioPosition < 80) {

            clearInterval(gameLoop);
            clearInterval(scoreLoop);

            pipe.style.animation = 'none';
            mario.style.animation = 'none';

            mario.src = './imagens/game-over.png';
            mario.style.width = '75px';

            endGame();
        }

    }, 10);
}

/* Fim de jogo */
function endGame() {
    gameBoard.classList.add('hidden');
    scoreDisplay.classList.add('hidden');

    finalScore.textContent = score;

    if (score > bestScore) {
        bestScore = score;
        localStorage.setItem("bestScore", bestScore);
    }

    bestScoreDisplay.textContent = bestScore;

    gameOverScreen.classList.remove('hidden');
}

/* Pular */
const jump = () => {
    mario.classList.add('jump');
    setTimeout(() => mario.classList.remove('jump'), 500);
};

/* Botões */
startBtn.onclick = startGame;
restartBtn.onclick = startGame;
backBtn.onclick = () => {
    gameOverScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
};

/* Atalho para pular */
document.addEventListener('keydown', () => {
    if (!gameBoard.classList.contains('hidden')) jump();
});

function resetMario() {
    mario.src = "./imagens/mario.gif";
    mario.style.width = "150px";
    mario.style.bottom = "0px";
    mario.style.marginLeft = "0px";
    mario.style.animation = "";
}

function resetPipe() {
    pipe.style.animation = "pipe-animation 1.5s infinite linear";
    pipe.style.left = "";
}