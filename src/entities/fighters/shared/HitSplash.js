import { FRAME_TIME } from '../../../constants/game.js';

export class HitSplash {
  constructor(x, y, playerId, onEnd) {
    this.image = document.querySelector("img[alt=\"decals\"]");
    this.position = { x, y };
    this.playerId = playerId;
    this.onEnd = onEnd;

    this.frames = [];
    this.animationFrame = -1;
    this.animationTimer = 0;
  }

  initThrow(time, direction) {
    this.direction = direction;
    this.animationFrame = 0;
    this.animationTimer = time.previous;
    this.animation ??= [0, 0, 0, 1, 1, 1, 1, 2, 2, 3, 3, 3, 3];
  }

  update(time) {
    if (this.animation) {
      const frame = Math.round((time.previous - this.animationTimer) / FRAME_TIME);

      if (frame >= this.animation.length) return this.onEnd(this);

      this.animationFrame = this.animation[frame];
      return;
    }

    if (time.previous < this.animationTimer + 4 * FRAME_TIME) return;

    this.animationFrame += 1;
    this.animationTimer = time.previous;

    if (this.animationFrame >= 4) this.onEnd(this);
  }

  draw(context, camera) {
    if (this.animationFrame < 0) return;

    const [[x, y, width, height], origin] = this.frames[this.animationFrame + this.playerId * 4];
    const [originX, originY] = this.animation && this.throwOrigins ? this.throwOrigins[this.animationFrame] : origin;
    const direction = this.direction ?? 1;

    if (direction === -1) context.scale(-1, 1);

    context.drawImage(
      this.image,
      x,
      y,
      width,
      height,
      Math.floor(this.position.x - camera.position.x) * direction - originX,
      Math.floor(this.position.y - camera.position.y - originY),
      width,
      height,
    );

    if (direction === -1) context.scale(-1, 1);
  }
}