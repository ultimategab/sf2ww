import { HEALTH_MAX_HIT_POINTS, INITIAL_SCORE } from '../constants/battle.js';

export const createDefaultFighterState = (id) => ({
  id,
  score: INITIAL_SCORE,
  battles: 0,
  hitPoints: HEALTH_MAX_HIT_POINTS,
});