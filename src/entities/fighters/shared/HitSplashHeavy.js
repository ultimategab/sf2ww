import { HitSplash } from './HitSplash.js';

export class HitSplashHeavy extends HitSplash {
  constructor(x, y, playerId, onEnd) {
    super(x, y, playerId, onEnd);

    this.throwOrigins = [[5, 13], [14, 12], [14, 12], [16, 16]];

    this.frames = [
      [[ 13, 74, 15, 21], [ 7, 10]],
      [[ 39, 73, 27, 23], [13, 11]],
      [[ 75, 73, 27, 23], [13, 11]],
      [[110, 69, 32, 31], [16, 15]],

      [[167, 74, 15, 21], [ 7, 10]],
      [[193, 73, 27, 23], [13, 11]],
      [[229, 73, 27, 23], [13, 11]],
      [[264, 69, 32, 31], [16, 15]],
   ];
  }

  update(time) {
    super.update(time);
  }

  draw(context, camera) {
    super.draw(context, camera);
  }
}