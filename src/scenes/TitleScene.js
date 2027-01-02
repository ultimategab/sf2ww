import { FRAME_TIME } from '../constants/game.js';
import { Control } from '../constants/control.js';
import { IntroDelay, TitleDelay, TitleSubtitleOffsets } from '../constants/title.js';
import * as control from '../engine/InputHandler.js';
import { stopSound } from '../engine/soundHandler.js';
import { InsertCoin } from '../entities/overlays/InsertCoin.js';
import { gameState } from '../state/gameState.js';
import { drawFrame, drawText } from '../utils/context.js';
import { MiscFrames } from '../utils/MiscFrames.js';
import { PlayerSelectScene } from './PlayerSelectScene.js';

export class TitleScene {
  startedAt = undefined;
  startFrame = undefined;
  creditFrame = undefined;
  creditControlsDown = [false, false];
  creditPlayers = [false, false];
  creditPlayersAtStart = undefined;
  framesElapsed = 0;
  titleStartFrame = 0;
  startedFighters = [false, false];
  miscFrames = new MiscFrames();

  frames = new Map([
    ['logo-large',        [[  22,  203,  288,  111], [  0,   0]]],
    ['the-world-warrior', [[  46,  328,  241,   12], [  0,   0]]],
    ['logo-small',        [[  12,   57,  135,   61], [  0,   9]]],
    ['copyright',         [[ 107,  420,  118,    8], [  0,   0]]],

    ['logo-1',            [[  12,   57,  135,   61], [120,  46]]],
    ['logo-2',            [[ 157,   41,  136,   92], [120,  30]]],
    ['logo-3',            [[ 303,   24,  123,  127], [124,  14]]],
    ['logo-4',            [[ 436,   15,  104,  145], [137,   6]]],
    ['logo-5',            [[ 550,   16,   80,  142], [152,   9]]],
    ['logo-6',            [[ 640,   12,  112,  151], [135,   2]]],
    ['logo-7',            [[ 762,   18,  129,  139], [127,   7]]],
    ['logo-8',            [[ 901,   28,  147,  118], [118,  21]]],
    ['logo-9',            [[1067,   47,  144,   80], [120,  45]]],
    ['logo-10',           [[1221,   31,  153,  112], [118,  29]]],
    ['logo-11',           [[1384,   23,  140,  128], [127,  22]]],
    ['logo-12',           [[1534,   21,  118,  133], [135,  22]]],
    ['logo-13',           [[1662,   16,   80,  142], [152,  16]]],
    ['logo-14',           [[1752,   18,  106,  138], [135,  23]]],
    ['logo-15',           [[1868,   27,  118,  121], [127,  32]]],
    ['logo-16',           [[1996,   41,  128,   93], [125,  46]]],
    ['logo-17',           [[  22,  203,  288,  111], [ 48,  32]]],
    ['logo-18',           [[ 339,  203,  283,  177], [ 54,   0]]],
    ['logo-19',           [[ 661,  185,  251,  213], [ 66,   0]]],
    ['logo-20',           [[ 951,  179,  181,  224], [ 99,   0]]],
    ['logo-21',           [[1170,  180,  112,  222], [136,   0]]],
    ['logo-22',           [[1316,  182,  196,  218], [ 87,   0]]],
    ['logo-23',           [[1546,  185,  252,  213], [ 54,   0]]],
    ['logo-24',           [[1832,  202,  292,  179], [ 39,   0]]],
    ['logo-25',           [[  22,  476,  288,  112], [ 48,  32]]],
    ['logo-26',           [[ 334,  442,  292,  179], [ 45,   0]]],
    ['logo-27',           [[ 660,  430,  252,  202], [ 65,   0]]],
    ['logo-28',           [[ 946,  422,  190,  219], [ 99,   0]]],
    ['logo-29',           [[1170,  420,  112,  222], [136,   0]]],
    ['logo-30',           [[1324,  419,  181,  224], [102,   0]]],
    ['logo-31',           [[1552,  425,  240,  212], [ 79,   0]]],
    ['logo-32',           [[1840,  419,  276,  181], [ 58,   3]]],
  ]);

  constructor(changeScene, intro) {
    this.changeScene = changeScene;
    this.image = document.querySelector('img[alt=\'title\']');
    this.miscImage = document.querySelector('img[alt=\'game-text-fonts\']');
    this.insertCoin = new InsertCoin(this.image);
    this.music = document.querySelector('audio#intro');

    if (intro) {
      this.startedAt = intro.startedAt;
      this.titleStartFrame = intro.creditFrame ?? IntroDelay.SCROLL_END;
      this.framesElapsed = intro.framesElapsed - this.titleStartFrame;
      if (intro.creditFrame !== undefined) this.creditFrame = 0;
    } else if (gameState.credits > 0) this.creditFrame = 0;
  }

