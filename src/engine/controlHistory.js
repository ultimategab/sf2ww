import { Control } from '../constants/control.js';
import { FighterAttackType, SpecialMoveMotion } from '../constants/fighter.js';
import { FRAME_TIME } from '../constants/game.js';
import * as control from './InputHandler.js';

const buttons = {
  [FighterAttackType.PUNCH]: [Control.LIGHT_PUNCH, Control.MEDIUM_PUNCH, Control.HEAVY_PUNCH],
  [FighterAttackType.KICK]:  [Control.LIGHT_KICK,  Control.MEDIUM_KICK,  Control.HEAVY_KICK ],
};

const attackButtons = Object.values(buttons).flat();
const rapidDelays = [15, 10, 5];

const motionDelays = [10, 8, 8, 11, 8, 8, 9, 8, 9, 8, 8, 10, 8, 8, 11, 13, 8, 15, 9, 8, 10, 12, 8, 8, 11, 8, 9, 8, 14, 12, 8, 10];
const rotationDelays = [8, 8, 9, 8, 8, 10, 13, 8, 9, 9, 8, 8, 11, 8, 10, 14, 8, 12, 10, 8, 8, 12, 11, 11, 9, 8, 8, 8, 8, 10, 8, 15];
const chargeDelays = [8, 9, 8, 10, 8, 11, 8, 9, 8, 10, 8, 11, 8, 12, 8, 13, 8, 14, 8, 15, 8, 9, 8, 10, 8, 11, 8, 12, 8, 9, 8, 10];
const rushDelays = [8, 9, 8, 10, 8, 11, 8, 12, 8, 9, 8, 10, 8, 11, 8, 13, 8, 9, 8, 10, 8, 11, 8, 14, 8, 9, 8, 10, 8, 12, 8, 15];
const rotation = [6, 2, 4, 8];

export class ControlHistory {
  buttons = {};
  motions = new Map();
  frame = 0;
  direction = 5;

  constructor(specialMoves) {
    this.specialMoves = specialMoves;
  }

  pollControl(time, playerId, direction) {
    const frame = Math.round(time.previous / FRAME_TIME);
    const forward = control.isForward(playerId, direction);
    const back = control.isBackward(playerId, direction);
    const down = control.isDown(playerId);
    const up = control.isUp(playerId);

    this.direction = 5 + (forward ? 1 : 0) - (back ? 1 : 0) + (up ? 3 : 0) - (down ? 3 : 0);
    this.pollButtons(playerId, frame);

    for (const move of this.specialMoves) {
      if (move.presses || move.motion === SpecialMoveMotion.THREE_PUNCHES) continue;

      if (!this.motions.has(move)) this.motions.set(move, { step: 0 });
      const input = this.motions.get(move);

      if (move.charge) {
        const held = move.motion === SpecialMoveMotion.CHARGE_BACK ? back : down;
        this.updateCharge(move, input, frame, held);
      } else this.updateMotion(move, input, frame, this.direction);
    }

    this.frame = frame;
  }

  pollButtons(playerId, frame) {
    for (const [index, button] of attackButtons.entries()) {
      const input = this.buttons[button] ??= { down: false, taps: 0 };
      const held = Boolean(control.isControlDown(playerId, button));
      const count = control.getKeyPressCount(playerId, button);
      const taps = count - (input.count ?? count);
      input.count = count;
      if (held === input.down && !taps) continue;

      input.down = held;
      input.frame = frame;
      input.pressed = held || taps > 0;
      if (!input.pressed) continue;

      const delay = rapidDelays[index % 3];
      if (frame - input.lastPress > delay) input.taps = 0;
      input.taps += Math.max(1, taps);
      input.lastPress = frame;
    }
  }

  getMotionDelay(move) {
    let delays = motionDelays;
    if (move.motion === SpecialMoveMotion.ROTATION) delays = rotationDelays;
    if (move.charge) delays = move.rush ? rushDelays : chargeDelays;
    return delays[Math.floor(Math.random() * delays.length)];
  }

