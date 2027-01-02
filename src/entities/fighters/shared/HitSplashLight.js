import { HitSplash } from './HitSplash.js';

export class HitSplashLight extends HitSplash {
  constructor(x, y, playerId, onEnd) {
    super(x, y, playerId, onEnd);

    this.frames = [
      [[ 16, 12,  9, 10], [ 6,  7]],
      [[ 46, 12, 13, 11], [ 7,  7]],
      [[ 82, 12, 13, 11], [ 7,  7]],
      [[116,  8, 20, 19], [11, 11]],
   
      [[170, 12,  9, 10], [ 6,  7]],
      [[200, 12, 13, 11], [ 7,  7]],
      [[236, 12, 13, 11], [ 7,  7]],
      [[270,  8, 20, 19], [11, 11]],
    ];
  }

  update(time) {
    super.update(time);
  }

  draw(context, camera) {
    super.draw(context, camera);
  }
}