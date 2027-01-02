import { FRAME_TIME } from '../constants/game.js';
import { SelfTestChecks, SelfTestDelay, VersionText, WarningDelay } from '../constants/title.js';
import * as control from '../engine/InputHandler.js';
import { drawFrame } from '../utils/context.js';
import { MiscFrames } from '../utils/MiscFrames.js';
import { WarningScene } from './WarningScene.js';

export class SelfTestScene {
  startedAt = undefined;
  framesElapsed = 0;
  fastForwardFrame = undefined;
  frames = new MiscFrames();

  constructor(changeScene) {
    this.changeScene = changeScene;
    this.image = document.querySelector('img[alt=\'game-text-fonts\']');
    this.fadeOutFrame = SelfTestDelay.VERSION + SelfTestDelay.VERSION_HOLD;
  }

  update(time) {
    if (this.startedAt === undefined) this.startedAt = time.previous;
    this.framesElapsed = Math.floor((time.previous - this.startedAt) / FRAME_TIME);

    if (this.fastForwardFrame === undefined && this.framesElapsed >= SelfTestDelay.VERSION
      && this.framesElapsed < this.fadeOutFrame && (control.isAttackButtonDown(0) || control.isAttackButtonDown(1))) {
      this.fastForwardFrame = this.framesElapsed;
      const remaining = Math.max(0, SelfTestDelay.VERSION + SelfTestDelay.VERSION_FADE_IN - this.framesElapsed);
      this.fadeOutFrame = this.framesElapsed + Math.ceil(remaining / WarningDelay.FAST_FADE_IN);
    }

    if (this.framesElapsed < this.fadeOutFrame + WarningDelay.FADE_OUT + SelfTestDelay.BLACK) return;

    this.changeScene(WarningScene);
  }

  drawText(context, text, x, y, font = 'self-test') {
    for (let letter = 0; letter < text.length; letter++) {
      drawFrame(context, this.image, this.frames.get(`${font}-${text.charAt(letter)}`), x + letter * 8, y);
    }
  }

  drawTests(context) {
    if (this.framesElapsed >= SelfTestDelay.FINISH + SelfTestDelay.FADE_OUT) return;

    for (let line = 0; line < SelfTestChecks.length; line++) {
      const [text, startFrame, finishFrame] = SelfTestChecks[line];

      if (this.framesElapsed < startFrame) continue;

      this.drawText(context, text, 136, 80 + line * 8);

      if (this.framesElapsed >= finishFrame) this.drawText(context, 'RAM OK', 192, 80 + line * 8);
    }

    context.globalAlpha = Math.max(0, this.framesElapsed - SelfTestDelay.FINISH) / SelfTestDelay.FADE_OUT;
    context.fillRect(0, 0, context.canvas.width, context.canvas.height);
  }

  drawVersion(context) {
    let versionFrame = this.framesElapsed - SelfTestDelay.VERSION;
    if (this.fastForwardFrame !== undefined) {
      versionFrame += (this.framesElapsed - this.fastForwardFrame) * (WarningDelay.FAST_FADE_IN - 1);
    }

    if (versionFrame < 0 || this.framesElapsed >= this.fadeOutFrame + WarningDelay.FADE_OUT) return;

    for (let line = 0; line < VersionText.length; line++) {
      this.drawText(context, VersionText[line], 80, 88 + line * 16, 'version');
    }

    context.globalAlpha = this.framesElapsed < this.fadeOutFrame
      ? (15 - Math.min(15, Math.floor(versionFrame * 15 / SelfTestDelay.VERSION_FADE_IN))) * 2 / 45
      : Math.min(15, Math.floor((this.framesElapsed - this.fadeOutFrame) / 3)) * 2 / 45;
    context.fillRect(0, 0, context.canvas.width, context.canvas.height);
  }

  draw(context) {
    context.fillStyle = 'black';
    context.fillRect(0, 0, context.canvas.width, context.canvas.height);
    context.save();
    this.drawTests(context);
    this.drawVersion(context);
    context.restore();
  }
}
