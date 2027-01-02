import { BonusDelay, RoundDelay, RoundState } from '../../constants/battle.js';
import { FighterId } from '../../constants/fighter.js';
import { SCREEN_WIDTH } from '../../constants/game.js';
import { gameState } from '../../state/gameState.js';
import { drawFrame, drawText } from '../../utils/context.js';

export class RoundAnnouncement {
  constructor({ image, frames }) {
    this.image = image;
    this.frames = frames;
  }

  drawFrame(context, frameKey, x, y) {
    drawFrame(context, this.image, this.frames.get(frameKey), x, y);
  }

  drawAnnouncementFrame(context, frameKey, left, animationProgress) {
    const [sourceX, sourceY, width, height] = this.frames.get(frameKey);

    for (let offsetY = 0; offsetY < height; offsetY += 16) {
      for (let offsetX = 0; offsetX < width; offsetX += 16) {
        const blockWidth = Math.min(16, width - offsetX);
        const blockHeight = Math.min(16, height - offsetY);
        const blockCenterX = left + offsetX + blockWidth / 2 - SCREEN_WIDTH / 2;
        const blockCenterY = offsetY + blockHeight / 2 - height / 2;

        context.drawImage(
          this.image,
          sourceX + offsetX, sourceY + offsetY, blockWidth, blockHeight,
          Math.round(SCREEN_WIDTH / 2 + blockCenterX * animationProgress - blockWidth / 2),
          Math.round(96 + blockCenterY * animationProgress - blockHeight / 2),
          blockWidth, blockHeight,
        );
      }
    }
  }

  drawRoundStart(context, roundNumber, battleNumber, roundTime) {
    const roundFrames = ['round'];
    for (const digit of String(roundNumber)) roundFrames.push(`round-${digit}`);

    let textWidth = (roundFrames.length - 1) * 8;
    for (const frameKey of roundFrames) textWidth += this.frames.get(frameKey)[2];

    let left = (SCREEN_WIDTH - textWidth) / 2;
    const animationProgress = Math.max(0, Math.min(1, roundTime / 16, (RoundDelay.ROUND - roundTime) / 16));

    for (const frameKey of roundFrames) {
      this.drawAnnouncementFrame(context, frameKey, left, animationProgress);
      left += this.frames.get(frameKey)[2] + 8;
    }

    const battle = `BATTLE ${String(battleNumber).padStart(2, '0')}`;
    drawText(context, this.image, this.frames, battle, SCREEN_WIDTH / 2 - battle.length * 4, 120);
  }

  drawFight(context, roundTime) {
    const [, , width] = this.frames.get('fight!');
    this.drawAnnouncementFrame(context, 'fight!', (SCREEN_WIDTH - width) / 2, Math.min(1, roundTime / 8));
  }

  drawWinner(context, winnerId) {
    let fighterName = gameState.fighters[winnerId].id;
    if (fighterName === FighterId.CHUNLI) fighterName = 'CHUN LI';
    else if (fighterName === FighterId.EHONDA) fighterName = 'E.HONDA';

    const text = `${fighterName} WIN!`;
    const left = SCREEN_WIDTH / 2 - text.length * 6;

    for (const index in text) this.drawFrame(context, `score-${text.charAt(index)}`, left + index * 12, 96);
  }

  drawBonus(context, bonus, framesElapsed = BonusDelay.TOTAL) {
    for (const [frameKey, score, y, delay] of [
      ['time',  bonus.time,  48, BonusDelay.TIME],
      ['vital', bonus.vital, 64, BonusDelay.VITAL],
      ['total', bonus.total, 88, BonusDelay.TOTAL],
    ]) {
      if (framesElapsed < delay) continue;

      this.drawFrame(context, frameKey, 128, y);
      const strScore = String(score);

      for (const index in strScore) {
        this.drawFrame(context, `time-${strScore.charAt(index)}`, 256 - strScore.length * 16 + index * 16, y);
      }
    }
  }

  draw(context, _, { roundState, roundTime, roundNumber, battleNumber, winnerId, bonus }) {
    switch (roundState) {
      case RoundState.ROUND:
        this.drawRoundStart(context, roundNumber, battleNumber, roundTime);
      break;
      case RoundState.FIGHT:
        this.drawFight(context, roundTime);
      break;
      case RoundState.TIME_OVER:
        this.drawFrame(context, 'time-over', 160, 80);
      break;
      case RoundState.DRAW:
        this.drawFrame(context, 'draw-game', 162, 80);
      break;
      case RoundState.WINNER:
        this.drawWinner(context, winnerId);
      break;
      case RoundState.BONUS:
        this.drawBonus(context, bonus, Math.round(roundTime));
      break;
      case RoundState.BONUS_WAIT:
        this.drawBonus(context, bonus);
      break;
      case RoundState.FADE_OUT:
        if (winnerId === null) this.drawFrame(context, 'draw-game', 162, 80);
        else this.drawBonus(context, bonus);
      break;
    }
  }
}
