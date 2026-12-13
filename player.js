// The player: a Jelly Cube that falls with gravity, bounces on platforms
// and moves left/right with the keyboard.
class Player {
  constructor(x, y) {
    this.x = x;            // centre of the cube
    this.y = y;
    this.vy = 0;           // vertical speed (velocity y), positive = falling
    this.gravity = 0.4;    // added to vy every frame
    this.jumpForce = -11;  // negative = upward
    this.speed = 5;        // sideways speed in pixels per frame
    this.halfWidth = 25;   // half the cube's width after scaling
    this.footOffset = 29;  // distance from the centre to the bottom of the feet
  }

  // physics + controls: runs every frame
  update() {
    // gravity: speed grows downward, then we move by that speed
    this.vy += this.gravity;
    this.y += this.vy;

    // move left: left arrow or A (key code 65)
    if (keyIsDown(LEFT_ARROW) || keyIsDown(65)) {
      this.x -= this.speed;
    }
    // move right: right arrow or D (key code 68)
    if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) {
      this.x += this.speed;
    }

    // wrap around: leave one side, come back on the other
    if (this.x < -this.halfWidth) {
      this.x = width + this.halfWidth;
    }
    if (this.x > width + this.halfWidth) {
      this.x = -this.halfWidth;
    }
  }

  // shoot upward
  jump() {
    this.vy = this.jumpForce;
  }

  // y position of the feet, used for landing checks
  bottom() {
    return this.y + this.footOffset;
  }

  // draw the cube at half size, centred on (this.x, this.y)
  show() {
    push();
    translate(this.x, this.y);
    scale(0.5);
    this.drawCharacter(0, 0);
    pop();
  }

  // the Jelly Cube from the character assignment, drawn around (x, y)
  drawCharacter(x, y) {
    rectMode(CENTER);
    noStroke();

    // feet (drawn first so the body covers their top half)
    fill(60, 140, 200);
    ellipse(x - 25, y + 50, 30, 16);
    ellipse(x + 25, y + 50, 30, 16);

    // body
    fill(100, 200, 255);
    rect(x, y, 100, 100, 20);

    // shine
    fill(255, 255, 255, 150);
    ellipse(x - 28, y - 32, 18, 10);

    // eyes
    fill(255);
    circle(x - 22, y - 15, 26);
    circle(x + 22, y - 15, 26);

    // pupils
    fill(0);
    circle(x - 22, y - 13, 10);
    circle(x + 22, y - 13, 10);

    // mouth
    noFill();
    stroke(0);
    strokeWeight(3);
    arc(x, y + 15, 30, 20, 0, PI);
    noStroke();
  }
}
