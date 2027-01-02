import { gameState } from '../state/gameState.js';
import { drawBox, drawCross } from './entityDebug.js';

export function drawCollisionInfo(fighter, context, camera) {
  const { position, direction, boxes } = fighter;

  context.lineWidth = 1;

  drawCross(context, camera, position, '#ffffff');

  drawBox(context, camera, position, direction, Object.values(boxes.push), '#55ff55');

  for (const hurtBox of Object.values(boxes.hurt)) drawBox(context, camera, position, direction, hurtBox, '#7777ff');

  drawBox(context, camera, position, direction, Object.values(boxes.hit), '#ff0000');

  if (boxes.throw) drawBox(context, camera, position, direction, Object.values(boxes.throw), '#ffff00');
  const throwable = fighter.getThrowableBox();
  if (throwable) drawBox(context, camera, position, direction, Object.values(throwable), '#f0f0f0');
}

export function logHurt(fighter, hitStrength, hitLocation) {
  console.log(`${gameState.fighters[fighter.playerId].id} hit ${gameState.fighters[fighter.opponent.playerId].id}'s ${hitLocation} with ${hitStrength} attack!`);
}
