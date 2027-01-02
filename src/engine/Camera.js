import { FighterKnockoutWidth, FighterState } from '../constants/fighter.js';
import { SCROLL_BOUNDRY, STAGE_FLOOR, STAGE_HEIGHT, STAGE_PADDING, STAGE_WIDTH } from '../constants/stage.js';

export class Camera {
  throwScroll = false;
  throwShake = undefined;

  constructor(x, y, fighters) {
    this.position = { x, y };
    this.fighters = fighters;
    this.groundY = y;
    this.height = this.getHeight();
    this.previousFighterX = fighters.map((fighter) => fighter.position.x);
  }

  getHeight() {
    const height = STAGE_FLOOR - Math.min(this.fighters[0].position.y, this.fighters[1].position.y);

    return Math.min(this.groundY, Math.max(0, Math.floor(height / 8)));
  }

  updateHeight(thrown) {
    if (!thrown) {
      this.throwShake = undefined;
      this.height = this.getHeight();
      this.position.y = this.groundY - this.height;
      return;
    }

    const move = thrown.throwImpact;
    if (!move) return;

    if (this.throwShake === undefined) {
      if (move.slam) this.throwShake = 0;
      else if (move.shakeDelay !== undefined) this.throwShake = move.shakeDelay;
      else if (move.minHeight && thrown.currentState === FighterState.KO_IMPACT) this.throwShake = thrown.throwFrame;
    }

    const elapsed = this.throwShake === undefined ? 0 : thrown.throwFrame - this.throwShake;
    const shake = elapsed > 0 && elapsed < 64 && elapsed % 2 === 0;

    if (!shake && (elapsed !== 1 || (move.minHeight && !move.slam))) {
      this.height += Math.max(-2, Math.min(this.getHeight() - this.height, 2));
    }

    this.position.y = this.groundY - this.height;
    if (shake) this.position.y -= 3;
  }

  updateKnockbackScroll(context) {
    const [first, second] = this.fighters;
    const left  = first.position.x <= second.position.x ? first : second;
    const right = left === first ? second : first;
    const minX = Math.floor(right.position.x) + FighterKnockoutWidth[right.constructor.name] + 64 - context.canvas.width;
    const maxX = Math.floor(left.position.x)  - FighterKnockoutWidth[left.constructor.name]  - 64;
    const target = minX > maxX ? Math.floor((minX + maxX) / 2) : Math.max(minX, Math.min(this.position.x, maxX));
    const speed = 6;

    this.position.x += Math.max(-speed, Math.min(target - this.position.x, speed));
  }

  update(time, context) {
    const thrown = this.fighters.find(fighter => fighter.isBeingThrown());
    const recoil = this.fighters.some(fighter => fighter.isRecoiling());
    this.updateHeight(thrown);

    const previousX = this.position.x;
    const lowX =  Math.min(this.fighters[1].position.x, this.fighters[0].position.x);
    const highX = Math.max(this.fighters[1].position.x, this.fighters[0].position.x);
    
    const movementX = this.fighters.map((fighter, index) => fighter.position.x - this.previousFighterX[index]);
    const moving = movementX.some(distance => distance !== 0);
    this.previousFighterX = this.fighters.map(fighter => fighter.position.x);

    if (thrown || recoil) {
      if (thrown || moving) this.updateKnockbackScroll(context);
    } else if (highX - lowX > context.canvas.width - SCROLL_BOUNDRY * 2) {
      this.position.x += (movementX[0] + movementX[1]) / 2;
    } else {
      let scrollMovementX = 0;
      for (const [index, fighter] of this.fighters.entries()) {
        const velocityX = (fighter.velocity.x + fighter.slideVelocity) * fighter.direction;
        if ((fighter.position.x < this.position.x + SCROLL_BOUNDRY && velocityX < 0 && movementX[index] < 0) || (fighter.position.x > this.position.x + context.canvas.width - SCROLL_BOUNDRY && velocityX > 0 && movementX[index] > 0)) {
          if (Math.abs(movementX[index]) > Math.abs(scrollMovementX)) scrollMovementX = movementX[index];
        }
      }
      this.position.x += scrollMovementX;
    }

    if (moving && !thrown && !recoil && !this.throwScroll) this.updateFighterConstraints(time, context, previousX);
    this.throwScroll = Boolean(thrown) || (this.throwScroll && !moving);

    if (this.position.x < STAGE_PADDING) this.position.x = STAGE_PADDING;
    if (this.position.x > STAGE_WIDTH + STAGE_PADDING - context.canvas.width) this.position.x = STAGE_WIDTH + STAGE_PADDING - context.canvas.width;
    if (this.position.y < 0) this.position.y = 0;
    if (this.position.y > STAGE_HEIGHT - context.canvas.height) this.position.y = STAGE_HEIGHT - context.canvas.height;
  }

  updateFighterConstraints(time, context, previousX) {
    let minScroll = -Infinity;
    let maxScroll = Infinity;
    let nextMin = -Infinity;
    let nextMax = Infinity;

    for (const fighter of this.fighters) {
      const margin = FighterKnockoutWidth[fighter.constructor.name];
      const x = Math.floor(fighter.position.x - previousX);
      const nextX = fighter.position.x - previousX + fighter.velocity.x * fighter.direction * time.secondsPassed;

      minScroll = Math.max(minScroll, x + margin - context.canvas.width);
      maxScroll = Math.min(maxScroll, x - margin);
      nextMin = Math.max(nextMin, nextX + margin - context.canvas.width);
      nextMax = Math.min(nextMax, nextX - margin);
    }

    let scroll = this.position.x - previousX;
    if (nextMin <= nextMax) scroll = Math.max(nextMin, Math.min(scroll, nextMax));
    if (minScroll <= maxScroll) scroll = Math.max(minScroll, Math.min(scroll, maxScroll));
    this.position.x = previousX + scroll;
  }
}
