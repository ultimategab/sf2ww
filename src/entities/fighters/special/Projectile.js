import { PROJECTILE_SCREEN_MARGIN, ProjectileVelocity } from '../../../constants/projectile.js';
import { ENABLE_DEBUG, FRAME_TIME, SCREEN_WIDTH } from '../../../constants/game.js';
import { gameState } from '../../../state/gameState.js';
import { boxOverlap, getActualBoxDimensions } from '../../../utils/collisions.js';
import { drawBox } from '../../../utils/entityDebug.js';
import { ProjectileImpact } from '../shared/ProjectileImpact.js';

export class Projectile {
  animationFrame = 0;
  frame = 0;
  age = 0;
  attackStruck = false;

  constructor(fighter, time, onEnd) {
    this.fighter = fighter;
    this.state = fighter.states[fighter.currentState];
    this.direction = fighter.direction;
    this.onEnd = onEnd;

    const { projectile, strength } = this.state;
    this.currentAnimation = projectile.animations?.[strength] ?? projectile.animation;
    this.animation = fighter.animations[this.currentAnimation];
    this.velocity = projectile.offsets ? 0 : ProjectileVelocity[strength];
    this.position = {
      x: fighter.position.x + projectile.x * this.direction,
      y: fighter.position.y + projectile.y,
    };

    this.setAnimationFrame(0);
    this.createdAt = time.previous;
  }

  setAnimationFrame(frame) {
    this.animationFrame = frame;
    const [key, delay, sound] = this.animation[frame];
    this.frameDelay = delay;
    this.boxes = this.fighter.getBoxes(key);
    if (sound) this.fighter.playAnimationSound(sound);
  }

  endFlame(time, blocked) {
    const { frames, hitDelay, blockDelay } = this.state.projectile.closing;
    this.endTime = time.previous + (blocked ? blockDelay : hitDelay) * FRAME_TIME;
    this.frame = 0;
    this.setAnimationFrame(this.animation.length - frames);
  }

  remove(time, impact = false) {
    if (this.fighter.projectile !== this) return;

    this.fighter.projectile = undefined;
    this.onEnd(this);

    if (impact && this.velocity) {
      const { x, y } = this.position;
      const { id } = gameState.fighters[this.fighter.playerId];
      this.fighter.addEntity(ProjectileImpact, x, y, this.direction, id, time);
    }
  }

  hasCollidedWithOtherProjectile(other) {
    if (!other?.age || !other.boxes.hit.width) return false;

    return boxOverlap(
      getActualBoxDimensions(this.position, this.direction, this.boxes.hit),
      getActualBoxDimensions(other.position, other.direction, other.boxes.hit),
    );
  }

  updateMovement() {
    const offset = this.state.projectile.offsets?.[this.age];
    if (offset) {
      this.position.x = this.fighter.position.x + offset[0] * this.direction;
      this.position.y = this.fighter.position.y + offset[1];
    }
    this.position.x += this.velocity * this.direction;
  }

  updateAnimation() {
    this.frame += 1;
    if (this.frame < this.frameDelay) return false;

    this.frame = 0;
    let next = this.animationFrame + 1;
    if (next === this.animation.length) {
      if (this.endTime || !this.velocity) return true;
      next = this.state.projectile.loop;
    }

    this.setAnimationFrame(next);
    return false;
  }

  updateCollisions(time) {
    if (!this.age || !this.boxes.hit.width || this.attackStruck) return;

    const other = this.fighter.opponent.projectile;
    if (this.hasCollidedWithOtherProjectile(other)) {
      other.remove(time, true);
      return this.remove(time, true);
    }

    this.fighter.updateAttackBoxCollided(time, this);
    if (this.attackStruck && this.velocity) this.remove(time, true);
  }

  update(time, context, camera) {
    const { fighter } = this;
    if (fighter.projectile !== this) return;
    if (this.endTime && Math.round(time.previous) >= Math.round(this.endTime)) return this.remove(time);
    if (!this.velocity && fighter.states[fighter.currentState] !== this.state) return this.remove(time);

    if (time.previous > this.createdAt) {
      this.age += 1;
      this.updateMovement();
      const animationCompleted = this.updateAnimation();
      if (animationCompleted) {
        if (!this.endTime) this.remove(time);
        return;
      }
    }

    const x = this.position.x - camera.position.x;
    if (x < -PROJECTILE_SCREEN_MARGIN || x > SCREEN_WIDTH + PROJECTILE_SCREEN_MARGIN) {
      return this.remove(time);
    }

    this.updateCollisions(time);
  }

  draw(context, camera) {
    const [key] = this.animation[this.animationFrame];
    const [[[x, y, width, height], [originX, originY]]] = this.fighter.frames.get(key);

    context.scale(this.direction, 1);
    context.drawImage(
      this.fighter.image, x, y, width, height,
      Math.floor(this.position.x - camera.position.x) * this.direction - originX,
      Math.floor(this.position.y - camera.position.y) - originY,
      width, height,
    );
    context.setTransform(1, 0, 0, 1, 0, 0);

    if (ENABLE_DEBUG) drawBox(context, camera, this.position, this.direction, Object.values(this.boxes.hit), '#ff0000');
  }
}