  updateCharge(move, input, frame, held) {
    if (held) {
      input.start ??= frame;
      input.ready = undefined;
      input.release = undefined;
      return;
    }

    if (input.start !== undefined) {
      if (frame - input.start >= move.charge) {
        input.release = frame;
        input.expires = frame + this.getMotionDelay(move) + (move.rush ? 1 : 0);
      }
      input.start = undefined;
    }

    if (input.release === undefined) return;
    if (frame === input.release && frame - this.frame <= 1) return;
    if (input.ready !== undefined || frame >= input.expires) return;

    if (this.isChargeDirection(move)) input.ready = frame;
  }

  isChargeDirection(move) {
    if (move.motion === SpecialMoveMotion.CHARGE_DOWN) return this.direction >= 7;
    return this.direction === 6 || (move.rush && (this.direction === 3 || this.direction === 9));
  }

  matchRotation(input, direction) {
    const index = rotation.indexOf(direction);
    if (index < 0) return false;

    if (input.step === 1) {
      input.turn = (index - input.index + 4) % 4;
      if (input.turn !== 1 && input.turn !== 3) return false;
    } else if (input.step && index !== (input.index + input.turn) % 4) return false;

    input.index = index;
    return true;
  }

  updateMotion(move, input, frame, direction) {
    const rotating = move.motion === SpecialMoveMotion.ROTATION;
    if (input.step && frame >= input.expires) {
      input.step = 0;
      input.ready = undefined;
      if (frame === input.expires) return;
    }

    if (input.ready !== undefined || input.last === frame) return;
    if (rotating ? !this.matchRotation(input, direction) : direction !== move.motion[input.step]) return;

    input.last = frame;
    input.step += 1;
    if (input.step === (rotating ? rotation.length : move.motion.length)) {
      input.ready = frame;
      input.remaining = input.expires - frame;
      input.expires = frame + (move.buttonDelay ?? this.getMotionDelay(move));
    } else input.expires = frame + this.getMotionDelay(move);
  }

  isReleasingCharge(attackType) {
    return this.specialMoves.some(move => move.charge && move.attackType === attackType
      && this.motions.get(move)?.release === this.frame && this.isChargeDirection(move));
  }

  getSpecialMove(time, move) {
    const frame = Math.round(time.previous / FRAME_TIME);
    const { motion, attackType, states } = move;
    const group = buttons[attackType];

    if (motion === SpecialMoveMotion.THREE_PUNCHES) {
      if (group.every(key => this.buttons[key].down) && group.some(key => this.buttons[key].frame === frame)) return states[0];
      return;
    }

    const input = this.motions.get(move);
    if (!move.presses && input.ready === undefined) return;

    for (const [index, key] of group.entries()) {
      const button = this.buttons[key];
      if (button.frame !== frame) continue;

      if (move.presses) {
        if (!button.pressed || button.taps < move.presses) continue;
      } else if (move.charge) {
        if (move.holdUp && (this.direction < 7 || frame >= input.expires)) continue;
        const lastFrame = move.rush ? 15 - index * 4 : 12 - index * 2;
        if (frame - input.ready > lastFrame) continue;
      } else if (motion === SpecialMoveMotion.ROTATION) {
        if (index && frame - input.ready > 12 - index * 2) continue;
      } else {
        const remaining = frame === input.ready ? input.remaining : input.expires - frame;
        if (remaining <= index * 2) {
          this.motions.delete(move);
          return;
        }
      }

      return states[index] ?? states[0];
    }
  }

  isRepeating(time, attackType, strength, delay) {
    const button = buttons[attackType][strength];
    return Math.round(time.previous / FRAME_TIME) - this.buttons[button].lastPress <= delay;
  }

  reset() {
    this.frame = 0;
    this.motions.clear();
    for (const input of Object.values(this.buttons)) input.taps = 0;
  }
}