  startFighter(fighterId) {
    if (this.startFrame !== undefined || this.creditFrame === undefined) return;
    if (gameState.credits < 1) return;

    const bothPlayersCanStart =
      this.creditPlayers[0] && this.creditPlayers[1];

    const playerCanStart =
      bothPlayersCanStart ||
      (fighterId === 0 && this.creditPlayers[0]) ||
      (fighterId === 1 && this.creditPlayers[1]);

    if (!playerCanStart) return;

    this.creditPlayersAtStart = [...this.creditPlayers];
    this.startedFighters = [fighterId === 0, fighterId === 1];
    gameState.credits--;
    this.startFrame = this.framesElapsed;
    stopSound(this.music);
  }

  update(time) {
    if (this.startedAt === undefined) this.startedAt = time.previous;

    this.framesElapsed = Math.floor((time.previous - this.startedAt) / FRAME_TIME) - this.titleStartFrame;

    const creditControlsDown = [
      control.isControlDown(0, Control.COIN),
      control.isControlDown(1, Control.COIN),
    ];

    for (let fighterId = 0; fighterId < creditControlsDown.length; fighterId++) {
      if (creditControlsDown[fighterId] && !this.creditControlsDown[fighterId]) {
        this.creditPlayers[fighterId] = true;
      }
    }

    this.creditControlsDown = creditControlsDown;

    if (this.creditFrame === undefined && gameState.credits > 0) {
      this.creditFrame = this.framesElapsed;
    }

    for (let fighterId = 1; fighterId >= 0; fighterId--) {
      while (control.isStart(fighterId)) this.startFighter(fighterId);
    }

    if (this.startFrame === undefined || this.framesElapsed < this.startFrame + TitleDelay.FADE_OUT + TitleDelay.BLACK) return;

    this.changeScene(PlayerSelectScene, this.startedFighters);
  }

  drawFrame(context, frameKey, x, y) {
    const [dimensions, [offsetX, offsetY]] = this.frames.get(frameKey);
    drawFrame(context, this.image, dimensions, x + offsetX, y + offsetY);
  }

  drawLogo(context) {
    if (this.creditFrame !== undefined) {
      this.drawFrame(context, 'logo-large', 48, 32);
      this.drawFrame(context, 'the-world-warrior', 64, 146);
      this.drawFrame(context, 'copyright', 128, 192);

      return;
    }

    if (this.framesElapsed < TitleDelay.LOGO_HOLD) {
      this.drawFrame(context, 'logo-small', 120, 36);
    } else if (this.framesElapsed < TitleDelay.LOGO_HOLD + TitleDelay.LOGO_SPIN) {
      this.drawFrame(context, `logo-${this.framesElapsed - TitleDelay.LOGO_HOLD + 1}`, 0, 0);
    } else {
      this.drawFrame(context, 'logo-large', 48, 32);
    }

    const subtitleFrame = this.framesElapsed - TitleDelay.LOGO_HOLD - TitleDelay.SUBTITLE_START;

    if (subtitleFrame < 0) return;

    this.drawFrame(context, 'the-world-warrior', 65 + (TitleSubtitleOffsets[subtitleFrame] ?? -1), 146);

    if (subtitleFrame < TitleSubtitleOffsets.length) return;

    this.drawFrame(context, 'copyright', 128, 192);
  }

  drawPrompt(context) {
    if (this.creditFrame === undefined) {
      this.insertCoin.draw(context, this.framesElapsed + IntroDelay.SCROLL_END);
      return;
    }

    const creditPlayers = this.creditPlayersAtStart ?? this.creditPlayers;
    const prompt = creditPlayers[0] && creditPlayers[1]
      ? 'PUSH 1P OR 2P START.'
      : `PUSH ${creditPlayers[1] ? 2 : 1}P START.`;

    drawText(context, this.miscImage, this.miscFrames, prompt, (384 - prompt.length * 8) / 2, 168, 'self-test');

    drawText(context, this.miscImage, this.miscFrames, `CREDIT= ${gameState.credits}`, 296, 208, 'self-test');
  }

  drawFade(context) {
    if (this.startFrame === undefined) return;

    context.save();
    context.globalAlpha = this.framesElapsed - this.startFrame >= TitleDelay.FADE_OUT
      ? 1 : Math.min(15, Math.floor((this.framesElapsed - this.startFrame) / 3)) * 2 / 45;
    context.fillRect(0, 0, context.canvas.width, context.canvas.height);
    context.restore();
  }

  draw(context) {
    context.fillStyle = 'black';
    context.fillRect(0, 0, context.canvas.width, context.canvas.height);
    this.drawLogo(context);
    this.drawPrompt(context);
    this.drawFade(context);
  }
}
