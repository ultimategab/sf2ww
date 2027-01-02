import { FRAME_TIME } from '../constants/game.js';
import { SelectFighters, VersusDelay } from '../constants/selection.js';
import { playSound, stopSound } from '../engine/soundHandler.js';
import { gameState } from '../state/gameState.js';
import { drawFrame } from '../utils/context.js';
import { BattleScene } from './BattleScene.js';

export class VersusScene {
  startedAt = undefined;
  framesElapsed = 0;

  frames = new Map([
    ['versus',          [180, 312, 192,  64]],

    ['blanka',          [280,   8, 128, 112]],
    ['chunli',          [144, 160, 128, 112]],
    ['dhalsim',         [416, 160, 128, 112]],
    ['ehonda',          [144,   8, 128, 112]],
    ['guile',           [416,   8, 128, 112]],
    ['ken',             [  8, 160, 128, 112]],
    ['ryu',             [  8,   8, 128, 112]],
    ['zangief',         [280, 160, 128, 112]],
    
    ['blanka-name',     [296, 128,  96,  16]],
    ['chunli-name',     [159, 280,  96,  16]],
    ['dhalsim-name',    [431, 280,  96,  16]],
    ['ehonda-name',     [159, 128,  96,  16]],
    ['guile-name',      [442, 128,  80,  16]],
    ['ken-name',        [ 46, 280,  64,  16]],
    ['ryu-name',        [ 47, 128,  48,  16]],
    ['zangief-name',    [295, 280,  96,  16]],

    ['portrait-border', [ 30, 337, 128,  14]],
  ]);

  constructor(changeScene) {
    this.changeScene = changeScene;
    this.image = document.querySelector('img[alt=\'versus\']');
    this.music = document.querySelector('audio#versus');
    playSound(this.music);
  }

  update(time) {
    if (this.startedAt === undefined) this.startedAt = time.previous;
    
    this.framesElapsed = Math.floor((time.previous - this.startedAt) / FRAME_TIME);

    if (this.framesElapsed < VersusDelay.DISPLAY + VersusDelay.FADE_OUT + VersusDelay.BLACK) return;

    stopSound(this.music);
    this.changeScene(BattleScene);
  }

  drawFrame(context, frameKey, x, y, direction = 1) {
    drawFrame(context, this.image, this.frames.get(frameKey), x, y, direction);
  }

  drawFighters(context) {
    for (const [fighterId, fighterState] of gameState.fighters.entries()) {
      const fighter = SelectFighters.find(({ id }) => id === fighterState.id);
      const frameKey = fighter.id.toLowerCase();

      this.drawFrame(context, frameKey, fighterId === 0 ? 16 : 368, 32, fighterId === 0 ? 1 : -1);
      this.drawFrame(context, 'portrait-border', fighterId === 0 ? 16 : 240, 130);
      this.drawFrame(context, `${frameKey}-name`, fighter.versusNameX[fighterId], 152);
    }
  }

  draw(context) {
    context.fillStyle = 'black';
    context.fillRect(0, 0, context.canvas.width, context.canvas.height);
    this.drawFrame(context, 'versus', 96, 144);
    this.drawFighters(context);

    if (this.framesElapsed >= VersusDelay.FADE_IN && this.framesElapsed < VersusDelay.DISPLAY) return;

    context.save();
    
    context.globalAlpha = this.framesElapsed < VersusDelay.FADE_IN
      ? 1 - Math.min(15, Math.floor(this.framesElapsed / 3)) / 15
      : Math.min(15, Math.floor((this.framesElapsed - VersusDelay.DISPLAY) / 3)) / 15;
    context.fillRect(0, 0, context.canvas.width, context.canvas.height);

    context.restore();
  }
}
