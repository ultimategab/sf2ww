import { FighterId } from '../constants/fighter.js';
import { createDefaultFighterState } from './fighterState.js';

export const gameState = {
  credits: 0,
  // stageId and fighters are set when the game starts, so they can be undefined
  // but defining them here lets us initiate directly in the BattleScene for example...
  stageId: FighterId.KEN,
  fighters: [
    createDefaultFighterState(FighterId.RYU),
    createDefaultFighterState(FighterId.KEN),
  ],
};
