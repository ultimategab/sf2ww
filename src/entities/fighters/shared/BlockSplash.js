import { FRAME_TIME } from '../../../constants/game.js';
import { HitSplash } from './HitSplash.js';

export class BlockSplash extends HitSplash {
  constructor(x, y, playerId, onEnd) {
    super(x, y, 0, onEnd);

    this.frames = [
      [[ 15, 123, 11, 11], [ 7,  7]],
      [[ 45, 118, 15, 21], [ 8, 10]],
      [[ 77, 118, 23, 20], [12, 11]],
      [[111, 113, 31, 30], [15, 14]],
      [[150, 112, 32, 32], [16, 16]],
    ];
  }

  update(time) {
    if (time.previous < this.animationTimer + 6 * FRAME_TIME) return;

    this.animationFrame += 1;
    this.animationTimer = time.previous;

    if (this.animationFrame >= this.frames.length) this.onEnd(this);
  }
}
