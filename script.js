const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

const startButton = document.getElementById("start-button");
const directionDisplay = document.getElementById("direction-display");

const directions = ["UP", "DOWN", "LEFT", "RIGHT"];

let currentDirection = "";
let score = 0;
let level = 1;
let timeLeft = 30;
let timerInterval;

let combo = 0;
let gameRunning = false;
let gamePaused = false;
let soundEnabled = true;

let particles = [];
let trail = [];

let audioContext;
let musicOscillators = [];

let highScore = Number(
    localStorage.getItem("directionLockHighScore") || 0
);

document.getElementById("high-score").textContent = highScore;

let player = {
    x: 280,
    y: 180,
    targetX: 280,
    targetY: 180,
    size: 30,
    color: "#00e5ff"
};


// EXTRA CONTROLS

const extraStyles = document.createElement("style");

extraStyles.textContent = `
.extra-game-controls {
    display: flex;
    justify-content: center;
    gap: 12px;
    margin: 15px auto;
    flex-wrap: wrap;
}

.extra-game-controls button {
    background: #101b2d;
    color: #00e5ff;
    border: 1px solid #00e5ff;
    border-radius: 8px;
    padding: 10px 18px;
    cursor: pointer;
    font-weight: bold;
}
