import { getCanvas } from '../utils/context.js';

export const ENABLE_DEBUG = false;

// CPS-1 uses a clock of 8mhz, not gonna put the calc here but this is the real FPS of the game
export const FPS = 59.63740458015267;
export const FRAME_TIME = 1000 / FPS;

const canvas = getCanvas();
export const SCREEN_WIDTH  = canvas.width;
export const SCREEN_HEIGHT = canvas.height;
