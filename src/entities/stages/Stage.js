import { FRAME_TIME } from '../../constants/game.js';
import { FighterState } from '../../constants/fighter.js';
import { STAGE_ROW_SCROLL_STEP, STAGE_SCROLL_CENTER_X, StageFragment as FragmentData } from '../../constants/stage.js';
import { EntityList } from '../../engine/EntityList.js';
import { playSound } from '../../engine/soundHandler.js';
import { drawFrame } from '../../utils/context.js';
import { getActualBoxDimensions } from '../../utils/collisions.js';
import { SkewedFloor } from './shared/SkewedFloor.js';
import { StageFragment } from './shared/StageFragment.js';

export class Stage {
  fightOver = false;
  animationTimer = 0;
  decorations = [];
  fragments = new EntityList();
  fragmentDuration = 80;
  fragmentBlinkFrame = 0;
  fragmentsBounce = true;
  fragmentOrigins = new Map();

  constructor(name, floorDimensions) {
    this.image = document.querySelector(`img[alt='${name}-stage']`);
    this.floor = new SkewedFloor(this.image, floorDimensions);

    this.music = document.querySelector(`audio#${name}-theme`);
  }

  setFightOver(fightOver) {
    if (this.fightOver === fightOver) return;
    this.fightOver = fightOver;
  }

  update(time) {
    this.animationTimer = time.previous;
  }

  resetDecorations() {
    this.fragments = new EntityList();
    for (const decoration of this.decorations) {
      decoration.breakAt = undefined;
      decoration.brokenAt = undefined;
      decoration.fighter = undefined;
    }
  }

  isFighterPaused(fighter, time) {
    return this.decorations.some(decoration => decoration.fighter === fighter
      && Math.round(time.previous) < Math.round(decoration.breakAt));
  }

  updateDecorations(time, fighters) {
    for (const decoration of this.decorations) {
      if (decoration.brokenAt !== undefined) continue;

      if (decoration.breakAt !== undefined) {
        if (Math.round(time.previous) < Math.round(decoration.breakAt)) continue;
        decoration.brokenAt = time.previous;
        this.breakDecoration(decoration, time);
        continue;
      }

      for (const fighter of fighters) {
        if (![FighterState.SWEEP_FALL, FighterState.HURT_AIR, FighterState.KO_AIRBORNE].includes(fighter.currentState)) continue;

        const hurtAir = fighter.currentState === FighterState.HURT_AIR;
        const sweep = fighter.currentState === FighterState.SWEEP_FALL;
        if (fighter.throwImpact && (fighter.heldFrame || (hurtAir && !fighter.hurtAirStarted))) continue;

        const fighterBox = getActualBoxDimensions(fighter.position, fighter.direction,
          fighter.boxes.push.width ? fighter.boxes.push : fighter.getBoxes('sweep-fall-1').push);
        const decorationBox = getActualBoxDimensions(decoration.position, decoration.direction,
          (fighter.throwImpact || sweep) && this.throwDecorationBox ? this.throwDecorationBox : this.decorationBox);

        if (decorationBox.width === 0 && decorationBox.height === 0) {
          fighterBox.height = Math.max(fighterBox.height, fighter.position.y - fighterBox.y);
          fighterBox.x += Math.min(0, fighter.velocity.x * fighter.direction * time.secondsPassed);
          fighterBox.y += Math.min(0, fighter.velocity.y * time.secondsPassed);
          fighterBox.width += Math.abs(fighter.velocity.x * time.secondsPassed);
          fighterBox.height += Math.abs(fighter.velocity.y * time.secondsPassed);
        }
        if (fighterBox.x + fighterBox.width < decorationBox.x || fighterBox.x > decorationBox.x + decorationBox.width
          || fighterBox.y + fighterBox.height < decorationBox.y || fighterBox.y > decorationBox.y + decorationBox.height) continue;

        const delay = (fighter.throwImpact && hurtAir ? 5 : 6) * FRAME_TIME;
        decoration.fighter = fighter;
        decoration.breakAt = time.previous + delay;
        fighter.animationTimer += delay;
        if (fighter.throwImpact) {
          decoration.breakAt += FRAME_TIME;
          fighter.throwStart += delay;
          fighter.knockoutWallTimer += delay;
          fighter.brokeDecoration = true;
        } else if (sweep) {
          fighter.sweepTimer += delay - FRAME_TIME;
          fighter.brokeDecoration = true;
        }
        playSound(this.breakSound);
        break;
      }
    }

    this.fragments.update(time);
  }

  getFragmentValue(values) {
    return values[Math.floor(Math.random() * values.length)];
  }

  addFragment(frameKey, position, velocity, direction, time) {
    const blinkOffset = this.fragmentsBounce ? this.fragments.entities.length % 2 : 0;
    this.fragments.add(StageFragment, this, frameKey, position, velocity, direction, blinkOffset, time);
  }

  breakDecoration(decoration, time) {
    for (let fragment = 0; fragment < this.fragmentCount; fragment++) {
      this.addFragment(
        `wood-fragment-${this.getFragmentValue(FragmentData.TYPES) + 1}`,
        {
          x: decoration.position.x + this.getFragmentValue(FragmentData.OFFSET_X),
          y: decoration.position.y - 45 + this.getFragmentValue(FragmentData.OFFSET_Y),
        },
        {
          x: this.getFragmentValue(FragmentData.VELOCITY_X) * -decoration.fighter.direction,
          y: this.getFragmentValue(FragmentData.VELOCITY_Y),
        },
        -decoration.fighter.direction, time,
      );
    }
  }

  drawFragments(context, camera) {
    this.fragments.draw(context, camera);
  }

  drawFrame(context, frameKey, x, y, direction = 1) {
    drawFrame(context, this.image, this.frames.get(frameKey), x, y, direction);
  }

  getRowOffset(camera, depth) {
    return Math.floor((STAGE_SCROLL_CENTER_X - Math.floor(camera.position.x)) * depth * STAGE_ROW_SCROLL_STEP);
  }

  drawBackground() {}

  drawForeground(context, camera) {
    this.drawFragments(context, camera);
  }
}
