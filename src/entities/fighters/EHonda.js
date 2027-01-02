import { FIGHTER_HURT_DELAY, FighterAttackReaction, FighterAttackStrength, FighterAttackType, FighterState, FrameDelay, BurnAnimations, HurtBox, PushBox, ThrowBox, SpecialMove, SpecialMoveMotion } from '../../constants/fighter.js';
import { Fighter } from './Fighter.js';
import * as control from '../../engine/InputHandler.js';
import { FPS } from '../../constants/game.js';

export class EHonda extends Fighter {
  constructor(playerId, onAttackHit) {
    super(playerId, onAttackHit);
    this.image = document.querySelector('img[alt=\'e-honda\']');

    this.frames = new Map([
      ["idle-1",                      [[[ 143,   40,  101,   94], [ 53,  88], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],
      ["idle-2",                      [[[ 266,   43,  107,   91], [ 54,  85], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],
      ["idle-3",                      [[[ 395,   47,  115,   87], [ 56,  81], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],
      ["idle-4",                      [[[1082,   43,  107,   91], [ 54,  85], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],

      ["forwards-1",                  [[[ 717,   42,   99,   92], [ 50,  86], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],
      ["forwards-2",                  [[[ 838,   44,  100,   90], [ 53,  84], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],
      ["forwards-3",                  [[[ 960,   46,  100,   88], [ 53,  82], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],
      ["forwards-4",                  [[[ 838,   44,  100,   90], [ 53,  84], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],
      ["forwards-5",                  [[[ 717,   42,   99,   92], [ 50,  86], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],
      ["forwards-6",                  [[[1082,   43,  107,   91], [ 54,  85], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],

      ["backwards-1",                 [[[1396,   43,  108,   91], [ 56,  85], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],
      ["backwards-2",                 [[[1526,   45,  124,   89], [ 64,  83], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],
      ["backwards-3",                 [[[1672,   46,  142,   88], [ 74,  82], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],
      ["backwards-4",                 [[[1526,   45,  124,   89], [ 64,  83], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],
      ["backwards-5",                 [[[1396,   43,  108,   91], [ 56,  85], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],
      ["backwards-6",                 [[[1082,   43,  107,   91], [ 54,  85], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],

      ["jump-up-1",                   [[[2104,  186,   77,  130], [ 48, 130], 15], PushBox.EHonda.JUMP, [[ -24, -131,   30,   26], [ -34, -113,   42,   46], [ -38,  -67,   50,   30]]]],
      ["jump-up-2",                   [[[2203,  222,   97,   94], [ 58, 118], 15], PushBox.EHonda.JUMP, HurtBox.EHonda.JUMP]],
      ["jump-up-3",                   [[[2322,  233,   95,   83], [ 56, 113], 15], PushBox.EHonda.JUMP, HurtBox.EHonda.JUMP]],
      ["jump-up-4",                   [[[2439,  251,   94,   65], [ 57, 107], 15], PushBox.EHonda.JUMP, HurtBox.EHonda.JUMP]],

      ["jump-forward-1",              [[[ 589,  368,  119,  142], [ 70, 136], 15], PushBox.EHonda.JUMP, [[  -4, -107,   30,   26], [ -31,  -89,   40,   34], [ -50,  -57,   58,   28]]]],
      ["jump-forward-2",              [[[ 730,  435,  108,   75], [ 66, 119], 15], PushBox.EHonda.JUMP, [[  15,  -79,   30,   26], [ -16, -101,   38,   40], [ -43, -109,   22,   52]]]],
      ["jump-forward-3",              [[[ 860,  431,   81,   79], [ 34, 118], 15], PushBox.EHonda.JUMP, [[ -27,  -62,   30,   26], [ -16,  -82,   46,   30], [ -22, -100,   58,   20]]]],
      ["jump-forward-4",              [[[ 963,  422,  109,   88], [ 53, 119], 15], PushBox.EHonda.JUMP, [[ -56,  -79,   30,   26], [ -28,  -82,   42,   38], [  -1, -101,   32,   40]]]],
      ["jump-forward-5",              [[[1094,  416,  113,   94], [ 51, 124], 15], PushBox.EHonda.JUMP, [[ -54, -103,   30,   26], [ -45,  -88,   44,   42], [  -1,  -84,   28,   46]]]],
      ["jump-forward-6",              [[[1229,  382,  129,  128], [ 87, 127], 15], PushBox.EHonda.JUMP, [[ -58, -103,   30,   26], [ -52,  -82,   34,   34], [ -34,  -64,   34,   34]]]],

      ["jump-backward-1",             [[[2104,  186,   77,  130], [ 48, 130], 15], PushBox.EHonda.JUMP, [[ -24, -131,   30,   26], [ -34, -113,   42,   46], [ -38,  -67,   50,   30]]]],
      ["jump-backward-2",             [[[2203,  222,   97,   94], [ 58, 118], 15], PushBox.EHonda.JUMP, HurtBox.EHonda.JUMP]],
      ["jump-backward-3",             [[[2322,  233,   95,   83], [ 56, 113], 15], PushBox.EHonda.JUMP, HurtBox.EHonda.JUMP]],
      ["jump-backward-4",             [[[2439,  251,   94,   65], [ 57, 107], 15], PushBox.EHonda.JUMP, HurtBox.EHonda.JUMP]],

      ["jump-land-1",                 [[[ 344,  246,   94,   70], [ 48,  64], 17], PushBox.EHonda.CROUCH, HurtBox.EHonda.CROUCH]],
      ["jump-land-2",                 [[[ 226,  240,   96,   76], [ 48,  70], 17], PushBox.EHonda.CROUCH, HurtBox.EHonda.CROUCH]],
      ["jump-land-3",                 [[[ 107,  232,   97,   84], [ 51,  78], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],
      ["jump-land-4",                 [[[1082,   43,  107,   91], [ 54,  85], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],

      ["crouch-1",                    [[[ 107,  232,   97,   84], [ 51,  78], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],
      ["crouch-2",                    [[[ 226,  240,   96,   76], [ 48,  70], 17], PushBox.EHonda.CROUCH, HurtBox.EHonda.CROUCH]],
      ["crouch-3",                    [[[ 344,  246,   94,   70], [ 48,  64], 17], PushBox.EHonda.CROUCH, HurtBox.EHonda.CROUCH]],

      ["idle-turn-1",                 [[[1082,   43,  107,   91], [ 54,  85], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],
      ["idle-turn-2",                 [[[2269,   42,  100,   92], [ 47,  86], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],
      ["idle-turn-3",                 [[[2150,   43,   97,   91], [ 39,  84], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],

      ["crouch-turn-1",               [[[1363,  246,  101,   70], [ 50,  64], 17], PushBox.EHonda.CROUCH, [[ -28,  -65,   30,   28], [ -30,  -54,   62,   30], [ -43,  -24,   80,   24]]]],
      ["crouch-turn-2",               [[[1234,  245,  107,   71], [ 50,  64], 17], PushBox.EHonda.CROUCH, [[ -14,  -65,   30,   28], [ -30,  -54,   62,   30], [ -43,  -24,   80,   24]]]],
      ["crouch-turn-3",               [[[1111,  246,  101,   70], [ 51,  64], 17], PushBox.EHonda.CROUCH, HurtBox.EHonda.CROUCH]],

      ["light-punch-1",               [[[1082,   43,  107,   91], [ 54,  85], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],
      ["light-punch-2",               [[[ 347,  591,  122,   89], [ 53,  84], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],
      ["light-punch-3",               [[[ 491,  598,  147,   82], [ 57,  77], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE, [  21,  -76,   70,   22]]],

      ["medium-punch-1",              [[[1049,  592,   96,   88], [ 48,  83], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],
      ["medium-punch-2",              [[[1167,  596,  121,   84], [ 51,  79], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],
      ["medium-punch-3",              [[[1310,  595,  145,   85], [ 46,  80], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE, [  21,  -78,   80,   22]]],

      ["heavy-punch-1",               [[[1866,  565,  104,  115], [ 51, 109], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],
      ["heavy-punch-2",               [[[1992,  562,  109,  118], [ 48, 112], 17], PushBox.EHonda.IDLE, [[  -3,  -88,   64,   36], [ -32,  -68,   62,   40], [ -44,  -28,   76,   28]], [   7, -106,   54,   38]]],
      ["heavy-punch-3",               [[[2123,  590,  161,   90], [ 53,  84], 17], PushBox.EHonda.IDLE, [[  -9,  -80,   92,   36], [ -32,  -68,   62,   40], [ -44,  -28,   76,   28]], [  16,  -76,   94,   32]]],
      ["heavy-punch-4",               [[[2306,  592,  117,   88], [ 57,  82], 17], PushBox.EHonda.IDLE, [[  -3,  -88,   64,   36], [ -32,  -68,   62,   40], [ -44,  -28,   76,   28]]]],
      ["heavy-punch-5",               [[[2123,  590,  161,   90], [ 53,  84], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],
      ["heavy-punch-6",               [[[1992,  562,  109,  118], [ 48, 112], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],

      ["light-kick-1",                [[[ 230,  749,  102,   88], [ 45,  91], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],
      ["light-kick-2",                [[[ 354,  748,   78,   89], [ 15,  92], 17], PushBox.EHonda.IDLE, [[  21,  -94,   28,   26], [   5,  -75,   42,   40], [   0,  -34,   54,   30]]]],
      ["light-kick-3",                [[[ 454,  757,  134,   80], [ -6,  83], 17], PushBox.EHonda.IDLE, [[  21,  -94,   28,   26], [   5,  -75,   42,   40], [   0,  -33,  114,   28]], [  51,  -31,   60,   26], FighterAttackReaction.SWEEP]],

      ["light-kick-close-1",          [[[ 882,  745,  116,   92], [ 53,  86], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],
      ["light-kick-close-2",          [[[1020,  759,  155,   78], [ 59,  73], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE, [   4,  -24,   80,   24]]],

      ["medium-kick-1",               [[[ 454,  757,  134,   80], [ -6,  83], 17], PushBox.EHonda.IDLE, [[  21,  -94,   28,   26], [   5,  -75,   42,   40], [   0,  -33,  114,   28]], [  43,  -31,   82,   26], FighterAttackReaction.SWEEP]],

      ["medium-kick-close-1",         [[[1020,  759,  155,   78], [ 59,  73], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE, [  11,  -24,   96,   24]]],

      ["heavy-kick-1",                [[[ 454,  757,  134,   80], [ -6,  83], 17], PushBox.EHonda.IDLE, [[  21,  -94,   28,   26], [   5,  -75,   42,   40], [   0,  -33,  114,   28]], [  31,  -31,  104,   26], FighterAttackReaction.SWEEP]],

      ["heavy-kick-close-1",          [[[1593,  737,   70,  100], [ 23, 103], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],
      ["heavy-kick-close-2",          [[[1685,  733,  100,  104], [ 25, 107], 17], PushBox.EHonda.IDLE, [[ -16,  -98,   56,   42], [ -32,  -68,   62,   40], [ -44,  -28,   76,   28]], [   8,  -65,   68,   30]]],
      ["heavy-kick-close-3",          [[[1807,  732,  141,  105], [ 38, 108], 17], PushBox.EHonda.IDLE, [[ -20,  -93,  106,   26], [ -32,  -68,   62,   40], [ -44,  -28,   76,   28]], [  28,  -93,   74,   24]]],
      ["heavy-kick-close-4",          [[[1685,  733,  100,  104], [ 25, 107], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],

      ["crouch-light-punch-1",        [[[ 344,  246,   94,   70], [ 48,  64], 17], PushBox.EHonda.CROUCH, HurtBox.EHonda.CROUCH]],
      ["crouch-light-punch-2",        [[[2229,  768,  135,   69], [ 47,  64], 17], PushBox.EHonda.CROUCH, HurtBox.EHonda.CROUCH]],
      ["crouch-light-punch-3",        [[[2386,  771,  154,   66], [ 44,  61], 17], PushBox.EHonda.CROUCH, HurtBox.EHonda.CROUCH, [  38,  -56,   74,   24]]],

      ["crouch-medium-punch-1",       [[[ 298,  894,   99,   69], [ 48,  64], 17], PushBox.EHonda.CROUCH, HurtBox.EHonda.CROUCH]],
      ["crouch-medium-punch-2",       [[[ 419,  896,  128,   67], [ 48,  62], 17], PushBox.EHonda.CROUCH, HurtBox.EHonda.CROUCH]],
      ["crouch-medium-punch-3",       [[[ 569,  893,  149,   70], [ 44,  65], 17], PushBox.EHonda.CROUCH, HurtBox.EHonda.CROUCH, [  36,  -67,   78,   46]]],

      ["crouch-heavy-punch-1",        [[[1080,  889,  123,   74], [ 45,  69], 17], PushBox.EHonda.CROUCH, HurtBox.EHonda.CROUCH]],
      ["crouch-heavy-punch-2",        [[[1225,  896,  155,   67], [ 39,  62], 17], PushBox.EHonda.CROUCH, HurtBox.EHonda.CROUCH, [  25,  -33,   94,   32], FighterAttackReaction.SWEEP]],
      ["crouch-heavy-punch-3",        [[[1402,  897,  127,   66], [ 38,  61], 17], PushBox.EHonda.CROUCH, [[  40,  -65,   30,   26], [  -9,  -58,   72,   30], [ -25,  -29,   82,   30]]]],
      ["crouch-heavy-punch-4",        [[[1551,  891,  127,   72], [ 36,  67], 17], PushBox.EHonda.CROUCH, [[  40,  -65,   30,   26], [  -9,  -58,   72,   30], [ -25,  -29,   82,   30]]]],
      ["crouch-heavy-punch-5",        [[[1225,  896,  155,   67], [ 39,  62], 17], PushBox.EHonda.CROUCH, HurtBox.EHonda.CROUCH]],

      ["crouch-light-kick-1",         [[[2040,  889,  108,   74], [ 53,  68], 17], PushBox.EHonda.CROUCH, HurtBox.EHonda.CROUCH]],
      ["crouch-light-kick-2",         [[[2170,  891,  118,   72], [ 56,  66], 17], PushBox.EHonda.CROUCH, HurtBox.EHonda.CROUCH]],
      ["crouch-light-kick-3",         [[[2310,  892,  146,   71], [ 58,  65], 17], PushBox.EHonda.CROUCH, HurtBox.EHonda.CROUCH, [  20,  -66,   58,   40]]],

      ["crouch-medium-kick-1",        [[[2170,  891,  118,   72], [ 56,  66], 17], PushBox.EHonda.CROUCH, HurtBox.EHonda.CROUCH, [   5,  -55,   56,   30]]],
      ["crouch-medium-kick-2",        [[[2310,  892,  146,   71], [ 58,  65], 17], PushBox.EHonda.CROUCH, HurtBox.EHonda.CROUCH, [  23,  -66,   74,   40]]],

      ["crouch-heavy-kick-1",         [[[ 272, 1071,  109,   74], [ 53,  68], 17], PushBox.EHonda.CROUCH, HurtBox.EHonda.CROUCH]],
      ["crouch-heavy-kick-2",         [[[ 403, 1068,  140,   77], [ 56,  70], 17], PushBox.EHonda.CROUCH, HurtBox.EHonda.CROUCH, [  17,  -24,   72,   26], FighterAttackReaction.SWEEP]],
      ["crouch-heavy-kick-3",         [[[ 565, 1070,   82,   75], [ 58,  66], 17], PushBox.EHonda.CROUCH, [[ -60,  -67,   30,   26], [ -54,  -53,   50,   30], [ -54,  -26,   56,   26]]]],
      ["crouch-heavy-kick-4",         [[[ 669, 1076,  109,   69], [121,  67], 17], PushBox.EHonda.CROUCH, [[ -49,  -70,   30,   26], [ -65,  -57,   46,   32], [ -78,  -27,   62,   26]], [-130,  -24,   72,   26], FighterAttackReaction.SWEEP]],
      ["crouch-heavy-kick-5",         [[[ 800, 1072,   93,   73], [ 77,  69], 17], PushBox.EHonda.CROUCH, [[ -60,  -67,   30,   26], [ -54,  -53,   50,   30], [ -54,  -26,   56,   26]]]],

      ["jump-up-light-punch-1",       [[[2104,  186,   77,  130], [ 48, 130], 17], PushBox.EHonda.JUMP, [[ -24, -131,   30,   26], [ -34, -113,   42,   46], [ -38,  -67,   50,   30]]]],
      ["jump-up-light-punch-2",       [[[1212, 1022,  116,  123], [ 76, 140], 17], PushBox.EHonda.JUMP, [[   0, -107,   30,   26], [ -29,  -98,   48,   38], [ -40,  -62,   50,   26]]]],
      ["jump-up-light-punch-3",       [[[1350, 1031,  115,  114], [ 55, 125], 17], PushBox.EHonda.JUMP, [[   0, -107,   30,   26], [ -29,  -98,   48,   38], [ -40,  -62,   50,   26]]]],
      ["jump-up-light-punch-4",       [[[1487, 1044,  147,  101], [ 53, 105], 17], PushBox.EHonda.JUMP, [[   0, -107,   30,   26], [ -29,  -98,   48,   38], [ -40,  -62,   50,   26]], [   8,  -79,   84,   32], FighterAttackReaction.JUMP]],
      ["jump-up-light-punch-5",       [[[1656, 1040,  106,  105], [ 70, 108], 17], PushBox.EHonda.JUMP, [[   0, -107,   30,   26], [ -29,  -98,   48,   38], [ -40,  -62,   50,   26]]]],
      ["jump-up-light-punch-6",       [[[1487, 1044,  147,  101], [ 53, 105], 17], PushBox.EHonda.JUMP, [[   0, -107,   30,   26], [ -29,  -98,   48,   38], [ -40,  -62,   50,   26]]]],

      ["jump-up-medium-punch-1",      [[[1350, 1031,  115,  114], [ 55, 125], 17], PushBox.EHonda.JUMP, [[   0, -107,   30,   26], [ -29,  -98,   48,   38], [ -40,  -62,   50,   26]], [   8, -124,   62,   46], FighterAttackReaction.JUMP]],
      ["jump-up-medium-punch-2",      [[[1487, 1044,  147,  101], [ 53, 105], 17], PushBox.EHonda.JUMP, [[   0, -107,   30,   26], [ -29,  -98,   48,   38], [ -40,  -62,   50,   26]], [   8,  -88,   84,   50], FighterAttackReaction.JUMP]],

      ["jump-up-heavy-punch-1",       [[[2081, 1053,   90,   92], [ 51, 107], 17], PushBox.EHonda.JUMP, [[   0, -107,   30,   26], [ -29,  -98,   48,   38], [ -40,  -62,   50,   26]]]],
      ["jump-up-heavy-punch-2",       [[[2193, 1050,  139,   95], [ 58, 108], 17], PushBox.EHonda.JUMP, [[   0, -107,   30,   26], [ -29,  -98,   48,   38], [ -40,  -62,   50,   26]], [  13,  -96,   74,   50], FighterAttackReaction.JUMP]],
      ["jump-up-heavy-punch-3",       [[[2354, 1046,  132,   99], [ 62, 110], 17], PushBox.EHonda.JUMP, [[   0, -107,   30,   26], [ -29,  -98,   48,   38], [ -40,  -62,   50,   26]]]],
      ["jump-up-heavy-punch-4",       [[[2193, 1050,  139,   95], [ 58, 108], 17], PushBox.EHonda.JUMP, [[   0, -107,   30,   26], [ -29,  -98,   48,   38], [ -40,  -62,   50,   26]]]],

      ["jump-up-light-kick-1",        [[[  79, 1258,   95,   69], [ 41, 109], 15], PushBox.EHonda.JUMP, [[  -8, -109,   30,   26], [ -28,  -95,   54,   28], [ -35,  -69,   68,   14]]]],
      ["jump-up-light-kick-2",        [[[ 196, 1251,  103,   76], [ 45, 117], 15], PushBox.EHonda.JUMP, [[  -8, -109,   30,   26], [ -28,  -95,   54,   28], [ -35,  -69,   68,   14]]]],
      ["jump-up-light-kick-3",        [[[ 321, 1247,  148,   80], [ 57, 120], 15], PushBox.EHonda.JUMP, [[ -33, -122,   30,   26], [ -28,  -95,   54,   28], [ -35,  -69,   68,   14]], [  18,  -75,   72,   30], FighterAttackReaction.JUMP]],

      ["jump-up-medium-kick-1",       [[[  79, 1258,   95,   69], [ 41, 109], 15], PushBox.EHonda.JUMP, [[   0,    0,    0,    0], [ -31,  -89,   40,   34], [   0,    0,    0,    0]]]],
      ["jump-up-medium-kick-2",       [[[ 196, 1251,  103,   76], [ 45, 117], 15], PushBox.EHonda.JUMP, [[   0,    0,    0,    0], [ -31,  -89,   40,   34], [   0,    0,    0,    0]]]],
      ["jump-up-medium-kick-3",       [[[ 321, 1247,  148,   80], [ 57, 120], 15], PushBox.EHonda.JUMP, [[   0,    0,    0,    0], [ -31,  -89,   40,   34], [   0,    0,    0,    0]], [  18,  -75,   72,   30], FighterAttackReaction.JUMP]],
      ["jump-up-medium-kick-4",       [[[2439,  251,   94,   65], [ 57, 107], 15], PushBox.EHonda.JUMP, [[   0,    0,    0,    0], [ -31,  -89,   40,   34], [   0,    0,    0,    0]]]],
      ["jump-up-medium-kick-5",       [[[2322,  233,   95,   83], [ 56, 113], 15], PushBox.EHonda.JUMP, [[   0,    0,    0,    0], [ -31,  -89,   40,   34], [   0,    0,    0,    0]]]],
      ["jump-up-medium-kick-6",       [[[2203,  222,   97,   94], [ 58, 118], 15], PushBox.EHonda.JUMP, [[   0,    0,    0,    0], [ -31,  -89,   40,   34], [   0,    0,    0,    0]]]],
      ["jump-up-medium-kick-7",       [[[2104,  186,   77,  130], [ 48, 130], 15], PushBox.EHonda.JUMP, [[   0,    0,    0,    0], [ -31,  -89,   40,   34], [   0,    0,    0,    0]]]],

      ["jump-roll-light-punch-1",     [[[2104,  186,   77,  130], [ 48, 130], 15], PushBox.EHonda.JUMP, [[ -24, -131,   30,   26], [ -34, -113,   42,   46], [ -38,  -67,   50,   30]]]],
      ["jump-roll-light-punch-2",     [[[1212, 1022,  116,  123], [ 76, 140], 15], PushBox.EHonda.JUMP, [[   0, -107,   30,   26], [ -29,  -98,   48,   38], [ -40,  -62,   50,   26]]]],
      ["jump-roll-light-punch-3",     [[[1350, 1031,  115,  114], [ 55, 125], 15], PushBox.EHonda.JUMP, [[   0, -107,   30,   26], [ -29,  -98,   48,   38], [ -40,  -62,   50,   26]]]],
      ["jump-roll-light-punch-4",     [[[1487, 1044,  147,  101], [ 53, 105], 15], PushBox.EHonda.JUMP, [[   0, -107,   30,   26], [ -29,  -98,   48,   38], [ -40,  -62,   50,   26]], [   8,  -79,   84,   32], FighterAttackReaction.JUMP]],
      ["jump-roll-light-punch-5",     [[[1656, 1040,  106,  105], [ 70, 108], 15], PushBox.EHonda.JUMP, [[   0, -107,   30,   26], [ -29,  -98,   48,   38], [ -40,  -62,   50,   26]]]],
      ["jump-roll-light-punch-6",     [[[1487, 1044,  147,  101], [ 53, 105], 15], PushBox.EHonda.JUMP, [[   0, -107,   30,   26], [ -29,  -98,   48,   38], [ -40,  -62,   50,   26]]]],

      ["jump-roll-medium-punch-1",    [[[2104,  186,   77,  130], [ 48, 130], 15], PushBox.EHonda.JUMP, [[   0, -107,   30,   26], [ -29,  -98,   48,   38], [ -40,  -62,   50,   26]]]],
      ["jump-roll-medium-punch-2",    [[[1350, 1031,  115,  114], [ 55, 125], 15], PushBox.EHonda.JUMP, [[   0, -107,   30,   26], [ -29,  -98,   48,   38], [ -40,  -62,   50,   26]], [   8, -124,   62,   46], FighterAttackReaction.JUMP]],
      ["jump-roll-medium-punch-3",    [[[1487, 1044,  147,  101], [ 53, 105], 15], PushBox.EHonda.JUMP, [[   0, -107,   30,   26], [ -29,  -98,   48,   38], [ -40,  -62,   50,   26]], [   8,  -88,   84,   50], FighterAttackReaction.JUMP]],

      ["jump-roll-heavy-punch-1",     [[[2081, 1053,   90,   92], [ 51, 107], 15], PushBox.EHonda.JUMP, [[   0, -107,   30,   26], [ -29,  -98,   48,   38], [ -40,  -62,   50,   26]]]],
      ["jump-roll-heavy-punch-2",     [[[2193, 1050,  139,   95], [ 58, 108], 15], PushBox.EHonda.JUMP, [[   0, -107,   30,   26], [ -29,  -98,   48,   38], [ -40,  -62,   50,   26]], [  13,  -96,   74,   50], FighterAttackReaction.JUMP]],
      ["jump-roll-heavy-punch-3",     [[[2354, 1046,  132,   99], [ 62, 110], 15], PushBox.EHonda.JUMP, [[   0, -107,   30,   26], [ -29,  -98,   48,   38], [ -40,  -62,   50,   26]]]],
      ["jump-roll-heavy-punch-4",     [[[2193, 1050,  139,   95], [ 58, 108], 15], PushBox.EHonda.JUMP, [[   0, -107,   30,   26], [ -29,  -98,   48,   38], [ -40,  -62,   50,   26]]]],

      ["jump-roll-light-kick-1",      [[[1596, 1219,  125,  108], [ 66, 114], 15], PushBox.EHonda.JUMP, [[ -35, -102,   30,   26], [ -42,  -90,   48,   46], [ -29,  -60,   58,   28]]]],
      ["jump-roll-light-kick-2",      [[[1743, 1255,  115,   72], [ 57,  80], 15], PushBox.EHonda.JUMP, [[ -14,  -71,   30,   26], [ -28,  -60,   52,   42], [ -11,  -43,   52,   12]]]],
      ["jump-roll-light-kick-3",      [[[1880, 1271,   98,   56], [ 49,  69], 15], PushBox.EHonda.JUMP, [[ -14,  -71,   30,   26], [ -28,  -60,   52,   42], [ -11,  -43,   52,   12]], [ -29,  -46,   54,   32], FighterAttackReaction.JUMP]],

      ["jump-roll-medium-kick-1",     [[[2121, 1251,  112,   76], [ 57, 102], 15], PushBox.EHonda.JUMP, [[   7, -105,   30,   26], [ -28,  -95,   56,   34], [ -35,  -65,   52,   18]]]],
      ["jump-roll-medium-kick-2",     [[[2255, 1263,  129,   64], [ 82,  91], 15], PushBox.EHonda.JUMP, [[   7,  -81,   30,   26], [ -38,  -73,   62,   30], [ -60,  -59,   42,   28]]]],
      ["jump-roll-medium-kick-3",     [[[2406, 1254,  155,   73], [ 95,  97], 15], PushBox.EHonda.JUMP, [[   7,  -81,   30,   26], [ -38,  -73,   62,   30], [ -60,  -59,   42,   28]], [ -64,  -72,  106,   44], FighterAttackReaction.JUMP]],

      ["jump-roll-heavy-kick-1",      [[[2439,  251,   94,   65], [ 57, 107], 15], PushBox.EHonda.JUMP, [[  -8, -109,   30,   26], [ -28,  -95,   54,   28], [ -35,  -69,   68,   14]]]],
      ["jump-roll-heavy-kick-2",      [[[2322,  233,   95,   83], [ 56, 113], 15], PushBox.EHonda.JUMP, [[  -8, -109,   30,   26], [ -28,  -95,   54,   28], [ -35,  -69,   68,   14]]]],
      ["jump-roll-heavy-kick-3",      [[[2203,  222,   97,   94], [ 58, 118], 15], PushBox.EHonda.JUMP, [[  -8, -109,   30,   26], [ -28,  -95,   54,   28], [ -35,  -69,   68,   14]]]],

      ["knee-bash-1",                 [[[ 478, 1389,   83,  104], [ 25, 107], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE, [   5,  -66,   58,   30]]],
      ["knee-bash-2",                 [[[ 583, 1388,  108,  105], [ 38, 108], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE, [   9,  -80,   66,   46]]],
      ["knee-bash-3",                 [[[ 478, 1389,   83,  104], [ 25, 107], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],

      ["block-stand-1",               [[[1658,  411,   98,   99], [ 54,  93], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],
      ["block-stand-2",               [[[1778,  405,  104,  105], [ 60,  99], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],
      ["block-stand-3",               [[[1778,  405,  104,  105], [ 60,  99], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],

      ["block-crouch-1",              [[[2182,  433,  106,   77], [ 52,  71], 17], PushBox.EHonda.CROUCH, HurtBox.EHonda.CROUCH]],
      ["block-crouch-2",              [[[2310,  430,   95,   80], [ 51,  72], 17], PushBox.EHonda.CROUCH, HurtBox.EHonda.CROUCH]],
      ["block-crouch-3",              [[[2310,  430,   95,   80], [ 51,  72], 17], PushBox.EHonda.CROUCH, HurtBox.EHonda.CROUCH]],

      ["hit-face-1",                  [[[1720, 1702,   96,   97], [ 52,  91], 17], PushBox.EHonda.IDLE, [[ -40,  -93,   28,   24], [ -53,  -71,   52,   38], [ -44,  -28,   76,   28]]]],
      ["hit-face-2",                  [[[1838, 1706,   83,   93], [ 56,  87], 17], PushBox.EHonda.IDLE, [[ -56,  -93,   28,   24], [ -53,  -71,   52,   38], [ -44,  -28,   76,   28]]]],
      ["hit-face-3",                  [[[1943, 1708,   80,   91], [ 64,  85], 17], PushBox.EHonda.IDLE, [[ -56,  -93,   28,   24], [ -53,  -71,   52,   38], [ -44,  -28,   76,   28]]]],

      ["hit-stomach-1",               [[[2180, 1713,  115,   86], [ 56,  80], 17], PushBox.EHonda.IDLE, [[  -1,  -80,   28,   24], [ -32,  -68,   62,   40], [ -44,  -28,   76,   28]]]],
      ["hit-stomach-2",               [[[2317, 1726,  108,   73], [ 56,  71], 17], PushBox.EHonda.IDLE, [[   2,  -62,   28,   24], [ -32,  -68,   62,   40], [ -44,  -28,   76,   28]]]],
      ["hit-stomach-3",               [[[2447, 1715,  101,   84], [ 56,  82], 17], PushBox.EHonda.IDLE, [[   2,  -62,   28,   24], [ -32,  -68,   62,   40], [ -44,  -28,   76,   28]]]],

      ["hit-crouch-1",                [[[ 142, 1879,   96,   81], [ 52,  75], 17], PushBox.EHonda.CROUCH, [[ -40,  -77,   28,   26], [ -49,  -57,   52,   32], [ -43,  -24,   80,   24]]]],
      ["hit-crouch-2",                [[[ 142, 1879,   96,   81], [ 52,  75], 17], PushBox.EHonda.CROUCH, [[ -40,  -77,   28,   26], [ -49,  -57,   52,   32], [ -43,  -24,   80,   24]]]],
      ["hit-crouch-3",                [[[ 260, 1883,  108,   77], [ 64,  69], 17], PushBox.EHonda.CROUCH, [[ -64,  -74,   28,   26], [ -49,  -57,   52,   32], [ -43,  -24,   80,   24]]]],
      ["hit-crouch-4",                [[[ 142, 1879,   96,   81], [ 52,  75], 17], PushBox.EHonda.CROUCH, [[ -40,  -77,   28,   26], [ -49,  -57,   52,   32], [ -43,  -24,   80,   24]]]],
      ["hit-crouch-5",                [[[ 260, 1883,  108,   77], [ 64,  69], 17], PushBox.EHonda.CROUCH, [[ -64,  -74,   28,   26], [ -49,  -57,   52,   32], [ -43,  -24,   80,   24]]]],

      ["stun-1",                      [[[1977, 1860,  106,  100], [ 58,  99], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],
      ["stun-2",                      [[[1852, 1860,  103,  100], [ 55,  94], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],
      ["stun-3",                      [[[1732, 1867,   98,   93], [ 51,  87], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],

      ["hurt-air-1",                  [[[ 574, 1872,  103,   88], [ 67,  80], 15], PushBox.EHonda.JUMP]],
      ["hurt-air-2",                  [[[ 699, 1872,  112,   88], [ 67,  83], 15], PushBox.EHonda.JUMP]],
      ["hurt-air-3",                  [[[ 860,  431,   81,   79], [ 34, 118], 15], PushBox.EHonda.JUMP]],
      ["hurt-air-4",                  [[[ 730,  435,  108,   75], [ 66, 119], 15], PushBox.EHonda.JUMP]],
      ["hurt-air-5",                  [[[ 344,  246,   94,   70], [ 48,  64], 17], PushBox.EHonda.CROUCH]],
      ["hurt-air-6",                  [[[ 226,  240,   96,   76], [ 48,  70], 17], PushBox.EHonda.CROUCH]],
      ["hurt-air-7",                  [[[ 107,  232,   97,   84], [ 51,  78], 17], PushBox.EHonda.CROUCH]],
      ["hurt-air-8",                  [[[1082,   43,  107,   91], [ 54,  85], 17], PushBox.EHonda.IDLE]],

      ["sweep-fall-1",                [[[  42, 2017,  117,   92], [ 67,  91], 15], PushBox.EHonda.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["sweep-fall-2",                [[[ 181, 2059,  120,   50], [ 75,  96], 15], PushBox.EHonda.JUMP, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["sweep-fall-3",                [[[ 323, 2027,   82,   82], [ 66,  86], 17], PushBox.EHonda.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["sweep-fall-4",                [[[ 427, 2050,  131,   59], [ 80,  57], 17], PushBox.EHonda.CROUCH, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],

      ["sweep-grounded-1",            [[[ 664, 2067,  175,   42], [118,  34], 17], PushBox.EHonda.CROUCH, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],

      ["knockdown-1",                 [[[2180, 1713,  115,   86], [ 56,  80], 17], PushBox.EHonda.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["knockdown-2",                 [[[2317, 1726,  108,   73], [ 56,  71], 17], PushBox.EHonda.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["knockdown-3",                 [[[  43, 2166,   83,   92], [ 69,  92], 17]]],

      ["getup-1",                     [[[ 945, 2053,  150,   56], [ 77,  49], 17], PushBox.EHonda.CROUCH, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["getup-2",                     [[[1117, 2040,  105,   69], [ 61,  69], 17], PushBox.EHonda.CROUCH, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["getup-3",                     [[[ 860,  431,   81,   79], [ 34, 118], 15], PushBox.EHonda.JUMP, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["getup-4",                     [[[ 730,  435,  108,   75], [ 66, 119], 15], PushBox.EHonda.JUMP, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["getup-5",                     [[[ 344,  246,   94,   70], [ 48,  64], 17], PushBox.EHonda.CROUCH, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["getup-6",                     [[[ 226,  240,   96,   76], [ 48,  70], 17], PushBox.EHonda.CROUCH, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["getup-7",                     [[[ 107,  232,   97,   84], [ 51,  78], 17], PushBox.EHonda.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["getup-8",                     [[[1082,   43,  107,   91], [ 54,  85], 17], PushBox.EHonda.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],

      ["ko-airborne-1",               [[[ 574, 1872,  103,   88], [ 67,  80], 15]]],
      ["ko-airborne-2",               [[[ 699, 1872,  112,   88], [ 67,  83], 15]]],

      ["ko-impact-1",                 [[[  43, 2166,   83,   92], [ 69,  92], 15]]],

      ["ko-bounce-1",                 [[[ 699, 1872,  112,   88], [ 67,  83], 15]]],

      ["ko-grounded-1",               [[[ 945, 2053,  150,   56], [ 77,  49], 17]]],

      ["winner-pose-1",               [[[ 919, 2359,  100,   87], [ 56,  81], 17]]],
      ["winner-pose-2",               [[[1041, 2346,  101,  100], [ 51,  94], 17]]],
      ["winner-pose-3",               [[[1164, 2310,   94,  136], [ 50, 130], 17]]],
      ["winner-pose-4",               [[[ 889, 1553,  122,   89], [ 53,  83], 17]]],
      ["winner-pose-5",               [[[1705, 2364,  147,   82], [ 57,  76], 17]]],
      ["winner-pose-6",               [[[1874, 2364,  147,   82], [ 57,  76], 17]]],
      ["winner-pose-7",               [[[2043, 2361,  147,   85], [ 57,  79], 17]]],
      ["winner-pose-8",               [[[2212, 2361,  147,   85], [ 57,  79], 17]]],
      ["winner-pose-9",               [[[2381, 2361,  147,   85], [ 57,  79], 17]]],

      ["loser-pose-1",                [[[1111,  246,  101,   70], [ 51,  64], 17]]],

      ["electrocuted-1",              [[[1943, 1708,   80,   91], [ 64,  85], 0]]],
      ["electrocuted-2",              [[[2391, 1851,  108,  109], [ 76, 100], 0]]],

      ["burned-1",                    [[[ 390, 2516,  119,   69], [ 57,  79], 0]]],
      ["burned-2",                    [[[ 531, 2514,  121,   71], [ 57,  80], 0]]],
      ["burned-3",                    [[[ 674, 2514,  119,   71], [ 57,  80], 0]]],
      ["burned-shadow",               [[[1183, 2526,  118,   59], [ 57,  69], 0]]],
      ["burned-blue-1",               [[[1691, 2516,  119,   69], [ 57,  79], 0]]],
      ["burned-blue-2",               [[[1832, 2514,  121,   71], [ 57,  80], 0]]],
      ["burned-blue-3",               [[[1975, 2514,  119,   71], [ 57,  80], 0]]],

      ["thrown-fall-2",               [[[  43, 2166,   83,   92], [ 69,  92], 17], PushBox.EHonda.IDLE]],
      ["thrown-fall",                 [[[ 699, 1872,  112,   88], [ 67,  83], 15], PushBox.EHonda.JUMP]],
      ["thrown-1",                    [[[1781, 2161,   96,   97], [ 52,  90], 15]]],
      ["thrown-2",                    [[[1899, 2165,   83,   93], [ 56,  90], 15]]],
      ["thrown-3",                    [[[2004, 2167,   80,   91], [ 64,  90], 15]]],
      ["thrown-4",                    [[[2106, 2172,  115,   86], [ 56,  90], 15]]],
      ["thrown-5",                    [[[2243, 2185,  108,   73], [ 56,  86], 15]]],
      ["thrown-6",                    [[[2373, 2174,  101,   84], [ 56,  86], 15]]],
      ["thrown-7",                    [[[2496, 2170,  103,   88], [ 67,  72], 15]]],
      ["thrown-8",                    [[[ 110, 2358,  112,   88], [ 67,  29], 15]]],
      ["thrown-9",                    [[[ 244, 2354,   83,   92], [ 69,  36], 15]]],
      ["thrown-10",                   [[[ 349, 2377,  105,   69], [ 61,  36], 15]]],
      ["thrown-11",                   [[[ 476, 2390,  150,   56], [ 77,  43], 15]]],
      ["thrown-12",                   [[[ 648, 2355,   97,   91], [ 39,  91], 15]]],

      ["hundred-hand-slap-1",         [[[ 889, 1553,  122,   89], [ 53,  83], 17], [   0,    0,    0,    0], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["hundred-hand-slap-2",         [[[1033, 1560,  181,   82], [ 57,  76], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE, [  13,  -81,  112,   34]]],
      ["hundred-hand-slap-3",         [[[1236, 1545,  140,   97], [ 57,  91], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE, [  25,  -87,   60,   48]]],
      ["hundred-hand-slap-4",         [[[1398, 1560,  168,   82], [ 57,  76], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE, [  24,  -50,   96,   48]]],
      ["hundred-hand-slap-5",         [[[1588, 1560,  150,   82], [ 57,  76], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE, [   0,  -64,   96,   36]]],
      ["hundred-hand-slap-6",         [[[1760, 1545,  178,   97], [ 57,  91], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE, [  36,  -77,   88,   36]]],
      ["hundred-hand-slap-7",         [[[1960, 1560,  129,   82], [ 57,  76], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE, [   6,  -36,   78,   36]]],

      ["hundred-hand-slap-end-1",     [[[ 889, 1553,  122,   89], [ 53,  83], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],

      ["throw-1",                     [[[ 888, 1398,  143,   95], [ 46,  98], 17]]],
      ["throw-2",                     [[[1053, 1382,  101,  111], [ 36, 105], 17]]],
      ["throw-3",                     [[[1176, 1379,   82,  114], [ 28, 108], 17]]],

      ["sumo-headbutt-1",             [[[ 468, 1695,   97,  104], [ 53,  98], 17], PushBox.EHonda.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["sumo-headbutt-2",             [[[ 587, 1711,  101,   88], [ 37,  82], 17], PushBox.EHonda.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]], [   9,  -89,   64,   36]]],
      ["sumo-headbutt-3",             [[[ 710, 1758,  136,   41], [ 67,  82], 15], PushBox.EHonda.JUMP, [[  36,  -73,   30,   26], [ -14,  -79,   56,   34], [ -40,  -79,   28,   34]], [ -12,  -85,   72,   46]]],

      ["grab-1",                      [[[1455, 1394,  110,   99], [ 85,  93], 17]]],
      ["grab-2",                      [[[1587, 1400,   76,   93], [ 79,  87], 17]]],
      ["grab-3",                      [[[1685, 1402,   95,   91], [ 93,  85], 17]]],
      ["grab-4",                      [[[1802, 1416,  105,   77], [106,  71], 17]]],

      ["grab-end-1",                  [[[2104, 1399,  143,   94], [ 46,  97], 17]]],
      ["grab-end-2",                  [[[2269, 1391,  107,  102], [ 23, 105], 17]]],
      ["grab-end-3",                  [[[2398, 1389,  107,  104], [ 23, 107], 17]]],

      ["hundred-hand-slap-8",         [[[1082,   43,  107,   91], [ 54,  85], 17], [   0,    0,    0,    0], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["hundred-hand-slap-9",         [[[ 889, 1553,  122,   89], [ 53,  83], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],
      ["sumo-headbutt-4",             [[[1082,   43,  107,   91], [ 54,  85], 17], PushBox.EHonda.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["sumo-headbutt-5",             [[[1658,  411,   98,   99], [ 54,  93], 17], PushBox.EHonda.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["sumo-headbutt-6",             [[[1778,  405,  104,  105], [ 60,  99], 17], PushBox.EHonda.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["sumo-headbutt-7",             [[[ 730,  435,  108,   75], [ 66, 119], 15], PushBox.EHonda.JUMP, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["sumo-headbutt-8",             [[[ 860,  431,   81,   79], [ 34, 118], 15], PushBox.EHonda.JUMP, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["sumo-headbutt-9",             [[[ 963,  422,  109,   88], [ 53, 119], 15], PushBox.EHonda.JUMP, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["sumo-headbutt-10",            [[[ 107,  232,   97,   84], [ 51,  78], 17], PushBox.EHonda.CROUCH, HurtBox.EHonda.IDLE]],
      ["sumo-headbutt-11",            [[[ 468, 1695,   97,  104], [ 53,  98], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE]],
      ["sumo-headbutt-12",            [[[ 587, 1711,  101,   88], [ 37,  82], 17], PushBox.EHonda.IDLE, HurtBox.EHonda.IDLE, [   9,  -89,   64,   36]]],
      ["sumo-headbutt-13",            [[[ 710, 1758,  136,   41], [ 67,  82], 15], PushBox.EHonda.JUMP, [[   0,    0,    0,    0], [ -31,  -89,   40,   34], [   0,    0,    0,    0]], [ -12,  -85,   72,   46]]],
      ["sumo-headbutt-14",            [[[ 730,  435,  108,   75], [ 66, 119], 15], PushBox.EHonda.JUMP, [[   0,    0,    0,    0], [ -31,  -89,   40,   34], [   0,    0,    0,    0]]]],
      ["sumo-headbutt-15",            [[[ 860,  431,   81,   79], [ 34, 118], 15], PushBox.EHonda.JUMP, [[   0,    0,    0,    0], [ -31,  -89,   40,   34], [   0,    0,    0,    0]]]],
      ["sumo-headbutt-16",            [[[ 963,  422,  109,   88], [ 53, 119], 15], PushBox.EHonda.JUMP, [[   0,    0,    0,    0], [ -31,  -89,   40,   34], [   0,    0,    0,    0]]]],
      ["sumo-headbutt-17",            [[[ 344,  246,   94,   70], [ 48,  64], 17], PushBox.EHonda.CROUCH, [[   0,    0,    0,    0], [ -30,  -54,   62,   30], [   0,    0,    0,    0]]]],
      ["sumo-headbutt-18",            [[[ 226,  240,   96,   76], [ 48,  70], 17], PushBox.EHonda.CROUCH, [[   0,    0,    0,    0], [ -30,  -54,   62,   30], [   0,    0,    0,    0]]]],
      ["sumo-headbutt-19",            [[[ 107,  232,   97,   84], [ 51,  78], 17], PushBox.EHonda.CROUCH, [[   0,    0,    0,    0], [ -30,  -54,   62,   30], [   0,    0,    0,    0]]]],
    ]);

    this.animations = {
      [FighterState.IDLE]: [
        ["idle-1",  8], ["idle-2",  8], ["idle-3",  8],
        ["idle-2",  8],
      ],

      [FighterState.WALK_FORWARD]: [
        ["forwards-1",   4], ["forwards-2",   4], ["forwards-3",   4],
        ["forwards-2",   4], ["forwards-1",   4], ["forwards-6",   4],
        ["backwards-1",  4], ["backwards-2",  4], ["backwards-3",  4],
        ["backwards-2",  4], ["backwards-1",  4], ["forwards-6",   4],
      ],

      [FighterState.WALK_BACKWARD]: [
        ["forwards-1",   4], ["forwards-2",   4], ["forwards-3",   4],
        ["forwards-2",   4], ["forwards-1",   4], ["backwards-6",  4],
        ["backwards-1",  4], ["backwards-2",  4], ["backwards-3",  4],
        ["backwards-2",  4], ["backwards-1",  4], ["backwards-6",  4],
      ],

      [FighterState.JUMP_START]: [
        ["crouch-1",  2], ["crouch-2",  2], ["crouch-3",  2],
        ["crouch-3", FrameDelay.TRANSITION],
      ],

      [FighterState.JUMP_UP]: [
        ["jump-up-1", 10], ["jump-up-2",  5], ["jump-up-3",  5],
        ["jump-up-4",  5], ["jump-up-3",  5], ["jump-up-2",  5],
        ["jump-up-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_FORWARD]: [
        ["jump-forward-1", 10], ["jump-forward-2",  6], ["jump-forward-3",  4],
        ["jump-forward-4",  4], ["jump-forward-5",  6],
        ["jump-forward-6", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_BACKWARD]: [
        ["jump-up-1", 10], ["jump-up-2",  5], ["jump-up-3",  5],
        ["jump-up-4",  5], ["jump-up-3",  5], ["jump-up-2",  5],
        ["jump-up-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_LAND]: [
        ["jump-land-4",  2], ["jump-land-4",  5],
        ["jump-land-4", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH]: [
        ["crouch-3", FrameDelay.FREEZE],
      ],

      [FighterState.CROUCH_DOWN]: [
        ["crouch-1",  2], ["crouch-2",  2],
        ["crouch-3", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_UP]: [
        ["crouch-3",  2], ["crouch-2",  2], ["crouch-1",  2],
        ["crouch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.IDLE_TURN]: [
        ["idle-turn-3",  2], ["idle-turn-2",  2], ["idle-turn-1",  4],
        ["idle-turn-1", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_TURN]: [
        ["crouch-turn-3",  3], ["crouch-turn-2",  3], ["crouch-turn-1",  3],
        ["crouch-3",      FrameDelay.TRANSITION],
      ],

      [FighterState.LIGHT_PUNCH]: [
        ["light-punch-1",  2], ["light-punch-2",  2], ["light-punch-3",  4],
        ["light-punch-2",  2],
        ["light-punch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.MEDIUM_PUNCH]: [
        ["light-punch-1",  2], ["medium-punch-1",  2], ["medium-punch-2",  2],
        ["medium-punch-3",  4], ["medium-punch-2",  2], ["medium-punch-1",  2],
        ["light-punch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.HEAVY_PUNCH]: [
        ["light-punch-1",  3], ["heavy-punch-1",  3], ["heavy-punch-2",  3],
        ["heavy-punch-3",  4], ["heavy-punch-4",  7], ["heavy-punch-5",  5],
        ["heavy-punch-6",  3], ["heavy-punch-1",  2],
        ["light-punch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.LIGHT_KICK]: [
        ["light-punch-1",  3], ["light-kick-1",  3], ["light-kick-2",  3],
        ["light-kick-3",  4], ["light-kick-2",  3], ["light-kick-1",  3],
        ["light-punch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.LIGHT_KICK_CLOSE]: [
        ["light-punch-1",  3], ["light-kick-close-1",  3], ["light-kick-close-2",  3],
        ["light-kick-close-1",  3],
        ["light-punch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.MEDIUM_KICK]: [
        ["light-punch-1",  3], ["light-kick-1",  3], ["light-kick-2",  3],
        ["medium-kick-1",  4], ["light-kick-2",  5], ["light-kick-1",  6],
        ["light-punch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.MEDIUM_KICK_CLOSE]: [
        ["light-punch-1",  3], ["light-kick-close-1",  3], ["medium-kick-close-1",  5],
        ["light-kick-close-1",  7],
        ["light-punch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.HEAVY_KICK]: [
        ["light-punch-1",  3], ["light-kick-1",  3], ["light-kick-2",  3],
        ["heavy-kick-1",  6], ["light-kick-2",  8], ["light-kick-1", 10],
        ["light-punch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.HEAVY_KICK_CLOSE]: [
        ["light-punch-1",  2], ["light-kick-1",  2], ["heavy-kick-close-1",  3],
        ["heavy-kick-close-2",  3], ["heavy-kick-close-3",  5], ["heavy-kick-close-4",  8],
        ["heavy-kick-close-1",  6], ["light-kick-1",  3],
        ["light-punch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_LIGHT_PUNCH]: [
        ["crouch-light-punch-1",  2], ["crouch-light-punch-2",  2], ["crouch-light-punch-3",  8],
        ["crouch-light-punch-2",  2],
        ["crouch-light-punch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_MEDIUM_PUNCH]: [
        ["crouch-light-punch-1",  2], ["crouch-medium-punch-1",  2], ["crouch-medium-punch-2",  2],
        ["crouch-medium-punch-3",  8], ["crouch-medium-punch-2",  6], ["crouch-medium-punch-1",  4],
        ["crouch-light-punch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_HEAVY_PUNCH]: [
        ["crouch-light-punch-1",  2], ["crouch-heavy-punch-1",  3], ["crouch-heavy-punch-2",  4],
        ["crouch-heavy-punch-3",  6], ["crouch-heavy-punch-4",  8], ["crouch-heavy-punch-3",  6],
        ["crouch-heavy-punch-5",  4], ["crouch-heavy-punch-1",  3],
        ["crouch-light-punch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_LIGHT_KICK]: [
        ["crouch-light-punch-1",  3], ["crouch-light-kick-1",  3], ["crouch-light-kick-2",  3],
        ["crouch-light-kick-3",  3], ["crouch-light-kick-2",  3], ["crouch-light-kick-1",  3],
        ["crouch-light-punch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_MEDIUM_KICK]: [
        ["crouch-light-punch-1",  3], ["crouch-light-kick-1",  3], ["crouch-medium-kick-1",  3],
        ["crouch-medium-kick-2",  6], ["crouch-light-kick-2",  5], ["crouch-light-kick-1",  4],
        ["crouch-light-punch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_HEAVY_KICK]: [
        ["crouch-light-punch-1",  3], ["crouch-heavy-kick-1",  4], ["crouch-heavy-kick-2",  6],
        ["crouch-heavy-kick-3",  4], ["crouch-heavy-kick-4",  8], ["crouch-heavy-kick-5",  6],
        ["crouch-light-punch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.JUMP_UP_LIGHT_PUNCH]: [
        ["jump-up-light-punch-1",  3], ["jump-up-light-punch-2",  4], ["jump-up-light-punch-3",  4],
        ["jump-up-light-punch-4",  4], ["jump-up-light-punch-5",  8], ["jump-up-light-punch-6",  4],
        ["jump-up-light-punch-3",  4], ["jump-up-light-punch-2",  4],
        ["jump-up-light-punch-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_UP_MEDIUM_PUNCH]: [
        ["jump-up-light-punch-1",  3], ["jump-up-light-punch-2",  4], ["jump-up-medium-punch-1",  4],
        ["jump-up-medium-punch-2",  4], ["jump-up-light-punch-5",  8], ["jump-up-light-punch-6",  4],
        ["jump-up-light-punch-3",  4], ["jump-up-light-punch-2",  4],
        ["jump-up-light-punch-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_UP_HEAVY_PUNCH]: [
        ["jump-up-light-punch-1",  3], ["jump-up-heavy-punch-1",  4], ["jump-up-heavy-punch-2",  4],
        ["jump-up-heavy-punch-3",  8], ["jump-up-heavy-punch-4",  4], ["jump-up-heavy-punch-1",  4],
        ["jump-up-light-punch-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_DIAGONAL_LIGHT_PUNCH]: [
        ["jump-roll-light-punch-1",  3], ["jump-roll-light-punch-2",  4], ["jump-roll-light-punch-3",  4],
        ["jump-roll-light-punch-4",  4], ["jump-roll-light-punch-5",  8], ["jump-roll-light-punch-6",  4],
        ["jump-roll-light-punch-3",  4], ["jump-roll-light-punch-2",  4],
        ["jump-roll-light-punch-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_DIAGONAL_MEDIUM_PUNCH]: [
        ["jump-roll-medium-punch-1",  3], ["jump-roll-light-punch-2",  4], ["jump-roll-medium-punch-2",  4],
        ["jump-roll-medium-punch-3",  4], ["jump-roll-light-punch-5",  8], ["jump-roll-light-punch-6",  4],
        ["jump-roll-light-punch-3",  4], ["jump-roll-light-punch-2",  4],
        ["jump-roll-light-punch-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_DIAGONAL_HEAVY_PUNCH]: [
        ["jump-roll-light-punch-1",  3], ["jump-roll-heavy-punch-1",  4], ["jump-roll-heavy-punch-2",  4],
        ["jump-roll-heavy-punch-3",  8], ["jump-roll-heavy-punch-4",  4], ["jump-roll-heavy-punch-1",  4],
        ["jump-roll-light-punch-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_UP_LIGHT_KICK]: [
        ["jump-up-light-kick-1",  3], ["jump-up-light-kick-2",  4], ["jump-up-light-kick-3", 30],
        ["jump-up-light-kick-2",  4],
        ["jump-up-light-kick-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_UP_MEDIUM_KICK]: [
        ["jump-up-medium-kick-1",  3], ["jump-up-medium-kick-2",  4], ["jump-up-medium-kick-3", 12],
        ["jump-up-medium-kick-2",  4], ["jump-up-medium-kick-1",  4], ["jump-up-medium-kick-4",  4],
        ["jump-up-medium-kick-5",  4], ["jump-up-medium-kick-6",  4],
        ["jump-up-medium-kick-7", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_UP_HEAVY_KICK]: [
        ["jump-up-medium-kick-1",  3], ["jump-up-medium-kick-2",  4], ["jump-up-medium-kick-3",  6],
        ["jump-up-medium-kick-2",  4], ["jump-up-medium-kick-1",  4], ["jump-up-medium-kick-4",  4],
        ["jump-up-medium-kick-5",  4], ["jump-up-medium-kick-6",  4],
        ["jump-up-medium-kick-7", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_DIAGONAL_LIGHT_KICK]: [
        ["jump-roll-light-kick-1",  3], ["jump-roll-light-kick-2",  4],
        ["jump-roll-light-kick-3", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_DIAGONAL_MEDIUM_KICK]: [
        ["jump-roll-medium-kick-1",  3], ["jump-roll-medium-kick-2",  4],
        ["jump-roll-medium-kick-3", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_DIAGONAL_HEAVY_KICK]: [
        ["jump-up-light-kick-1",  3], ["jump-up-light-kick-2",  4], ["jump-up-light-kick-3", 12],
        ["jump-up-light-kick-2",  4], ["jump-up-light-kick-1",  4], ["jump-roll-heavy-kick-1",  4],
        ["jump-roll-heavy-kick-2",  4], ["jump-roll-heavy-kick-3",  4],
        ["jump-roll-light-punch-1", FrameDelay.FREEZE],
      ],

      [FighterState.BLOCK_STAND]: [
        ["block-stand-1",  8],
        ["block-stand-2", FrameDelay.FREEZE],
      ],

      [FighterState.BLOCK_STAND_LIGHT]: [
        ["block-stand-3", FrameDelay.FREEZE],
      ],

      [FighterState.BLOCK_STAND_MEDIUM]: [
        ["block-stand-3", FrameDelay.FREEZE],
      ],

      [FighterState.BLOCK_STAND_HEAVY]: [
        ["block-stand-3", FrameDelay.FREEZE],
      ],

      [FighterState.BLOCK_CROUCH]: [
        ["block-crouch-1",  8],
        ["block-crouch-2", FrameDelay.FREEZE],
      ],

      [FighterState.BLOCK_CROUCH_LIGHT]: [
        ["block-crouch-3", FrameDelay.FREEZE],
      ],

      [FighterState.BLOCK_CROUCH_MEDIUM]: [
        ["block-crouch-3", FrameDelay.FREEZE],
      ],

      [FighterState.BLOCK_CROUCH_HEAVY]: [
        ["block-crouch-3", FrameDelay.FREEZE],
      ],

      [FighterState.HURT_CROUCH_LIGHT]: [
        ["hit-crouch-1", FIGHTER_HURT_DELAY],
        ["hit-crouch-1", FrameDelay.FREEZE],
      ],

      [FighterState.HURT_CROUCH_MEDIUM]: [
        ["hit-crouch-2", FIGHTER_HURT_DELAY], ["hit-crouch-2",  8],
        ["hit-crouch-3", FrameDelay.FREEZE],
      ],

      [FighterState.HURT_CROUCH_HEAVY]: [
        ["hit-crouch-4", FIGHTER_HURT_DELAY], ["hit-crouch-4", 12],
        ["hit-crouch-5", FrameDelay.FREEZE],
      ],

      [FighterState.SWEEP_FALL]: [
        ["sweep-fall-1",  6], ["sweep-fall-2",  6], ["sweep-fall-3", 16],
        ["sweep-fall-4", FrameDelay.FREEZE],
      ],

      [FighterState.SWEEP_GROUNDED]: [
        ["sweep-grounded-1", FrameDelay.FREEZE],
      ],

      [FighterState.GETUP]: [
        ["getup-1",  6], ["getup-2",  6], ["getup-3",  6],
        ["getup-4",  6], ["getup-5",  1], ["getup-6",  1],
        ["getup-7",  1],
        ["getup-8", FrameDelay.TRANSITION],
      ],

      [FighterState.HURT_HEAD_LIGHT]: [
        ["hit-face-1", FIGHTER_HURT_DELAY], ["hit-face-1", 11],
        ["hit-face-1", FrameDelay.TRANSITION],
      ],

      [FighterState.HURT_HEAD_MEDIUM]: [
        ["hit-face-1", FIGHTER_HURT_DELAY], ["hit-face-1",  3], ["hit-face-2", 13],
        ["hit-face-2", FrameDelay.TRANSITION],
      ],

      [FighterState.HURT_HEAD_HEAVY]: [
        ["hit-face-1", FIGHTER_HURT_DELAY], ["hit-face-1",  3], ["hit-face-2",  4],
        ["hit-face-3", 13],
        ["hit-face-3", FrameDelay.TRANSITION],
      ],

      [FighterState.HURT_BODY_LIGHT]: [
        ["hit-stomach-1", FIGHTER_HURT_DELAY], ["hit-stomach-1", 11],
        ["hit-stomach-1", FrameDelay.TRANSITION],
      ],

      [FighterState.HURT_BODY_MEDIUM]: [
        ["hit-stomach-1", FIGHTER_HURT_DELAY], ["hit-stomach-1",  3], ["hit-stomach-2", 13],
        ["hit-stomach-2", FrameDelay.TRANSITION],
      ],

      [FighterState.HURT_BODY_HEAVY]: [
        ["hit-stomach-1", FIGHTER_HURT_DELAY], ["hit-stomach-1",  3], ["hit-stomach-2",  4],
        ["hit-stomach-3", 13],
        ["hit-stomach-3", FrameDelay.TRANSITION],
      ],

      [FighterState.HURT_AIR]: [
        ["hurt-air-1", 30 + FIGHTER_HURT_DELAY], ["hurt-air-2",  3], ["hurt-air-3",  3],
        ["hurt-air-4",  3], ["hurt-air-5",  3], ["hurt-air-6",  3],
        ["hurt-air-7",  3],
        ["hurt-air-8", FrameDelay.FREEZE],
      ],

      [FighterState.KO_AIRBORNE]: [
        ["ko-airborne-1",  6],
        ["ko-airborne-2", FrameDelay.FREEZE],
      ],

      [FighterState.KO_IMPACT]: [
        ["ko-impact-1",  4],
        ["ko-impact-1", FrameDelay.TRANSITION],
      ],

      [FighterState.KO_BOUNCE]: [
        ["ko-bounce-1", FrameDelay.FREEZE],
      ],

      [FighterState.KO_GROUNDED]: [
        ["ko-grounded-1", FrameDelay.FREEZE],
      ],

      [FighterState.WINNER_POSE]: [
        ["winner-pose-1",  1, "laugh"], ["winner-pose-1",  7], ["winner-pose-2",  8],
        ["winner-pose-3", FrameDelay.FREEZE],
      ],

      [FighterState.WINNER_POSE_2]: [
        ["idle-4",  8], ["winner-pose-4",  8], ["winner-pose-5",  1, "e-honda-dosukoi"],
        ["winner-pose-5", 15], ["winner-pose-6",  8], ["winner-pose-7",  8],
        ["winner-pose-8",  8], ["winner-pose-9",  8],
        ["winner-pose-5", FrameDelay.FREEZE],
      ],

      [FighterState.LOSER_POSE]: [
        ["loser-pose-1", FrameDelay.FREEZE],
      ],

      [FighterState.DRAW_POSE]: [
        ["loser-pose-1", FrameDelay.FREEZE],
      ],

      [FighterState.BLOCK_STAND_RELEASE]: [
        ["block-stand-2",  8], ["block-stand-1",  8], ["block-stand-1",  8],
        ["block-stand-1", FrameDelay.TRANSITION],
      ],

      [FighterState.BLOCK_CROUCH_RELEASE]: [
        ["block-crouch-2",  8], ["block-crouch-1",  8], ["block-crouch-1",  8],
        ["block-crouch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.STUN]: [
        ["stun-3", 20], ["stun-2", 16], ["stun-1", 20],
        ["stun-2", 16],
      ],

      [FighterState.ELECTROCUTED]: [
        ["electrocuted-1",  5], ["electrocuted-2",  5],
      ],

      ...BurnAnimations,

      [FighterState.THROWN_FALL]: [
        ["thrown-fall", FrameDelay.FREEZE], ["thrown-fall-2", FrameDelay.FREEZE],
        ["ko-impact-1",  4], ["ko-impact-1", FrameDelay.TRANSITION],
        ["ko-bounce-1", FrameDelay.FREEZE], ["getup-2",  8],
        ["ko-grounded-1", FrameDelay.FREEZE],
      ],

      [FighterState.THROWN]: [
        ["hit-face-1",  8], ["hit-face-2",  8], ["hit-face-3",  8],
        ["hit-stomach-1",  8], ["hit-stomach-2",  8], ["hit-stomach-3",  8],
        ["ko-airborne-1",  8], ["ko-airborne-2",  8], ["ko-impact-1",  8],
        ["getup-2",  8], ["getup-1",  8], ["thrown-1",  8],
        ["thrown-2",  8], ["thrown-3",  8], ["thrown-4",  8],
        ["thrown-5",  8], ["thrown-6",  8], ["thrown-7",  8],
        ["thrown-8",  8], ["thrown-9",  8], ["thrown-10",  8],
        ["thrown-11",  8], ["thrown-12",  2],
        ["thrown-12", FrameDelay.TRANSITION],
      ],

      [FighterState.KNOCKDOWN]: [
        ["knockdown-1",  4],
        ["knockdown-2", FrameDelay.FREEZE],
      ],

      [FighterState.KNOCKDOWN_1]: [
        ["ko-airborne-2",  8],
        ["ko-airborne-2", FrameDelay.TRANSITION],
      ],

      [FighterState.KNOCKDOWN_2]: [
        ["knockdown-1",  4], ["knockdown-2",  9],
        ["knockdown-2", FrameDelay.TRANSITION],
      ],

      [FighterState.KNOCKDOWN_3]: [
        ["hit-face-1",  4], ["hit-face-2",  9],
        ["hit-face-2", FrameDelay.TRANSITION],
      ],

      [FighterState.KNOCKDOWN_4]: [
        ["knockdown-3",  8],
        ["knockdown-3", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_STEP_END]: [
        ["idle-4",  8], ["jump-land-3",  8], ["jump-land-2",  8],
        ["jump-land-3",  8], ["idle-4",  8],
        ["idle-4", FrameDelay.TRANSITION],
      ],

      [FighterState.STAND]: [
        ["idle-4",  8],
        ["idle-4", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_STEP]: [
        ["idle-4",  2], ["jump-land-3",  2], ["jump-land-2",  2],
        ["jump-land-1",  2], ["jump-land-1",  2],
        ["jump-land-1", FrameDelay.TRANSITION],
      ],

      [FighterState.KNEE_BASH]: [
        ["light-punch-1",  3], ["light-kick-1",  3], ["heavy-kick-close-1",  3],
        ["knee-bash-1",  3], ["knee-bash-2",  3], ["knee-bash-3",  2],
        ["heavy-kick-close-1",  2], ["light-kick-1",  2],
        ["light-punch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.HUNDRED_HAND_SLAP_LIGHT]: [
        ["idle-4",  4], ["hundred-hand-slap-9",  4], ["hundred-hand-slap-2",  4],
        ["hundred-hand-slap-3",  4], ["hundred-hand-slap-4",  4], ["hundred-hand-slap-5",  4, 'grunt'],
        ["hundred-hand-slap-6",  4], ["hundred-hand-slap-7",  4],
      ],

      [FighterState.HUNDRED_HAND_SLAP_MEDIUM]: [
        ["idle-4",  4], ["hundred-hand-slap-9",  4], ["hundred-hand-slap-2",  2],
        ["hundred-hand-slap-3",  2], ["hundred-hand-slap-4",  2], ["hundred-hand-slap-5",  2],
        ["hundred-hand-slap-6",  2], ["hundred-hand-slap-7",  2, 'grunt'],
      ],

      [FighterState.HUNDRED_HAND_SLAP_HEAVY]: [
        ["idle-4",  4], ["hundred-hand-slap-9",  4], ["hundred-hand-slap-2",  1],
        ["hundred-hand-slap-3",  1], ["hundred-hand-slap-4",  1], ["hundred-hand-slap-5",  1],
        ["hundred-hand-slap-6",  1, 'grunt'], ["hundred-hand-slap-7",  1],
      ],

      [FighterState.HUNDRED_HAND_SLAP_END]: [
        ["hundred-hand-slap-end-1",  4], ["idle-4",  1],
        ["idle-4", FrameDelay.TRANSITION],
      ],

      [FighterState.THROW]: [
        ["grab-1", 15], ["grab-2", 10], ["grab-3",  6],
        ["grab-4",  6], ["grab-4",  1], ["grab-4", 30, "grunt"],
        ["grab-4", FrameDelay.TRANSITION],
      ],

      [FighterState.SUMO_HEADBUTT_LIGHT]: [
        ["sumo-headbutt-4",  3], ["sumo-headbutt-5",  3], ["sumo-headbutt-6",  6],
        ["sumo-headbutt-1",  3], ["sumo-headbutt-2",  3], ["sumo-headbutt-3", 53, 'e-honda-dosukoi'],
        ["sumo-headbutt-7",  4], ["sumo-headbutt-8",  4], ["sumo-headbutt-9",  4],
        ["jump-land-1",  8, 'land'], ["jump-land-2",  2], ["sumo-headbutt-10",  2],
        ["idle-4",  1],
        ["idle-4", FrameDelay.TRANSITION],
      ],

      [FighterState.SUMO_HEADBUTT_MEDIUM]: [
        ["idle-4",  3], ["block-stand-1",  3], ["block-stand-2",  6],
        ["sumo-headbutt-11",  3], ["sumo-headbutt-12",  3], ["sumo-headbutt-13", 53, 'e-honda-dosukoi'],
        ["sumo-headbutt-14",  4], ["sumo-headbutt-15",  4], ["sumo-headbutt-16",  4],
        ["sumo-headbutt-17",  8, 'land'], ["sumo-headbutt-18",  2], ["sumo-headbutt-19",  2],
        ["idle-4",  1],
        ["idle-4", FrameDelay.TRANSITION],
      ],

      [FighterState.SUMO_HEADBUTT_HEAVY]: [
        ["idle-4",  3], ["block-stand-1",  3], ["block-stand-2",  6],
        ["sumo-headbutt-11",  3], ["sumo-headbutt-12",  3], ["sumo-headbutt-13", 53, 'e-honda-dosukoi'],
        ["sumo-headbutt-14",  4], ["sumo-headbutt-15",  4], ["sumo-headbutt-16",  4],
        ["sumo-headbutt-17",  8, 'land'], ["sumo-headbutt-18",  2], ["sumo-headbutt-19",  2],
        ["idle-4",  1],
        ["idle-4", FrameDelay.TRANSITION],
      ],

      [FighterState.GRAB]: [
        ["throw-1",  7], ["throw-2",  8], ["throw-3",  1],
        ["throw-3",  7, "grunt"],
      ],

      [FighterState.KICK_GRAB]: [
        ["grab-end-1",  2], ["grab-end-2",  8], ["grab-end-3",  1],
        ["grab-end-3", 10, "grunt"],
      ],
    };

    this.states[FighterState.LIGHT_KICK].closeAttack  = { range: 57, animation: FighterState.LIGHT_KICK_CLOSE };
    this.states[FighterState.MEDIUM_KICK].closeAttack = { range: 70, animation: FighterState.MEDIUM_KICK_CLOSE };
    this.states[FighterState.HEAVY_KICK].closeAttack  = { range: 70, animation: FighterState.HEAVY_KICK_CLOSE };

    this.states[FighterState.MEDIUM_KICK].directionalAttack = {
      isPressed: this.isHorizontalAttack.bind(this, 96),
      animation: FighterState.KNEE_BASH,
    };

    this.secondHitFrames = {
      [FighterState.HEAVY_KICK_CLOSE]:   4,
      [FighterState.CROUCH_MEDIUM_KICK]: 3,
      [FighterState.KNEE_BASH]:          4,
    };

    this.addSpecialMove(SpecialMove.SUMO_HEADBUTT, {
      motion: SpecialMoveMotion.CHARGE_BACK, attackType: FighterAttackType.PUNCH, charge: 60,
      update: this.handleRushState,
      damage: [29, 29, 29], score: 500,
      rush: { start: 19, stop: 70, recovery: 6 },
    });

    this.addSpecialMove(SpecialMove.HUNDRED_HAND_SLAP, {
      motion: SpecialMoveMotion.RAPID, attackType: FighterAttackType.PUNCH, presses: 8,
      update: this.handleRapidAttackState,
      hitSound: this.hitStrengthSounds[FighterAttackStrength.HEAVY][FighterAttackType.PUNCH],
      damage: [27, 27, 33], score: 500, duration: [16, 16, 16], loop: 2,
      end: FighterState.HUNDRED_HAND_SLAP_END,
    });

    this.throwMoves = {
      [FighterState.THROW]: {
        box: ThrowBox.GROUND_LONG, reverse: true, step: 40, release: 38, damage: 42, score: 1000,
        velocity: { x: 3.5, y: -3.5 }, gravity: 72 / 256 * FPS * FPS,
        poses: {
          Blanka:  [[0, -5, 0, -1], [10, -5, -14, -1], [11, 17, -40, -1], [11, 73, -46, -1], [11, 73, -46, -1]],
          Chunli:  [[0, -19, 0, -1], [8, -5, -26, -1], [9, -1, -49, -1], [9, 87, -60, -1], [9, 87, -60, -1]],
          Dhalsim: [[0, -2, 0, -1], [3, -1, -1, -1], [8, 6, -17, -1], [8, 36, -26, -1], [8, 36, -26, -1]],
          Guile:   [[0, 0, 2, -1], [9, 12, -24, -1], [10, 17, -36, -1], [10, 76, -59, -1], [10, 76, -59, -1]],
          Ken:     [[4, -8, 0, -1], [8, 8, -25, -1], [9, 21, -38, -1], [11, 85, -50, -1], [11, 85, -50, -1]],
          Ryu:     [[4, -8, 0, -1], [8, 8, -25, -1], [9, 21, -38, -1], [11, 85, -50, -1], [11, 85, -50, -1]],
          Zangief: [[0, -6, 0, -1], [10, 6, -12, -1], [10, 36, -12, -1], [13, 75, -47, -1], [13, 75, -47, -1]],
        },
      },

      [FighterState.GRAB]: {
        splash: [40, -77],
        box: ThrowBox.GROUND_LONG, fixed: true, release: 129, damage: 28, score: 500,
        loop: 1, counter: 2, repeat: 6, escape: 26, hitFrames: [3],
        poses: {
          Blanka:  [[0, 60, -28, -1], [1, 22, -34, -1], [1, 22, -34, -1], [2, 1, -38, -1]],
          Chunli:  [[0, 63, -25, -1], [1, 29, -25, -1], [1, 29, -25, -1], [2, 13, -26, -1]],
          Dhalsim: [[0, 64, -21, -1], [1, 33, -22, -1], [1, 33, -22, -1], [3, 13, -21, -1]],
          Guile:   [[0, 60, -30, -1], [1, 27, -25, -1], [1, 27, -25, -1], [2, 9, -30, -1]],
          Ken:     [[1, 48, -27, -1], [2, 18, -33, -1], [2, 18, -33, -1], [3, 3, -35, -1]],
          Ryu:     [[1, 48, -27, -1], [2, 18, -33, -1], [2, 18, -33, -1], [3, 3, -35, -1]],
          Zangief: [[0, 50, -17, -1], [1, 19, -15, -1], [1, 19, -15, -1], [2, 14, -14, -1]],
        },
      },

      [FighterState.KICK_GRAB]: {
        splash: [57, -64],
        box: ThrowBox.GROUND_LONG, fixed: true, release: 129, damage: 28, score: 500,
        loop: 1, counter: 2, repeat: 6, escape: 47, hitFrames: [3],
        poses: {
          Blanka:  [[0, 84, -6, -1], [4, 85, -9, -1], [6, 59, -17, -1], [6, 59, -17, -1]],
          Chunli:  [[0, 67, -8, -1], [4, 67, -8, -1], [5, 42, -7, -1], [5, 42, -7, -1]],
          Dhalsim: [[0, 83, 0, -1], [5, 79, 0, -1], [6, 58, 9, -1], [6, 58, 9, -1]],
          Guile:   [[0, 75, -6, -1], [5, 75, -6, -1], [6, 62, -7, -1], [6, 62, -7, -1]],
          Ken:     [[4, 79, -7, -1], [5, 70, -6, -1], [7, 43, -15, -1], [7, 43, -15, -1]],
          Ryu:     [[4, 79, -7, -1], [5, 70, -6, -1], [7, 43, -15, -1], [7, 43, -15, -1]],
          Zangief: [[0, 71, 0, -1], [7, 88, 2, -1], [8, 52, -7, -1], [8, 52, -7, -1]],
        },
      },
    };

    this.states[FighterState.MEDIUM_PUNCH].throw = FighterState.THROW;
    this.states[FighterState.HEAVY_PUNCH].throw  = FighterState.GRAB;
    this.states[FighterState.HEAVY_KICK].throw   = FighterState.KICK_GRAB;

    this.initialVelocity = {
      x: {
        [FighterState.WALK_FORWARD]:   142.5,
        [FighterState.WALK_BACKWARD]:  -97.5,
        [FighterState.JUMP_FORWARD]:    832 / 256 * FPS,
        [FighterState.JUMP_BACKWARD]:  -864 / 256 * FPS,
      },
      jump: {
        [FighterState.JUMP_UP]:       -1696 / 256 * FPS,
        [FighterState.JUMP_FORWARD]:  -1664 / 256 * FPS,
        [FighterState.JUMP_BACKWARD]: -1696 / 256 * FPS,
      },
    };

    this.gravity          =  76 / 256 * FPS * FPS;
    this.jumpAcceleration =   5 / 256 * FPS * FPS;
  }

  getHitSound(attackStrength, attackType) {
    if (this.currentAnimation === FighterState.JUMP_UP_LIGHT_PUNCH) return;
    if (this.getFrameKey() === 'jump-up-medium-punch-1') return this.hitStrengthSounds[FighterAttackStrength.LIGHT][FighterAttackType.PUNCH];
    if (this.currentAnimation === FighterState.KNEE_BASH) return this.hitStrengthSounds[FighterAttackStrength.HEAVY][FighterAttackType.KICK];

    return super.getHitSound(attackStrength, attackType);
  }

  handleLightAttackReset(time) {
    if (this.currentState !== FighterState.LIGHT_PUNCH || this.animationFrame !== 3) return;
    if (!control.isDown(this.playerId) || !control.isLightPunch(this.playerId)) return;

    this.changeState(FighterState.CROUCH_LIGHT_PUNCH, time);
  }
}
