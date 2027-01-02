import { HitSplash } from './HitSplash.js';

export class HitSplashMedium extends HitSplash {
  constructor(x, y, playerId, onEnd) {
    super(x, y, playerId, onEnd);

    this.throwOrigins = [[8, 8], [12, 9], [12, 9], [14, 13]];

    this.frames = [
      [[ 13, 41, 14, 15], [ 7,  7]],
      [[ 42, 39, 21, 19], [10,  9]],
      [[ 78, 39, 21, 19], [10,  9]],
      [[113, 36, 27, 25], [13, 12]],

      [[167, 41, 14, 15], [ 7,  7]],
      [[196, 39, 21, 19], [10,  9]],
      [[232, 39, 21, 19], [10,  9]],
      [[267, 36, 27, 25], [13, 12]],
    ];
  }

  update(time) {
    super.update(time);
  }

  draw(context, camera) {
    super.draw(context, camera);
  }
}