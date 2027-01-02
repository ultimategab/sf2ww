import { FRAME_TIME } from '../constants/game.js';
import { ResultDelay, WinnerQuotes } from '../constants/battle.js';
import { playSound, stopSound } from '../engine/soundHandler.js';
import { gameState } from '../state/gameState.js';
import { drawFrame } from '../utils/context.js';
import { MiscFrames } from '../utils/MiscFrames.js';
import { PlayerSelectScene } from './PlayerSelectScene.js';

export class ResultScene {
  startedAt = undefined;
  framesElapsed = 0;
  frames = new MiscFrames();

  portraitFrames = new Map([
    ['blanka',          [   8,   8, 128, 112]],
    ['chunli',          [   8, 488, 128, 112]],
    ['dhalsim',         [   8, 248, 128, 112]],
    ['ehonda',          [   8, 128, 128, 112]],
    ['guile',           [   8, 608, 128, 112]],
    ['ken',             [ 568, 368, 128, 112]],
    ['ryu',             [   8, 368, 128, 112]],
    ['zangief',         [ 708, 248, 128, 112]],
    ['portrait-border', [1128, 466, 128,  14]],
  ]);

  hurtFrames = new Map([
    ['blanka', [
      [ 148,   8, 128, 112],
      [ 288,   8, 128, 112],
      [ 428,   8, 128, 112],
      [ 568,   8, 128, 112],
      [ 708,   8, 128, 112],
      [ 848,   8, 128, 112],
      [ 988,   8, 128, 112],
      [1128,   8, 128, 112],
    ]],
    ['chunli', [
      [ 148, 488, 128, 112],
      [ 288, 488, 128, 112],
      [ 428, 488, 128, 112],
      [ 568, 488, 128, 112],
      [ 708, 488, 128, 112],
      [ 848, 488, 128, 112],
    ]],
    ['dhalsim', [
      [ 148, 248, 128, 112],
      [ 288, 248, 128, 112],
      [ 428, 248, 128, 112],
      [ 568, 248, 128, 112],
    ]],
    ['ehonda', [
      [ 148, 128, 128, 112],
      [ 288, 128, 128, 112],
      [ 428, 128, 128, 112],
      [ 568, 128, 128, 112],
      [ 708, 128, 128, 112],
      [ 848, 128, 128, 112],
      [ 988, 128, 128, 112],
      [1128, 128, 128, 112],
    ]],
    ['guile', [
      [ 148, 608, 128, 112],
      [ 288, 608, 128, 112],
      [ 428, 608, 128, 112],
      [ 568, 608, 128, 112],
      [ 708, 608, 128, 112],
      [ 848, 608, 128, 112],
    ]],
    ['ken', [
      [ 708, 368, 128, 112],
      [ 848, 368, 128, 112],
      [ 988, 368, 128, 112],
    ]],
    ['ryu', [
      [ 148, 368, 128, 112],
      [ 288, 368, 128, 112],
      [ 428, 368, 128, 112],
    ]],
    ['zangief', [
      [ 848, 248, 128, 112],
      [ 988, 248, 128, 112],
      [1128, 248, 128, 112],
    ]],
  ]);

  constructor(changeScene, winnerId) {
    this.changeScene = changeScene;
    this.winnerId = winnerId;
    this.image = document.querySelector('img[alt=\'result\']');
    this.miscImage = document.querySelector('img[alt=\'game-text-fonts-and-health-bars\']');
    this.music = document.querySelector('audio#result');
    this.quote = WinnerQuotes[gameState.fighters[winnerId].id];
    this.fadeOutFrame = this.quote[1].length * ResultDelay.CHARACTER + ResultDelay.DISPLAY;

    const portraits = this.hurtFrames.get(gameState.fighters[1 - winnerId].id.toLowerCase());
    this.loserPortrait = portraits[Math.floor(Math.random() * portraits.length)];

    playSound(this.music);
  }

  update(time) {
    if (this.startedAt === undefined) this.startedAt = time.previous;

    this.framesElapsed = Math.floor((time.previous - this.startedAt) / FRAME_TIME);

    if (this.framesElapsed < this.fadeOutFrame + ResultDelay.FADE_OUT + ResultDelay.BLACK) return;

    stopSound(this.music);
    this.changeScene(PlayerSelectScene, [this.winnerId === 0, this.winnerId === 1]);
  }

  drawFighters(context) {
    for (const [fighterId, fighter] of gameState.fighters.entries()) {
      const portrait = fighterId === this.winnerId
        ? this.portraitFrames.get(fighter.id.toLowerCase())
        : this.loserPortrait;

      drawFrame(context, this.image, portrait, fighterId === 0 ? 16 : 368, 32, fighterId === 0 ? 1 : -1);
      drawFrame(context, this.image, this.portraitFrames.get('portrait-border'), fighterId === 0 ? 16 : 240, 130);
    }
  }

  drawQuote(context) {
    let x = this.quote[0];
    let y = 176;

    for (let letter = 0; letter < this.quote[1].length; letter++) {
      if (letter * ResultDelay.CHARACTER > this.framesElapsed) return;

      const character = this.quote[1].charAt(letter);

      if (character === '\n') {
        x = this.quote[0];
        y += 16;
        continue;
      }

      if (character !== ' ') {
        drawFrame(context, this.miscImage, this.frames.get(`quote-${character}`), x, y);
      }

      x += 12;
    }
  }

  draw(context) {
    context.fillStyle = 'black';
    context.fillRect(0, 0, context.canvas.width, context.canvas.height);
    this.drawFighters(context);
    this.drawQuote(context);

    if (this.framesElapsed >= ResultDelay.FADE_IN && this.framesElapsed < this.fadeOutFrame) return;

    context.save();
    context.globalAlpha = this.framesElapsed < ResultDelay.FADE_IN
      ? 1 - Math.min(15, Math.floor(this.framesElapsed / 3)) / 15
      : Math.min(15, Math.floor((this.framesElapsed - this.fadeOutFrame) / 3)) / 15;
    context.fillRect(0, 0, context.canvas.width, context.canvas.height);
    context.restore();
  }
}
