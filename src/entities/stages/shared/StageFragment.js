import { FRAME_TIME } from '../../../constants/game.js';
import { STAGE_FLOOR, StageFragment as FragmentData } from '../../../constants/stage.js';

export class StageFragment {
  age = 0;

  constructor(stage, frameKey, position, velocity, direction, blinkOffset, time, onEnd) {
    this.stage = stage;
    this.frameKey = frameKey;
    this.position = position;
    this.velocity = velocity;
    this.direction = direction;
    this.blinkOffset = blinkOffset;
    this.onEnd = onEnd;

    this.floor = STAGE_FLOOR + stage.getFragmentValue(FragmentData.FLOOR);
    this.nextFrame = time.previous + FRAME_TIME;

    const [, , width, height] = stage.frames.get(frameKey);
    [this.originX, this.originY] = stage.fragmentOrigins.get(frameKey) ?? [width / 2, height / 2];
  }

  update(time) {
    while (Math.round(time.previous) >= Math.round(this.nextFrame) && this.age < this.stage.fragmentDuration) {
      this.velocity.y += 0.25;
      this.position.x += this.velocity.x;
      this.position.y += this.velocity.y;

      if (this.stage.fragmentsBounce && this.velocity.y > 0 && this.position.y >= this.floor) {
        this.velocity.y = this.stage.getFragmentValue(FragmentData.BOUNCE);
      }

      this.age += 1;
      this.nextFrame += FRAME_TIME;
    }

    if (this.age >= this.stage.fragmentDuration) this.onEnd(this);
  }

  draw(context, camera) {
    if (this.age >= this.stage.fragmentBlinkFrame && (this.age + this.blinkOffset) % 2) return;

    this.stage.drawFrame(context, this.frameKey,
      Math.floor(this.position.x - camera.position.x - this.originX * this.direction),
      Math.floor(this.position.y - camera.position.y - this.originY), this.direction);
  }
}
