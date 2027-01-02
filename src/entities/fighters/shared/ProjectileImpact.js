import { FighterId } from '../../../constants/fighter.js';
import { ProjectileImpactFrames } from '../../../constants/projectile.js';
import { FRAME_TIME } from '../../../constants/game.js';
import { HitSplash } from './HitSplash.js';

export class ProjectileImpact extends HitSplash {
  constructor(x, y, direction, fighterId, time, onEnd) {
    super(x, y, 0, onEnd);

    this.direction = direction;
    this.animationFrame = 0;
    this.animationTimer = time.previous;

    const fire = fighterId === FighterId.DHALSIM;

    this.frames = fire ? ProjectileImpactFrames.FIRE : ProjectileImpactFrames.BLUE;
    this.animation = fire ? [0, 1, 2] : [0, 0, 1, 2];
  }

  update(time) {
    if (this.animationFrame >= this.animation.length) return;

    const elapsed = Math.round((time.previous - this.animationTimer) / FRAME_TIME);
    this.animationFrame = Math.floor(elapsed / 5);

    if (this.animationFrame >= this.animation.length) this.onEnd(this);
  }

  draw(context, camera) {
    if (this.animationFrame >= this.animation.length) return;

    const frame = this.animation[this.animationFrame];
    const [[x, y, width, height], [originX, originY]] = this.frames[frame];

    context.save();
    context.translate(
      Math.floor(this.position.x - camera.position.x),
      Math.floor(this.position.y - camera.position.y),
    );
    context.scale(this.direction, 1);
    context.drawImage(
      this.image,
      x,
      y,
      width,
      height,
      -originX,
      -originY,
      width,
      height,
    );
    context.restore();
  }
}
