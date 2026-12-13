// Jelly Jump: a Doodle Jump style game made with p5.js

let player;
let platforms = [];       // every platform currently in the game
let gameState = "start";  // "start", "play" or "over"
let score = 0;
let bestScore = 0;
let lastSolidY;           // y of the highest normal/moving platform

const SCROLL_LINE = 200;  // the player never goes higher than this on screen

function setup() {
  createCanvas(400, 600);
  resetGame();
}

function draw() {
  background(235, 245, 255);

  if (gameState === "start") {
    drawStartScreen();
  } else if (gameState === "play") {
    playGame();
  } else {
    drawGameOverScreen();
  }
}

// put everything back to the beginning
function resetGame() {
  player = new Player(200, 480);
  platforms = [];
  score = 0;

  // a safe platform right under the player
  platforms.push(new Platform(165, 540, "normal"));
  lastSolidY = 540;
  spawnPlatforms();
}

// add new platforms above the screen until it is full
function spawnPlatforms() {
  while (lastSolidY > -50) {
    // the gap (60-110) is always smaller than the jump height (~150),
    // so there is always a reachable platform
    lastSolidY -= random(60, 110);
    let type = "normal";
    if (random() < 0.25) {
      type = "moving";
    }
    platforms.push(new Platform(random(0, width - 70), lastSolidY, type));

    // sometimes add an extra breaking platform as a trap
    if (random() < 0.25) {
      platforms.push(new Platform(random(0, width - 70), lastSolidY + 35, "breaking"));
    }
  }
}

function playGame() {
  player.update();

  // update platforms and check if the player landed on one
  for (const p of platforms) {
    p.update();
    if (p.isLandedOnBy(player)) {
      if (p.type === "breaking") {
        p.broken = true; // no bounce, it just breaks
      } else {
        player.y = p.y - player.footOffset; // stand exactly on top
        player.jump();
      }
    }
  }

  // scroll: when the player goes above the line, move the world down instead
  if (player.y < SCROLL_LINE) {
    const shift = SCROLL_LINE - player.y;
    player.y = SCROLL_LINE;
    for (const p of platforms) {
      p.y += shift;
    }
    lastSolidY += shift;
    score += shift;
  }

  spawnPlatforms();

  // remove platforms below the screen
  // (loop backwards so splice doesn't skip any)
  for (let i = platforms.length - 1; i >= 0; i--) {
    if (platforms[i].y > height) {
      platforms.splice(i, 1);
    }
  }

  // draw everything
  for (const p of platforms) {
    p.show();
  }
  player.show();
  drawScore();

  // lose: the player fell off the bottom of the screen
  if (player.y - player.footOffset > height) {
    bestScore = max(bestScore, floor(score / 10));
    gameState = "over";
  }
}

function drawScore() {
  fill(40);
  textSize(20);
  textAlign(LEFT, TOP);
  text("Score: " + floor(score / 10), 10, 10);
}

function drawStartScreen() {
  textAlign(CENTER, CENTER);
  fill(40);
  textSize(44);
  text("Jelly Jump", width / 2, 130);

  // a bouncing cube as decoration
  const demo = new Player(width / 2, 290 + sin(frameCount * 0.08) * 25);
  demo.show();

  textSize(18);
  text("← → or A / D to move", width / 2, 410);
  text("Green: normal   Blue: moving   Brown: breaks", width / 2, 445);
  textSize(22);
  text("Press SPACE to start", width / 2, 510);
}

function drawGameOverScreen() {
  textAlign(CENTER, CENTER);
  fill(200, 60, 60);
  textSize(44);
  text("Game Over", width / 2, 190);

  fill(40);
  textSize(24);
  text("Score: " + floor(score / 10), width / 2, 280);
  text("Best: " + bestScore, width / 2, 320);
  textSize(20);
  text("Press SPACE to play again", width / 2, 420);
}

// SPACE starts the game from the start screen or the game over screen
function keyPressed() {
  if (key === " " && gameState !== "play") {
    resetGame();
    gameState = "play";
  }
  return false; // stop the browser from scrolling the page with the keys
}
