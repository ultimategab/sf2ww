import { HitSplash } from './HitSplash.js';

export class BloodSplash extends HitSplash {
  constructor(x, y, playerId, onEnd) {
    super(x, y, 0, onEnd);

    this.frames = [
      [[ 16, 159,  9, 11], [-7, -5]],
      [[ 44, 156, 16, 16], [ 0,  0]],
      [[ 76, 156, 25, 17], [10,  2]],
      [[111, 156, 31, 16], [16,  5]],
      [[154, 154, 24, 21], [15,  8]],
    ];

    this.animation = [
      0, 0, -1, 0, 1, -1, 1, 1, -1,
      2, 2, -1, 2, 2, -1, 3, 3, -1,
      3, 4, -1, 4, 4, -1, 4, 4,
    ];
  }

  initThrow(time, direction) {
    super.initThrow(time, -direction);
  }
}
