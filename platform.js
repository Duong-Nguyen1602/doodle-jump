// A platform the player can land on.
// type is "normal" (stays still), "moving" (slides left/right)
// or "breaking" (breaks and falls when jumped on).
class Platform {
  constructor(x, y, type) {
    this.x = x;          // left edge
    this.y = y;          // top edge
    this.w = 70;         // width
    this.h = 12;         // height
    this.type = type;
    this.speed = random(1, 2.5) * random([-1, 1]); // only used by moving platforms
    this.broken = false;
    this.fallSpeed = 0;  // only used after a breaking platform breaks
  }

  // movement: runs every frame
  update() {
    // moving platforms slide sideways and turn around at the edges
    if (this.type === "moving") {
      this.x += this.speed;
      if (this.x <= 0 || this.x + this.w >= width) {
        this.speed *= -1;
        this.x = constrain(this.x, 0, width - this.w);
      }
    }

    // a broken platform falls down faster and faster
    if (this.broken) {
      this.fallSpeed += 0.5;
      this.y += this.fallSpeed;
    }
  }

  // true when the player lands on top of this platform in this frame
  isLandedOnBy(player) {
    if (this.broken) {
      return false;
    }
    const falling = player.vy > 0;
    const overlapX =
      player.x + player.halfWidth > this.x &&
      player.x - player.halfWidth < this.x + this.w;
    const feetNow = player.bottom();
    const feetBefore = feetNow - player.vy; // where the feet were last frame
    const crossedTop = feetBefore <= this.y && feetNow >= this.y;
    return falling && overlapX && crossedTop;
  }

  show() {
    rectMode(CORNER);
    noStroke();

    // a different colour for each type
    if (this.type === "normal") {
      fill(90, 190, 90);    // green
    } else if (this.type === "moving") {
      fill(70, 130, 230);   // blue
    } else {
      fill(160, 110, 60);   // brown
    }
    rect(this.x, this.y, this.w, this.h, 6);

    // a crack line so breaking platforms are recognisable
    if (this.type === "breaking") {
      stroke(90, 60, 30);
      strokeWeight(2);
      line(this.x + 30, this.y, this.x + 38, this.y + this.h);
      noStroke();
    }
  }
}
