import { TitleDelay } from '../../constants/title.js';
import { drawFrame } from '../../utils/context.js';

export class InsertCoin {
  frames = [
    [ 12, 354, 96, 8], [118, 354, 96, 8], [224, 354, 96, 8],
    [ 12, 376, 96, 8], [118, 376, 96, 8], [224, 376, 96, 8],
    [ 12, 398, 96, 8], [118, 398, 96, 8], [224, 398, 96, 8],
  ];

  constructor(image) {
    this.image = image;
  }

  draw(context, frame) {
    const elapsed = frame - TitleDelay.INSERT_COIN_START;

    if (elapsed < 0 || Math.floor(elapsed / TitleDelay.INSERT_COIN) % 2 !== 0) return;

    const index = Math.min(Math.floor(elapsed / TitleDelay.INSERT_COIN_FADE), this.frames.length - 1);

    drawFrame(context, this.image, this.frames[index], 144, 168);
  }
}
