import { FIGHTER_HURT_DELAY, FighterState, FighterAttackReaction, FighterAttackStrength, FighterAttackType, FrameDelay, BurnAnimations, HurtBox, PushBox, ThrowBox, SpecialMove, SpecialMoveMotion } from '../../constants/fighter.js';
import { Fighter } from './Fighter.js';
import { FPS } from '../../constants/game.js';

export class Ken extends Fighter {
  constructor(playerId, onAttackHit) {
    super(playerId, onAttackHit);
    this.image = document.querySelector('img[alt=\'ken\']');

    this.frames = new Map([
      ["idle-1",                      [[[ 229,   49,   60,   89], [ 34,  86], 27], PushBox.Ken.IDLE, HurtBox.Ken.IDLE]],
      ["idle-2",                      [[[ 148,   48,   59,   90], [ 33,  87], 27], PushBox.Ken.IDLE, HurtBox.Ken.IDLE]],
      ["idle-3",                      [[[ 311,   46,   58,   92], [ 32,  89], 27], PushBox.Ken.IDLE, HurtBox.Ken.IDLE]],
      ["idle-4",                      [[[ 391,   45,   55,   93], [ 31,  90], 27], PushBox.Ken.IDLE, HurtBox.Ken.IDLE]],

      ["forwards-1",                  [[[ 654,   55,   53,   83], [ 27,  81], 27], PushBox.Ken.IDLE, HurtBox.Ken.FORWARD]],
      ["forwards-2",                  [[[ 729,   50,   60,   88], [ 35,  86], 27], PushBox.Ken.IDLE, HurtBox.Ken.FORWARD]],
      ["forwards-3",                  [[[ 811,   48,   64,   90], [ 35,  87], 27], PushBox.Ken.IDLE, HurtBox.Ken.FORWARD]],
      ["forwards-4",                  [[[ 897,   49,   63,   89], [ 29,  88], 27], PushBox.Ken.IDLE, HurtBox.Ken.FORWARD]],
      ["forwards-5",                  [[[ 982,   49,   54,   89], [ 25,  87], 27], PushBox.Ken.IDLE, HurtBox.Ken.FORWARD]],
      ["forwards-6",                  [[[1058,   49,   50,   89], [ 25,  86], 27], PushBox.Ken.IDLE, HurtBox.Ken.FORWARD]],

      ["backwards-1",                 [[[1316,   51,   61,   87], [ 35,  85], 27], PushBox.Ken.IDLE, HurtBox.Ken.BACKWARD]],
      ["backwards-2",                 [[[1399,   48,   59,   90], [ 36,  87], 27], PushBox.Ken.IDLE, HurtBox.Ken.BACKWARD]],
      ["backwards-3",                 [[[1480,   48,   57,   90], [ 36,  88], 27], PushBox.Ken.IDLE, HurtBox.Ken.BACKWARD]],
      ["backwards-4",                 [[[1559,   48,   58,   90], [ 38,  89], 27], PushBox.Ken.IDLE, HurtBox.Ken.BACKWARD]],
      ["backwards-5",                 [[[1639,   47,   58,   91], [ 36,  88], 27], PushBox.Ken.IDLE, HurtBox.Ken.BACKWARD]],
      ["backwards-6",                 [[[1719,   49,   57,   89], [ 36,  87], 27], PushBox.Ken.IDLE, HurtBox.Ken.BACKWARD]],

      ["jump-up-1",                   [[[1796,  190,   56,  104], [ 32, 107], 26], PushBox.Ken.JUMP, HurtBox.Ken.JUMP]],
      ["jump-up-2",                   [[[1874,  205,   50,   89], [ 25, 103], 26], PushBox.Ken.JUMP, HurtBox.Ken.JUMP]],
      ["jump-up-3",                   [[[1946,  217,   54,   77], [ 25, 103], 26], PushBox.Ken.JUMP, HurtBox.Ken.JUMP]],
      ["jump-up-4",                   [[[2022,  224,   48,   70], [ 28, 101], 26], PushBox.Ken.JUMP, HurtBox.Ken.JUMP]],
      ["jump-up-5",                   [[[2092,  208,   48,   86], [ 25, 103], 26], PushBox.Ken.JUMP, HurtBox.Ken.JUMP]],
      ["jump-up-6",                   [[[2162,  191,   55,  103], [ 32, 107], 26], PushBox.Ken.JUMP, [[ -19, -104,   24,   16], [ -26,  -89,   40,   42], [ -22,  -65,   38,   18]]]],

      ["jump-roll-1",                 [[[ 193,  346,   55,  103], [ 25, 106], 26], PushBox.Ken.JUMP, [[ -11, -105,   24,   16], [ -26,  -89,   40,   42], [ -22,  -65,   38,   18]]]],
      ["jump-roll-2",                 [[[ 270,  371,   61,   78], [ 22,  90], 26], PushBox.Ken.JUMP, [[  16,  -89,   24,   16], [ -14,  -90,   40,   42], [ -22,  -65,   38,   18]]]],
      ["jump-roll-3",                 [[[ 353,  407,  104,   42], [ 61,  76], 26], PushBox.Ken.JUMP, [[  21,  -50,   24,   16], [ -14,  -80,   40,   42], [ -22,  -65,   38,   18]]]],
      ["jump-roll-4",                 [[[ 479,  367,   53,   82], [ 42, 111], 26], PushBox.Ken.JUMP, [[ -39,  -45,   24,   16], [ -30,  -87,   40,   42], [ -34, -117,   44,   48]]]],
      ["jump-roll-5",                 [[[ 554,  405,  122,   44], [ 71,  81], 26], PushBox.Ken.JUMP, [[ -72,  -55,   24,   16], [ -54,  -76,   52,   40], [ -14,  -81,   48,   34]]]],
      ["jump-roll-6",                 [[[ 698,  362,   71,   87], [ 53,  98], 26], PushBox.Ken.JUMP, [[ -55,  -99,   24,   16], [ -48,  -86,   44,   38], [ -22,  -65,   38,   18]]]],

      ["jump-forward-1",              [[[2162,  191,   55,  103], [ 32, 107], 26], PushBox.Ken.JUMP, [[ -19, -104,   24,   16], [ -26,  -89,   40,   42], [ -22,  -65,   38,   18]]]],

      ["jump-land-1",                 [[[1719,  209,   55,   85], [ 29,  83], 27], PushBox.Ken.IDLE, HurtBox.Ken.IDLE]],

      ["crouch-1",                    [[[ 654,   55,   53,   83], [ 27,  81], 27], PushBox.Ken.IDLE, HurtBox.Ken.IDLE]],
      ["crouch-2",                    [[[ 281,  225,   57,   69], [ 25,  66], 27], PushBox.Ken.BEND, HurtBox.Ken.BEND]],
      ["crouch-3",                    [[[ 360,  233,   61,   61], [ 25,  58], 27], PushBox.Ken.CROUCH, HurtBox.Ken.CROUCH]],

      ["idle-turn-1",                 [[[2221,   44,   54,   94], [ 27,  90], 27], PushBox.Ken.IDLE, [[ -18,  -88,   28,   18], [ -26,  -73,   40,   42], [ -26,  -30,   40,   32]]]],
      ["idle-turn-2",                 [[[2141,   40,   58,   98], [ 28,  95], 27], PushBox.Ken.IDLE, [[ -18,  -88,   28,   18], [ -26,  -73,   40,   42], [ -26,  -30,   40,   32]]]],
      ["idle-turn-3",                 [[[2065,   43,   54,   95], [ 25,  92], 27], PushBox.Ken.IDLE, [[ -12,  -95,   28,   18], [ -26,  -73,   40,   42], [ -26,  -30,   40,   32]]]],
      ["idle-turn-4",                 [[[1984,   48,   59,   90], [ 26,  87], 27], PushBox.Ken.IDLE, [[ -12,  -95,   28,   18], [ -26,  -73,   40,   42], [ -26,  -30,   40,   32]]]],

      ["crouch-turn-1",               [[[ 360,  233,   61,   61], [ 27,  58], 27], PushBox.Ken.CROUCH, [[ -17,  -59,   24,   18], [ -16,  -45,   44,   24], [ -16,  -23,   44,   24]]]],
      ["crouch-turn-2",               [[[1317,  233,   53,   61], [ 16,  58], 27], PushBox.Ken.CROUCH, [[ -17,  -59,   24,   18], [ -16,  -45,   44,   24], [ -16,  -23,   44,   24]]]],
      ["crouch-turn-3",               [[[1243,  233,   52,   61], [ 25,  58], 27], PushBox.Ken.CROUCH, HurtBox.Ken.CROUCH]],
      ["crouch-turn-4",               [[[1168,  233,   53,   61], [ 27,  58], 27], PushBox.Ken.CROUCH, HurtBox.Ken.CROUCH]],

      ["light-punch-1",               [[[ 120,  523,   64,   91], [ 32,  88], 27], PushBox.Ken.IDLE, HurtBox.Ken.IDLE]],
      ["light-punch-2",               [[[ 206,  523,   92,   91], [ 32,  88], 27], PushBox.Ken.IDLE, HurtBox.Ken.IDLE, [  10,  -84,   50,   18]]],

      ["light-punch-close-1",         [[[ 559,  520,   60,   94], [ 28,  91], 27], PushBox.Ken.IDLE, HurtBox.Ken.IDLE]],
      ["light-punch-close-2",         [[[ 641,  516,   66,   98], [ 26,  95], 27], PushBox.Ken.IDLE, HurtBox.Ken.IDLE, [  14,  -93,   38,   16]]],

      ["medium-punch-1",              [[[ 969,  519,   74,   95], [ 29,  92], 27], PushBox.Ken.IDLE, HurtBox.Ken.PUNCH]],
      ["medium-punch-2",              [[[1065,  520,  108,   94], [ 24,  92], 27], PushBox.Ken.IDLE, HurtBox.Ken.PUNCH, [  16,  -84,   68,   14]]],
      ["medium-punch-3",              [[[ 559,  520,   60,   94], [ 28,  91], 27], PushBox.Ken.IDLE, [[  -8,  -87,   24,   16], [  -7,  -76,   40,   44], [  -7,  -33,   40,   34]]]],

      ["medium-punch-close-1",        [[[1516,  521,   55,   93], [ 26,  90], 27], PushBox.Ken.IDLE, HurtBox.Ken.IDLE]],
      ["medium-punch-close-2",        [[[1593,  520,   86,   94], [ 30,  91], 27], PushBox.Ken.IDLE, HurtBox.Ken.PUNCH, [  14,  -84,   52,   26]]],
      ["medium-punch-close-3",        [[[1701,  522,   63,   92], [ 28,  89], 27], PushBox.Ken.IDLE, HurtBox.Ken.PUNCH]],
      ["medium-punch-close-4",        [[[1593,  520,   86,   94], [ 30,  91], 27], PushBox.Ken.IDLE, HurtBox.Ken.PUNCH]],

      ["heavy-punch-1",               [[[1065,  520,  108,   94], [ 24,  92], 27], PushBox.Ken.IDLE, HurtBox.Ken.PUNCH, [  16,  -84,   76,   14]]],

      ["heavy-punch-close-1",         [[[1944,  521,   66,   93], [ 28,  91], 27], PushBox.Ken.IDLE, HurtBox.Ken.PUNCH]],
      ["heavy-punch-close-2",         [[[2032,  520,   89,   94], [ 24,  92], 27], PushBox.Ken.IDLE, HurtBox.Ken.PUNCH, [  12,  -84,   62,   26]]],
      ["heavy-punch-close-3",         [[[2143,  501,   82,  113], [ 23, 110], 27], PushBox.Ken.IDLE, HurtBox.Ken.PUNCH, [   8, -108,   72,   40]]],
      ["heavy-punch-close-4",         [[[2032,  520,   89,   94], [ 24,  92], 27], PushBox.Ken.IDLE, HurtBox.Ken.PUNCH]],
      ["heavy-punch-close-5",         [[[ 559,  520,   60,   94], [ 28,  91], 27], PushBox.Ken.IDLE, HurtBox.Ken.PUNCH]],

      ["light-kick-1",                [[[ 152,  696,   66,   92], [ 46,  93], 27], PushBox.Ken.IDLE, [[ -33,  -95,   30,   18], [ -41,  -78,   42,   38], [ -32,  -51,   44,   50]]]],
      ["light-kick-2",                [[[ 240,  696,  114,   92], [ 68,  93], 27], PushBox.Ken.IDLE, [[ -65,  -95,   30,   18], [ -57,  -78,   42,   38], [ -32,  -51,   44,   50]], [ -17,  -97,   66,   28]]],

      ["light-kick-close-1",          [[[ 566,  694,   48,   94], [  6,  91], 27], PushBox.Ken.IDLE, HurtBox.Ken.PUNCH]],
      ["light-kick-close-2",          [[[ 636,  695,   80,   93], [ -3,  90], 27], PushBox.Ken.IDLE, HurtBox.Ken.PUNCH, [  19,  -42,   66,   42]]],

      ["medium-kick-1",               [[[ 240,  696,  114,   92], [ 68,  93], 27], PushBox.Ken.IDLE, [[ -65,  -95,   30,   18], [ -57,  -78,   42,   38], [ -32,  -51,   44,   50]], [ -18,  -97,   80,   28]]],
      ["medium-kick-2",               [[[ 152,  696,   66,   92], [ 46,  93], 27], PushBox.Ken.IDLE, HurtBox.Ken.IDLE]],

      ["medium-kick-close-1",         [[[ 846,  698,   82,   90], [ 32,  87], 27], PushBox.Ken.IDLE, HurtBox.Ken.PUNCH]],
      ["medium-kick-close-2",         [[[ 950,  695,   64,   93], [ 12,  90], 27], PushBox.Ken.IDLE, HurtBox.Ken.PUNCH]],
      ["medium-kick-close-3",         [[[1036,  686,   53,  102], [ -7,  99], 27], PushBox.Ken.IDLE, HurtBox.Ken.PUNCH, [  33,  -78,   40,   42]]],
      ["medium-kick-close-4",         [[[ 148,   48,   59,   90], [ 33,  87], 27], PushBox.Ken.IDLE, HurtBox.Ken.PUNCH]],

      ["heavy-kick-1",                [[[1300,  698,   61,   90], [ 37,  87], 27], PushBox.Ken.IDLE, [[ -41,  -77,   20,   20], [ -25,  -77,   42,   42], [ -11,  -49,   42,   50]]]],
      ["heavy-kick-2",                [[[1383,  694,   95,   94], [ 45,  91], 27], PushBox.Ken.IDLE, [[  11,  -89,   34,   34], [ -25,  -77,   42,   42], [ -11,  -49,   42,   50]], [  14,  -98,   40,   32]]],
      ["heavy-kick-3",                [[[1500,  694,  120,   94], [ 42,  91], 27], PushBox.Ken.IDLE, [[  12,  -90,   62,   34], [ -25,  -77,   42,   42], [ -11,  -49,   42,   50]], [  20,  -96,   62,   24]]],
      ["heavy-kick-4",                [[[1642,  711,  101,   77], [ 39,  74], 27], PushBox.Ken.IDLE, [[ -41,  -77,   20,   20], [ -25,  -77,   42,   42], [ -11,  -49,   42,   50]]]],
      ["heavy-kick-5",                [[[1765,  707,   64,   81], [ 38,  78], 27], PushBox.Ken.IDLE, [[ -41,  -77,   20,   20], [ -25,  -77,   42,   42], [ -11,  -49,   42,   50]]]],

      ["heavy-kick-close-1",          [[[2041,  694,   54,   94], [  6,  91], 27], PushBox.Ken.IDLE, HurtBox.Ken.PUNCH]],
      ["heavy-kick-close-2",          [[[2117,  666,   49,  122], [ -2, 119], 27], PushBox.Ken.IDLE, [[   9, -105,   38,   34], [  -7,  -76,   40,   44], [  -7,  -33,   40,   34]], [  29,  -85,   62,   18]]],
      ["heavy-kick-close-3",          [[[2188,  681,   93,  107], [ -5, 104], 27], PushBox.Ken.IDLE, [[  15,  -95,   68,   34], [  -7,  -76,   40,   44], [  -7,  -33,   40,   34]], [  29,  -85,   58,   26]]],

      ["crouch-light-punch-1",        [[[  87,  905,   69,   61], [ 25,  58], 27], PushBox.Ken.CROUCH, HurtBox.Ken.CROUCH]],
      ["crouch-light-punch-2",        [[[ 178,  905,   95,   61], [ 25,  58], 27], PushBox.Ken.CROUCH, HurtBox.Ken.CROUCH, [  12,  -53,   58,   22]]],

      ["crouch-medium-punch-1",       [[[ 503,  905,   64,   61], [ 25,  58], 27], PushBox.Ken.CROUCH, HurtBox.Ken.CROUCH]],
      ["crouch-medium-punch-2",       [[[ 589,  905,   66,   61], [ 25,  58], 27], PushBox.Ken.CROUCH, HurtBox.Ken.CROUCH]],
      ["crouch-medium-punch-3",       [[[ 677,  904,   92,   62], [ 24,  59], 27], PushBox.Ken.CROUCH, HurtBox.Ken.CROUCH, [   8,  -53,   72,   22]]],

      ["crouch-heavy-punch-1",        [[[ 999,  894,   60,   72], [ 26,  69], 27], PushBox.Ken.BEND, [[  -4,  -70,   24,   18], [ -19,  -55,   40,   30], [ -19,  -29,   40,   30]]]],
      ["crouch-heavy-punch-2",        [[[1081,  875,   73,   91], [ 24,  87], 27], PushBox.Ken.BEND, [[  10,  -93,   40,   52], [  -7,  -76,   40,   44], [  -7,  -33,   40,   34]], [   9,  -88,   56,   40]]],
      ["crouch-heavy-punch-3",        [[[1176,  840,   57,  126], [ 19, 123], 27], PushBox.Ken.BEND, [[  10,  -93,   40,   52], [  -7,  -76,   40,   44], [  -7,  -33,   40,   34]], [  13, -115,   42,   60]]],
      ["crouch-heavy-punch-4",        [[[1081,  875,   73,   91], [ 24,  87], 27], PushBox.Ken.BEND, [[  10,  -93,   40,   52], [  -7,  -76,   40,   44], [  -7,  -33,   40,   34]]]],
      ["crouch-heavy-punch-5",        [[[ 360,  233,   61,   61], [ 25,  58], 27], PushBox.Ken.BEND, HurtBox.Ken.CROUCH]],

      ["crouch-light-kick-1",         [[[1463,  902,   70,   64], [ 26,  60], 27], PushBox.Ken.CROUCH, HurtBox.Ken.CROUCH]],
      ["crouch-light-kick-2",         [[[1555,  902,  112,   64], [ 24,  60], 27], PushBox.Ken.CROUCH, HurtBox.Ken.CROUCH, [  23,  -21,   66,   24]]],

      ["crouch-medium-kick-1",        [[[1989,  906,   97,   60], [ 15,  56], 27], PushBox.Ken.CROUCH, [[   2,  -60,   24,   18], [ -16,  -45,   44,   24], [ -12,  -23,   68,   24]]]],
      ["crouch-medium-kick-2",        [[[2108,  913,  146,   53], [ 32,  49], 27], PushBox.Ken.CROUCH, [[   2,  -60,   24,   18], [ -16,  -45,   44,   24], [ -12,  -23,   68,   24]], [  18,  -21,   80,   24]]],

      ["crouch-heavy-kick-1",         [[[  89, 1061,   52,   60], [ 12,  57], 27], PushBox.Ken.CROUCH, HurtBox.Ken.CROUCH]],
      ["crouch-heavy-kick-2",         [[[ 163, 1063,  121,   58], [ 32,  55], 27], PushBox.Ken.CROUCH, [[   2,  -60,   24,   18], [ -16,  -45,   44,   24], [ -12,  -23,   68,   24]], [  15,  -21,   86,   24], FighterAttackReaction.SWEEP]],
      ["crouch-heavy-kick-3",         [[[ 306, 1062,   62,   59], [ 14,  56], 27], PushBox.Ken.CROUCH, [[   2,  -60,   24,   18], [ -16,  -45,   44,   24], [ -12,  -23,   68,   24]]]],
      ["crouch-heavy-kick-4",         [[[ 390, 1062,   62,   59], [ 38,  56], 27], PushBox.Ken.CROUCH, HurtBox.Ken.CROUCH]],
      ["crouch-heavy-kick-5",         [[[ 474, 1060,   53,   61], [ 27,  58], 27], PushBox.Ken.CROUCH, HurtBox.Ken.CROUCH]],

      ["jump-up-light-punch-1",       [[[ 676, 1052,   52,   69], [ 26, 102], 26], PushBox.Ken.JUMP, [[ -13, -105,   28,   18], [ -26,  -89,   40,   42], [ -26,  -54,   40,   26]]]],
      ["jump-up-light-punch-2",       [[[ 750, 1050,   81,   71], [ 31, 101], 26], PushBox.Ken.JUMP, [[ -13, -105,   28,   18], [ -26,  -89,   40,   42], [ -26,  -54,   40,   26]], [   8,  -90,   42,   32], FighterAttackReaction.JUMP]],

      ["jump-up-medium-punch-1",      [[[1054, 1044,   69,   77], [ 38, 107], 26], PushBox.Ken.JUMP, [[ -13, -105,   28,   18], [ -26,  -89,   40,   42], [ -26,  -54,   40,   26]]]],
      ["jump-up-medium-punch-2",      [[[1145, 1063,   88,   58], [ 34,  98], 26], PushBox.Ken.JUMP, [[ -13, -105,   28,   18], [ -26,  -89,   40,   42], [ -26,  -54,   40,   26]], [  -1,  -90,   62,   32], FighterAttackReaction.JUMP]],
      ["jump-up-medium-punch-3",      [[[2022,  224,   48,   70], [ 28, 101], 26], PushBox.Ken.JUMP, [[ -13, -105,   28,   18], [ -26,  -89,   40,   42], [ -26,  -54,   40,   26]]]],
      ["jump-up-medium-punch-4",      [[[2092,  208,   48,   86], [ 25, 103], 26], PushBox.Ken.JUMP, [[ -13, -105,   28,   18], [ -26,  -89,   40,   42], [ -26,  -54,   40,   26]]]],
      ["jump-up-medium-punch-5",      [[[2162,  191,   55,  103], [ 32, 107], 26], PushBox.Ken.JUMP, [[ -13, -105,   28,   18], [ -26,  -89,   40,   42], [ -26,  -54,   40,   26]]]],

      ["jump-up-light-kick-1",        [[[1874,  205,   50,   89], [ 25, 103], 26], PushBox.Ken.JUMP, [[ -13, -105,   28,   18], [ -26,  -89,   40,   42], [ -26,  -54,   40,   26]]]],
      ["jump-up-light-kick-2",        [[[1671, 1029,   77,   92], [ 35,  96], 26], PushBox.Ken.JUMP, [[ -13, -105,   28,   18], [ -26,  -89,   40,   42], [ -26,  -54,   40,   26]], [ -24,  -94,   68,   38], FighterAttackReaction.JUMP]],

      ["jump-up-medium-kick-1",       [[[1671, 1029,   77,   92], [ 35,  96], 26], PushBox.Ken.JUMP, [[ -13, -105,   28,   18], [ -26,  -89,   40,   42], [ -26,  -54,   40,   26]], [ -23,  -94,   78,   38], FighterAttackReaction.JUMP]],

      ["jump-up-heavy-kick-1",        [[[  95, 1173,   69,  104], [ 36, 106], 26], PushBox.Ken.JUMP, [[ -13, -105,   28,   18], [ -26,  -89,   40,   42], [ -26,  -54,   40,   26]]]],
      ["jump-up-heavy-kick-2",        [[[ 186, 1183,   53,   94], [ 21, 111], 26], PushBox.Ken.JUMP, [[ -13, -105,   28,   18], [ -26,  -89,   40,   42], [ -26,  -54,   40,   26]], [  -7,  -90,   50,   40], FighterAttackReaction.JUMP]],
      ["jump-up-heavy-kick-3",        [[[ 261, 1174,   94,  103], [ 24, 107], 26], PushBox.Ken.JUMP, [[ -13, -105,   28,   18], [ -26,  -89,   40,   42], [ -26,  -54,   40,   26]], [ -12,  -81,   92,   32], FighterAttackReaction.JUMP]],
      ["jump-up-heavy-kick-4",        [[[ 377, 1182,   58,   95], [ 20, 103], 26], PushBox.Ken.JUMP, [[ -13, -105,   28,   18], [ -26,  -89,   40,   42], [ -26,  -54,   40,   26]]]],
      ["jump-up-heavy-kick-5",        [[[ 457, 1189,   58,   88], [ 29, 104], 26], PushBox.Ken.JUMP, [[ -13, -105,   28,   18], [ -26,  -89,   40,   42], [ -26,  -54,   40,   26]]]],

      ["jump-roll-medium-punch-1",    [[[1145, 1063,   88,   58], [ 34,  98], 26], PushBox.Ken.JUMP, [[ -13, -105,   28,   18], [ -26,  -89,   40,   42], [ -26,  -54,   40,   26]], [ -12,  -95,   84,   42], FighterAttackReaction.JUMP]],

      ["jump-roll-light-kick-1",      [[[ 817, 1201,   61,   76], [ 32, 104], 26], PushBox.Ken.JUMP, [[ -13, -105,   28,   18], [ -26,  -89,   40,   42], [ -26,  -54,   40,   26]]]],
      ["jump-roll-light-kick-2",      [[[ 900, 1204,   55,   73], [ 25, 104], 26], PushBox.Ken.JUMP, [[ -13, -105,   28,   18], [ -26,  -89,   40,   42], [ -26,  -54,   40,   26]]]],
      ["jump-roll-light-kick-3",      [[[ 977, 1210,   77,   67], [ 36, 105], 26], PushBox.Ken.JUMP, [[ -13, -105,   28,   18], [ -26,  -89,   40,   42], [ -26,  -54,   40,   26]], [ -13,  -71,   52,   30], FighterAttackReaction.JUMP]],

      ["jump-roll-medium-kick-1",     [[[1292, 1205,   63,   72], [ 32, 104], 26], PushBox.Ken.JUMP, [[ -13, -105,   28,   18], [ -26,  -89,   40,   42], [ -26,  -54,   40,   26]]]],
      ["jump-roll-medium-kick-2",     [[[1377, 1219,  110,   58], [ 36, 104], 26], PushBox.Ken.JUMP, [[ -13, -105,   28,   18], [ -26,  -89,   40,   42], [ -30,  -71,   64,   28]], [ -25,  -73,   98,   24], FighterAttackReaction.JUMP]],

      ["jump-roll-heavy-kick-1",      [[[1377, 1219,  110,   58], [ 36, 104], 26], PushBox.Ken.JUMP, [[ -13, -105,   28,   18], [ -26,  -89,   40,   42], [ -26,  -54,   40,   26]], [ -26,  -73,  112,   36], FighterAttackReaction.JUMP]],

      ["block-stand-1",               [[[1851,  357,   63,   92], [ 37,  89], 27], [ -16,  -79,   32,   78], [[  -8,  -87,   24,   16], [ -26,  -73,   40,   42], [ -26,  -30,   40,   32]]]],
      ["block-stand-2",               [[[1936,  360,   63,   89], [ 37,  86], 27], [ -16,  -79,   32,   78], [[  -8,  -87,   24,   16], [ -26,  -73,   40,   42], [ -26,  -30,   40,   32]]]],

      ["block-crouch-1",              [[[2175,  388,   55,   61], [ 25,  57], 27], [ -16,  -49,   32,   50], [[   2,  -60,   24,   18], [ -16,  -45,   44,   24], [ -16,  -23,   44,   24]]]],
      ["block-crouch-2",              [[[2252,  385,   56,   64], [ 28,  60], 27], [ -16,  -49,   32,   50], [[   2,  -60,   24,   18], [ -16,  -45,   44,   24], [ -16,  -23,   44,   24]]]],

      ["hit-face-1",                  [[[ 756, 1972,   62,   91], [ 41,  88], 27], PushBox.Ken.IDLE, [[ -25,  -88,   20,   20], [ -33,  -73,   40,   46], [ -30,  -36,   40,   38]]]],
      ["hit-face-2",                  [[[  73, 1830,   68,   88], [ 47,  85], 27], PushBox.Ken.IDLE, [[ -42,  -87,   20,   20], [ -46,  -73,   40,   46], [ -33,  -36,   40,   38]]]],
      ["hit-face-3",                  [[[  79, 1663,   73,   88], [ 54,  85], 27], PushBox.Ken.IDLE, [[ -52,  -86,   20,   20], [ -53,  -70,   40,   46], [ -33,  -36,   40,   38]]]],
      ["hit-face-4",                  [[[ 174, 1658,   83,   93], [ 58,  90], 27], PushBox.Ken.IDLE, [[ -57,  -87,   20,   20], [ -53,  -70,   40,   46], [ -33,  -36,   40,   38]]]],
      ["hit-face-5",                  [[[ 279, 1661,   67,   90], [ 35,  88], 27], PushBox.Ken.IDLE, [[ -14,  -90,   20,   20], [ -36,  -75,   40,   46], [ -23,  -39,   40,   38]]]],

      ["hit-stomach-1",               [[[1130, 1978,   58,   85], [ 37,  83], 27], PushBox.Ken.IDLE, [[ -15,  -84,   28,   18], [ -31,  -68,   42,   42], [ -30,  -33,   42,   34]]]],
      ["hit-stomach-2",               [[[ 485, 1669,   66,   82], [ 39,  80], 27], PushBox.Ken.IDLE, [[ -17,  -81,   28,   18], [ -33,  -64,   38,   36], [ -34,  -33,   42,   34]]]],
      ["hit-stomach-3",               [[[ 573, 1673,   71,   78], [ 47,  75], 27], PushBox.Ken.IDLE, [[ -17,  -81,   28,   18], [ -41,  -58,   38,   30], [ -34,  -33,   42,   34]]]],
      ["hit-stomach-4",               [[[ 666, 1679,   75,   72], [ 50,  69], 27], PushBox.Ken.IDLE, [[ -28,  -66,   28,   18], [ -41,  -58,   38,   30], [ -40,  -33,   42,   34]]]],
      ["hit-stomach-5",               [[[ 279, 1661,   67,   90], [ 35,  88], 27], PushBox.Ken.IDLE, [[ -22,  -90,   28,   18], [ -30,  -71,   42,   40], [ -26,  -36,   46,   36]]]],

      ["hit-crouch-1",                [[[ 969, 1687,   65,   64], [ 31,  61], 27], PushBox.Ken.CROUCH, HurtBox.Ken.CROUCH]],
      ["hit-crouch-2",                [[[1056, 1686,   68,   65], [ 40,  61], 27], PushBox.Ken.CROUCH, [[ -42,  -62,   24,   18], [ -38,  -50,   40,   32], [ -16,  -23,   44,   24]]]],
      ["hit-crouch-3",                [[[1146, 1681,   68,   70], [ 43,  66], 27], PushBox.Ken.CROUCH, [[ -42,  -62,   24,   18], [ -38,  -50,   40,   32], [ -16,  -23,   44,   24]]]],

      ["stun-1",                      [[[2091, 1664,   77,   87], [ 28,  85], 27], PushBox.Ken.IDLE, [[   8,  -87,   28,   18], [ -16,  -75,   40,   46], [ -26,  -31,   40,   32]]]],
      ["stun-2",                      [[[2190, 1662,   65,   89], [ 28,  87], 27], PushBox.Ken.IDLE, [[  -9,  -89,   28,   18], [ -23,  -75,   40,   46], [ -26,  -31,   40,   32]]]],
      ["stun-3",                      [[[ 279, 1661,   67,   90], [ 35,  88], 27], PushBox.Ken.IDLE, [[ -22,  -91,   28,   18], [ -30,  -72,   42,   40], [ -26,  -31,   40,   32]]]],

      ["hurt-air-1",                  [[[1353, 1690,   94,   61], [ 41,  60], 26], PushBox.Ken.IDLE]],
      ["hurt-air-2",                  [[[ 554,  405,  122,   44], [ 71,  81], 26], PushBox.Ken.JUMP]],
      ["hurt-air-3",                  [[[ 479,  367,   53,   82], [ 42, 111], 26], PushBox.Ken.JUMP]],
      ["hurt-air-4",                  [[[ 353,  407,  104,   42], [ 61,  76], 26], PushBox.Ken.JUMP]],
      ["hurt-air-5",                  [[[ 270,  371,   61,   78], [ 22,  90], 26], PushBox.Ken.JUMP]],
      ["hurt-air-6",                  [[[ 193,  346,   55,  103], [ 25, 106], 26], PushBox.Ken.JUMP]],

      ["sweep-fall-1",                [[[ 381, 1850,   81,   68], [ 43,  92], 26], [ -16,  -79,   32,   78], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["sweep-fall-2",                [[[ 484, 1873,  102,   45], [ 54,  97], 26], [ -16,  -79,   32,   78], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["sweep-fall-3",                [[[ 608, 1838,   78,   80], [ 39,  78], 27], [ -16,  -79,   32,   78], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],

      ["sweep-grounded-1",            [[[ 819, 1865,  120,   53], [ 61,  53], 27], [ -16,  -79,   32,   78], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["sweep-grounded-2",            [[[ 961, 1887,  128,   31], [ 64,  28], 27], [ -16,  -79,   32,   78], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],

      ["knockdown-1",                 [[[ 666, 1679,   75,   72], [ 50,  69], 27], [ -16,  -79,   32,   78], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["knockdown-2",                 [[[ 174, 1658,   83,   93], [ 58,  90], 27], [ -16,  -79,   32,   78], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["knockdown-3",                 [[[1775, 1870,  121,   48], [ 57,  44], 26], [ -16,  -49,   32,   50], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["knockdown-4",                 [[[ 512, 1985,   71,   78], [ 47,  87], 26]]],

      ["getup-1",                     [[[1222, 1884,   94,   34], [ 57,  31], 27], [ -16,  -79,   32,   78], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["getup-2",                     [[[1338, 1847,   57,   71], [ 52,  69], 27], [ -16,  -79,   32,   78], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["getup-3",                     [[[1417, 1803,   47,  115], [ 53, 112], 27], [ -16,  -79,   32,   78], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["getup-4",                     [[[1486, 1849,   80,   69], [ 60,  76], 27], [ -16,  -79,   32,   78], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["getup-5",                     [[[1946,  217,   54,   77], [ 25, 103], 26], [ -16,  -79,   32,   78], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],

      ["ko-airborne-1",               [[[1353, 1690,   94,   61], [ 41,  60], 27]]],
      ["ko-airborne-2",               [[[1775, 1870,  121,   48], [ 57,  44], 27]]],

      ["ko-impact-1",                 [[[1898, 2019,  119,   44], [ 55,  40], 27]]],

      ["ko-bounce-1",                 [[[2039, 2022,  123,   41], [ 61,  41], 26]]],

      ["ko-grounded-1",               [[[ 961, 1887,  128,   31], [ 64,  28], 27]]],

      ["winner-pose-1",               [[[1833, 2139,   60,   89], [ 26,  87], 27]]],
      ["winner-pose-2",               [[[1915, 2131,   60,   97], [ 26,  95], 27]]],
      ["winner-pose-3",               [[[1997, 2115,   57,  113], [ 28, 111], 27]]],
      ["winner-pose-4",               [[[2199, 2129,   56,   99], [ 32,  96], 27]]],
      ["winner-pose-5",               [[[2277, 2134,   61,   94], [ 29,  90], 27]]],

      ["loser-pose-1",                [[[2065,   43,   54,   95], [ 25,  92], 27]]],

      ["electrocuted-1",              [[[  73, 1830,   68,   88], [ 47,  85], 0]]],
      ["electrocuted-2",              [[[ 163, 1817,   85,  101], [ 58,  97], 0]]],

      ["burned-1",                    [[[ 246, 2300,  119,   69], [ 57,  79], 0]]],
      ["burned-2",                    [[[ 387, 2298,  121,   71], [ 57,  80], 0]]],
      ["burned-3",                    [[[ 530, 2298,  119,   71], [ 57,  80], 0]]],
      ["burned-shadow",               [[[ 895, 2310,  118,   59], [ 57,  69], 0]]],
      ["burned-blue-1",               [[[1259, 2300,  119,   69], [ 57,  79], 0]]],
      ["burned-blue-2",               [[[1400, 2298,  121,   71], [ 57,  80], 0]]],
      ["burned-blue-3",               [[[1543, 2298,  119,   71], [ 57,  80], 0]]],

      ["thrown-fall",                 [[[1775, 1870,  121,   48], [ 57,  44], 27], PushBox.Ken.CROUCH]],
      ["thrown-1",                    [[[ 756, 1972,   62,   91], [ 41,  88], 2]]],
      ["thrown-2",                    [[[  73, 1830,   68,   88], [ 47,  85], 2]]],
      ["thrown-3",                    [[[  79, 1663,   73,   88], [ 54,  85], 2]]],
      ["thrown-4",                    [[[ 174, 1658,   83,   93], [ 58,  90], 2]]],
      ["thrown-5",                    [[[1130, 1978,   58,   85], [ 37,  83], 2]]],
      ["thrown-6",                    [[[ 485, 1669,   66,   82], [ 39,  80], 2]]],
      ["thrown-7",                    [[[ 573, 1673,   71,   78], [ 47,  75], 2]]],
      ["thrown-8",                    [[[ 666, 1679,   75,   72], [ 50,  69], 2]]],
      ["thrown-9",                    [[[1353, 1690,   94,   61], [ 41,  60], 2]]],
      ["thrown-10",                   [[[1775, 1870,  121,   48], [ 57,  44], 2]]],
      ["thrown-11",                   [[[1898, 2019,  119,   44], [ 55,  40], 2]]],
      ["thrown-12",                   [[[2039, 2022,  123,   41], [ 61,  41], 2]]],
      ["thrown-grounded-1",           [[[ 961, 1887,  128,   31], [ 64,  28], 2]]],
      ["thrown-13",                   [[[  85, 2137,   62,   91], [ 41,  87], 2]]],
      ["thrown-14",                   [[[ 169, 2140,   68,   88], [ 47,  87], 2]]],
      ["thrown-15",                   [[[ 259, 2140,   73,   88], [ 54,  87], 2]]],
      ["thrown-16",                   [[[ 354, 2135,   83,   93], [ 58,  87], 2]]],
      ["thrown-17",                   [[[ 459, 2143,   58,   85], [ 37,  86], 2]]],
      ["thrown-18",                   [[[ 539, 2146,   66,   82], [ 39,  86], 2]]],
      ["thrown-19",                   [[[ 512, 1985,   71,   78], [ 47,  87], 2]]],
      ["thrown-20",                   [[[ 843, 2156,   75,   72], [ 50,  87], 2]]],
      ["thrown-21",                   [[[ 940, 2167,   94,   61], [ 41,  65], 2]]],
      ["thrown-22",                   [[[1056, 2180,  121,   48], [ 57,  28], 2]]],
      ["thrown-23",                   [[[1199, 2184,  119,   44], [ 55,  40], 2]]],
      ["thrown-24",                   [[[1340, 2187,  123,   41], [ 61,  36], 2]]],
      ["thrown-25",                   [[[1485, 2197,  128,   31], [ 64,  39], 2]]],

      ["shoulder-throw-1",            [[[ 846,  698,   82,   90], [ 32,  87], 27]]],
      ["shoulder-throw-2",            [[[1963, 1185,   84,   92], [ 27,  89], 27]]],
      ["shoulder-throw-3",            [[[2069, 1192,   65,   85], [ 28,  82], 27]]],
      ["shoulder-throw-4",            [[[2156, 1201,   84,   76], [ 63,  74], 27]]],
      ["shoulder-throw-5",            [[[2262, 1217,   69,   60], [ 59,  58], 27]]],

      ["rolling-throw-1",             [[[ 846,  698,   82,   90], [ 32,  87], 27]]],
      ["rolling-throw-2",             [[[ 159, 1336,   71,   83], [ 43,  81], 27]]],
      ["rolling-throw-3",             [[[ 252, 1356,   76,   63], [ 91,  60], 27]]],
      ["rolling-throw-4",             [[[ 350, 1362,  116,   57], [110,  54], 27]]],
      ["rolling-throw-5",             [[[ 488, 1369,   95,   50], [ 82,  46], 27]]],
      ["rolling-throw-6",             [[[ 605, 1350,   74,   69], [ 49,  66], 27]]],

      ["hadoken-1",                   [[[1949, 1329,   74,   90], [ 28,  89], 42], PushBox.Ken.IDLE, HurtBox.Ken.IDLE]],
      ["hadoken-2",                   [[[2045, 1335,   85,   84], [ 25,  83], 42], PushBox.Ken.IDLE, HurtBox.Ken.IDLE]],
      ["hadoken-3",                   [[[2152, 1338,   90,   81], [ 25,  80], 43], PushBox.Ken.IDLE, HurtBox.Ken.PUNCH]],
      ["hadoken-4",                   [[[2264, 1342,  106,   77], [ 23,  76], 43], PushBox.Ken.IDLE, [[  37,  -78,   26,   18], [  20,  -64,   40,   38], [ -12,  -29,   78,   30]]]],

      ["shoryuken-1",                 [[[  65, 1517,   62,   79], [ 24,  76], 26], PushBox.Ken.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["shoryuken-2",                 [[[ 149, 1507,   68,   89], [ 22,  85], 26], PushBox.Ken.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]], [   2,  -67,   56,   44]]],
      ["shoryuken-3",                 [[[ 239, 1471,   59,  125], [ 31, 123], 26], PushBox.Ken.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]], [   1, -123,   48,   70]]],
      ["shoryuken-4",                 [[[ 320, 1477,   53,  119], [ 38, 122], 26], PushBox.Ken.IDLE, [[ -24, -106,   26,   22], [ -23,  -89,   34,   36], [ -19,  -59,   30,   20]]]],
      ["shoryuken-5",                 [[[ 395, 1479,   49,  117], [ 31, 118], 26], PushBox.Ken.IDLE, [[ -19, -103,   26,   20], [ -23,  -89,   34,   36], [ -19,  -59,   30,   20]]]],
      ["shoryuken-6",                 [[[ 466, 1498,   59,   98], [ 39,  94], 26], PushBox.Ken.IDLE, [[ -20,  -93,   24,   22], [ -26,  -73,   40,   42], [ -26,  -30,   40,   32]]]],

      ["tatsumaki-start-1",           [[[  95, 1173,   69,  104], [ 36, 106], 26], PushBox.Ken.JUMP, HurtBox.Ken.IDLE]],
      ["tatsumaki-start-2",           [[[ 741, 1513,   61,   83], [ 35, 105], 26], [ -16,  -90,   32,   42], [[ -22, -109,   38,   22], [ -22,  -89,   38,   36], [ -22,  -57,   38,   16]]]],
      ["tatsumaki-start-3",           [[[ 824, 1532,   49,   64], [ 31, 101], 26], [ -16,  -90,   32,   42], [[ -22, -109,   38,   22], [ -22,  -89,   38,   36], [ -22,  -57,   38,   16]]]],
      ["tatsumaki-start-4",           [[[ 895, 1522,   58,   74], [ 39, 103], 26], [ -16,  -90,   32,   42], [[ -22, -109,   38,   22], [ -22,  -89,   38,   36], [ -22,  -57,   38,   16]]]],

      ["tatsumaki-1",                 [[[1078, 1496,   95,  100], [ 27, 108], 26], [ -16,  -90,   32,   42], [[ -22, -109,   38,   22], [ -22,  -89,   38,   36], [ -22,  -57,   38,   16]], [   1,  -83,   68,   32]]],
      ["tatsumaki-2",                 [[[1195, 1499,   56,   97], [ 29, 109], 26], [ -16,  -90,   32,   42], [[ -22, -109,   38,   22], [ -22,  -89,   38,   36], [ -22,  -57,   38,   16]]]],
      ["tatsumaki-3",                 [[[1273, 1503,   95,   93], [ 70, 108], 26], [ -16,  -90,   32,   42], [[ -22, -109,   38,   22], [ -22,  -89,   38,   36], [ -22,  -57,   38,   16]], [ -69,  -83,   68,   32]]],
      ["tatsumaki-4",                 [[[1390, 1503,   58,   93], [ 31, 107], 26], [ -16,  -90,   32,   42], [[ -22, -109,   38,   22], [ -22,  -89,   38,   36], [ -22,  -57,   38,   16]]]],

      ["tatsumaki-end-1",             [[[1573, 1496,   54,  100], [ 29, 108], 26], [ -16,  -90,   32,   42], [[ -22, -109,   38,   22], [ -22,  -89,   38,   36], [ -22,  -57,   38,   16]]]],
      ["tatsumaki-end-2",             [[[1649, 1499,   53,   97], [ 30, 107], 26], [ -16,  -90,   32,   42], [[ -22, -109,   38,   22], [ -22,  -89,   38,   36], [ -22,  -57,   38,   16]]]],
      ["tatsumaki-end-3",             [[[1724, 1503,   54,   93], [ 35, 107], 26], [ -16,  -90,   32,   42], [[ -22, -109,   38,   22], [ -22,  -89,   38,   36], [ -22,  -57,   38,   16]]]],
      ["tatsumaki-end-4",             [[[1800, 1503,   51,   93], [ 29, 105], 26], [ -16,  -90,   32,   42], [[ -22, -109,   38,   22], [ -22,  -89,   38,   36], [ -22,  -57,   38,   16]]]],

      ["rolling-throw-long-1",        [[[ 846,  698,   82,   90], [ 32,  87], 27]]],
      ["rolling-throw-long-2",        [[[ 159, 1336,   71,   83], [ 43,  81], 27]]],
      ["rolling-throw-long-3",        [[[ 991, 1359,   89,   60], [ 35,  57], 26]]],
      ["rolling-throw-long-4",        [[[1102, 1351,   75,   68], [ 35,  74], 26]]],
      ["rolling-throw-long-5",        [[[1199, 1359,   89,   60], [ 50,  67], 26]]],
      ["rolling-throw-long-6",        [[[1310, 1351,   75,   68], [ 40,  58], 26]]],
      ["rolling-throw-long-7",        [[[ 252, 1356,   76,   63], [ 91,  60], 26]]],
      ["rolling-throw-long-8",        [[[ 350, 1362,  116,   57], [110,  54], 26]]],
      ["rolling-throw-long-9",        [[[ 350, 1362,  116,   57], [110,  54], 27]]],
      ["rolling-throw-long-10",       [[[ 488, 1369,   95,   50], [ 82,  46], 27]]],
      ["rolling-throw-long-11",       [[[ 605, 1350,   74,   69], [ 49,  66], 27]]],

      ["hadoken-projectile-1",        [[[2235, 1564,   43,   32], [ 20,  16]], [ -28,  -19,   56,   38], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]], [ -47,  -12,   62,   24]]],
      ["hadoken-projectile-2",        [[[2300, 1568,   56,   28], [ 32,  14]], [ -28,  -19,   56,   38], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]], [ -15,  -12,   30,   24]]],

      ["projectile-empty-1",          [[[   0,    0,    1,    1], [  0,   0]], [ -28,  -19,   56,   38], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]], [ -15,  -12,   30,   24]]],

      ["hadoken-projectile-3",        [[[2235, 1564,   43,   32], [ 20,  16]], [ -28,  -19,   56,   38], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]], [ -15,  -12,   30,   24]]],
    ]);

    this.animations = {
      [FighterState.IDLE]: [
        ["idle-2",  4], ["idle-1",  4], ["idle-2",  4],
        ["idle-3",  4], ["idle-4",  4], ["idle-3",  4],
      ],

      [FighterState.WALK_FORWARD]: [
        ["forwards-1",  3], ["forwards-2",  6], ["forwards-3",  4],
        ["forwards-4",  4], ["forwards-5",  4], ["forwards-6",  6],
      ],

      [FighterState.WALK_BACKWARD]: [
        ["backwards-1",  3], ["backwards-2",  6], ["backwards-3",  4],
        ["backwards-4",  4], ["backwards-5",  4], ["backwards-6",  6],
      ],

      [FighterState.JUMP_START]: [
        ["jump-land-1",  3],
        ["jump-land-1", FrameDelay.TRANSITION],
      ],

      [FighterState.JUMP_UP]: [
        ["jump-up-1",  8], ["jump-up-2",  8], ["jump-up-3",  8],
        ["jump-up-4",  8], ["jump-up-5",  8], ["jump-up-6",  8],
        ["jump-up-6", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_FORWARD]: [
        ["jump-roll-1", 13], ["jump-roll-2",  5], ["jump-roll-3",  3],
        ["jump-roll-4",  3], ["jump-roll-5",  3], ["jump-roll-6",  5],
        ["jump-forward-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_BACKWARD]: [
        ["jump-roll-6", 15], ["jump-roll-5",  3], ["jump-roll-4",  3],
        ["jump-roll-3",  3], ["jump-roll-2",  3],
        ["jump-roll-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_LAND]: [
        ["jump-land-1",  2], ["jump-land-1",  5],
        ["jump-land-1", FrameDelay.TRANSITION],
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
        ["idle-turn-4",  2], ["idle-turn-3",  2], ["idle-turn-2",  2],
        ["idle-turn-1", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_TURN]: [
        ["crouch-turn-4",  2], ["crouch-turn-3",  2], ["crouch-turn-2",  2],
        ["crouch-turn-1", FrameDelay.TRANSITION],
      ],

      [FighterState.LIGHT_PUNCH]: [
        ["idle-2",  1], ["light-punch-1",  2], ["light-punch-2",  4],
        ["light-punch-1",  4],
        ["idle-2", FrameDelay.TRANSITION],
      ],

      [FighterState.LIGHT_PUNCH_CLOSE]: [
        ["idle-2",  1], ["light-punch-close-1",  2], ["light-punch-close-2",  4],
        ["light-punch-close-1",  4],
        ["light-punch-close-1", FrameDelay.TRANSITION],
      ],

      [FighterState.MEDIUM_PUNCH]: [
        ["idle-2",  1], ["light-punch-close-1",  1], ["medium-punch-1",  2],
        ["medium-punch-2",  4], ["medium-punch-1",  3], ["medium-punch-3",  3],
        ["idle-2", FrameDelay.TRANSITION],
      ],

      [FighterState.MEDIUM_PUNCH_CLOSE]: [
        ["idle-2",  1], ["light-punch-close-1",  1], ["medium-punch-close-1",  2],
        ["medium-punch-close-2",  2], ["medium-punch-close-3",  6], ["medium-punch-close-4",  4],
        ["medium-punch-close-1",  3], ["light-punch-close-1",  3],
        ["light-punch-close-1", FrameDelay.TRANSITION],
      ],

      [FighterState.HEAVY_PUNCH]: [
        ["idle-2",  1], ["light-punch-close-1",  3], ["medium-punch-1",  2],
        ["heavy-punch-1",  6], ["medium-punch-1", 10], ["medium-punch-3", 12],
        ["idle-2", FrameDelay.TRANSITION],
      ],

      [FighterState.HEAVY_PUNCH_CLOSE]: [
        ["idle-2",  1], ["heavy-punch-close-1",  3], ["heavy-punch-close-2",  2],
        ["heavy-punch-close-3",  6], ["heavy-punch-close-4", 10], ["heavy-punch-close-5", 12],
        ["heavy-punch-close-5", FrameDelay.TRANSITION],
      ],

      [FighterState.LIGHT_KICK]: [
        ["idle-2",  1], ["light-punch-close-1",  3], ["light-kick-1",  3],
        ["light-kick-2",  8], ["light-kick-1",  4],
        ["light-punch-close-1", FrameDelay.TRANSITION],
      ],

      [FighterState.LIGHT_KICK_CLOSE]: [
        ["idle-2",  1], ["light-punch-close-1",  2], ["light-kick-close-1",  3],
        ["light-kick-close-2",  6], ["light-kick-close-1",  3],
        ["light-punch-close-1", FrameDelay.TRANSITION],
      ],

      [FighterState.MEDIUM_KICK]: [
        ["idle-2",  1], ["light-punch-close-1",  5], ["light-kick-1",  6],
        ["medium-kick-1", 12], ["light-kick-1",  6],
        ["medium-kick-2", FrameDelay.TRANSITION],
      ],

      [FighterState.MEDIUM_KICK_CLOSE]: [
        ["idle-2",  1], ["medium-kick-close-1",  2], ["medium-kick-close-2",  2],
        ["medium-kick-close-3",  6], ["medium-kick-close-2",  4], ["medium-kick-close-1",  4],
        ["medium-kick-close-4", FrameDelay.TRANSITION],
      ],

      [FighterState.HEAVY_KICK]: [
        ["idle-2",  1], ["heavy-kick-1",  2], ["heavy-kick-2",  4],
        ["heavy-kick-3",  8], ["heavy-kick-4", 10], ["heavy-kick-5",  6],
        ["heavy-kick-5", FrameDelay.TRANSITION],
      ],

      [FighterState.HEAVY_KICK_CLOSE]: [
        ["idle-2",  1], ["light-punch-close-1",  3], ["heavy-kick-close-1",  4],
        ["heavy-kick-close-2",  8], ["heavy-kick-close-3",  4], ["light-kick-close-1",  4],
        ["light-punch-close-1", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_LIGHT_PUNCH]: [
        ["crouch-3",  1], ["crouch-light-punch-1",  2], ["crouch-light-punch-2",  4],
        ["crouch-light-punch-1",  4],
        ["crouch-3", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_MEDIUM_PUNCH]: [
        ["crouch-3",  1], ["crouch-medium-punch-1",  1], ["crouch-medium-punch-2",  2],
        ["crouch-medium-punch-3",  4], ["crouch-medium-punch-2",  3], ["crouch-medium-punch-1",  3],
        ["crouch-3", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_HEAVY_PUNCH]: [
        ["crouch-3",  1], ["crouch-heavy-punch-1",  3], ["crouch-heavy-punch-2",  3],
        ["crouch-heavy-punch-3",  8], ["crouch-heavy-punch-4", 10], ["crouch-heavy-punch-1", 12],
        ["crouch-heavy-punch-5", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_LIGHT_KICK]: [
        ["crouch-3",  1], ["crouch-light-kick-1",  2], ["crouch-light-kick-2",  4],
        ["crouch-light-kick-1",  4],
        ["crouch-3", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_MEDIUM_KICK]: [
        ["crouch-3",  1], ["crouch-light-kick-1",  1], ["crouch-medium-kick-1",  2],
        ["crouch-medium-kick-2",  6], ["crouch-medium-kick-1",  4], ["crouch-light-kick-1",  4],
        ["crouch-3", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_HEAVY_KICK]: [
        ["crouch-3",  1], ["crouch-heavy-kick-1",  3], ["crouch-heavy-kick-2",  6],
        ["crouch-heavy-kick-3",  6], ["crouch-heavy-kick-4",  8], ["crouch-heavy-kick-5", 10],
        ["crouch-heavy-kick-5", FrameDelay.TRANSITION],
      ],

      [FighterState.JUMP_UP_LIGHT_PUNCH]: [
        ["jump-up-light-punch-1",  2],
        ["jump-up-light-punch-2", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_UP_MEDIUM_PUNCH]: [
        ["jump-up-light-punch-1",  2], ["jump-up-medium-punch-1",  2], ["jump-up-medium-punch-2", 20],
        ["jump-up-light-punch-1",  4], ["jump-up-medium-punch-3",  4], ["jump-up-medium-punch-4",  4],
        ["jump-up-medium-punch-5", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_UP_HEAVY_PUNCH]: [
        ["jump-up-light-punch-1",  2], ["jump-up-medium-punch-1",  2], ["jump-up-medium-punch-2", 20],
        ["jump-up-light-punch-1",  4], ["jump-up-medium-punch-3",  4], ["jump-up-medium-punch-4",  4],
        ["jump-up-medium-punch-5", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_DIAGONAL_LIGHT_PUNCH]: [
        ["jump-up-light-punch-1",  2],
        ["jump-up-light-punch-2", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_DIAGONAL_MEDIUM_PUNCH]: [
        ["jump-up-light-punch-1",  2], ["jump-up-medium-punch-1",  2], ["jump-roll-medium-punch-1",  8],
        ["jump-up-light-punch-1",  4], ["jump-up-medium-punch-3",  4], ["jump-up-medium-punch-4",  4],
        ["jump-up-medium-punch-5", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_DIAGONAL_HEAVY_PUNCH]: [
        ["jump-up-light-punch-1",  2], ["jump-up-medium-punch-1",  2], ["jump-roll-medium-punch-1",  8],
        ["jump-up-light-punch-1",  4], ["jump-up-medium-punch-3",  4], ["jump-up-medium-punch-4",  4],
        ["jump-up-medium-punch-5", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_UP_LIGHT_KICK]: [
        ["jump-up-light-kick-1",  3], ["jump-up-light-kick-2", 40],
        ["jump-up-medium-punch-3", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_UP_MEDIUM_KICK]: [
        ["jump-up-light-kick-1",  5], ["jump-up-medium-kick-1", 13], ["jump-up-medium-punch-3",  6],
        ["jump-up-medium-punch-4",  6],
        ["jump-up-medium-punch-5", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_UP_HEAVY_KICK]: [
        ["jump-up-heavy-kick-1",  2], ["jump-up-heavy-kick-2",  4], ["jump-up-heavy-kick-3",  6],
        ["jump-up-heavy-kick-4",  4], ["jump-up-heavy-kick-5",  3], ["jump-up-medium-punch-4",  3],
        ["jump-up-medium-punch-5", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_DIAGONAL_LIGHT_KICK]: [
        ["jump-roll-light-kick-1",  2], ["jump-roll-light-kick-2",  3],
        ["jump-roll-light-kick-3", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_DIAGONAL_MEDIUM_KICK]: [
        ["jump-roll-light-kick-1",  2], ["jump-roll-medium-kick-1",  3], ["jump-roll-medium-kick-2", 13],
        ["jump-roll-medium-kick-1",  3], ["jump-up-medium-punch-3",  3], ["jump-up-medium-punch-4",  3],
        ["jump-up-medium-punch-5", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_DIAGONAL_HEAVY_KICK]: [
        ["jump-roll-light-kick-1",  2], ["jump-roll-medium-kick-1",  3], ["jump-roll-heavy-kick-1",  7],
        ["jump-roll-medium-kick-1",  3], ["jump-up-medium-punch-3",  3], ["jump-up-medium-punch-4",  3],
        ["jump-up-medium-punch-5", FrameDelay.FREEZE],
      ],

      [FighterState.BLOCK_STAND]: [
        ["block-stand-1",  8], ["block-stand-2",  8],
        ["block-stand-2", FrameDelay.FREEZE],
      ],

      [FighterState.BLOCK_STAND_LIGHT]: [
        ["block-stand-2", FrameDelay.FREEZE],
      ],

      [FighterState.BLOCK_STAND_MEDIUM]: [
        ["block-stand-2", FrameDelay.FREEZE],
      ],

      [FighterState.BLOCK_STAND_HEAVY]: [
        ["block-stand-2", FrameDelay.FREEZE],
      ],

      [FighterState.BLOCK_CROUCH]: [
        ["block-crouch-1",  8], ["block-crouch-2",  8],
        ["block-crouch-2", FrameDelay.FREEZE],
      ],

      [FighterState.BLOCK_CROUCH_LIGHT]: [
        ["block-crouch-2", FrameDelay.FREEZE],
      ],

      [FighterState.BLOCK_CROUCH_MEDIUM]: [
        ["block-crouch-2", FrameDelay.FREEZE],
      ],

      [FighterState.BLOCK_CROUCH_HEAVY]: [
        ["block-crouch-2", FrameDelay.FREEZE],
      ],

      [FighterState.HURT_CROUCH_LIGHT]: [
        ["hit-crouch-1", FIGHTER_HURT_DELAY], ["hit-crouch-1",  8],
        ["hit-crouch-1", FrameDelay.FREEZE],
      ],

      [FighterState.HURT_CROUCH_MEDIUM]: [
        ["hit-crouch-1", FIGHTER_HURT_DELAY], ["hit-crouch-1",  8], ["hit-crouch-2",  9],
        ["hit-crouch-2", FrameDelay.FREEZE],
      ],

      [FighterState.HURT_CROUCH_HEAVY]: [
        ["hit-crouch-1", FIGHTER_HURT_DELAY], ["hit-crouch-1",  6], ["hit-crouch-2",  6],
        ["hit-crouch-3",  8],
        ["hit-crouch-3", FrameDelay.FREEZE],
      ],

      [FighterState.SWEEP_FALL]: [
        ["sweep-fall-1",  8], ["sweep-fall-2",  8], ["sweep-fall-3",  8],
        ["sweep-fall-3", FrameDelay.FREEZE],
      ],

      [FighterState.SWEEP_GROUNDED]: [
        ["sweep-grounded-1",  8], ["sweep-grounded-2",  8],
        ["sweep-grounded-2", FrameDelay.FREEZE],
      ],

      [FighterState.GETUP]: [
        ["getup-1",  6], ["getup-2",  5], ["getup-3",  6],
        ["getup-4",  7], ["getup-5",  5],
        ["getup-5", FrameDelay.TRANSITION],
      ],

      [FighterState.HURT_HEAD_LIGHT]: [
        ["hit-face-1", FIGHTER_HURT_DELAY], ["hit-face-1",  3], ["hit-face-2",  8],
        ["hit-face-2", FrameDelay.TRANSITION],
      ],

      [FighterState.HURT_HEAD_MEDIUM]: [
        ["hit-face-1", FIGHTER_HURT_DELAY], ["hit-face-1",  3], ["hit-face-2",  4],
        ["hit-face-3",  9],
        ["hit-face-3", FrameDelay.TRANSITION],
      ],

      [FighterState.HURT_HEAD_HEAVY]: [
        ["hit-face-3", FIGHTER_HURT_DELAY], ["hit-face-3",  7], ["hit-face-4",  4],
        ["hit-face-5",      9],
        ["hit-face-5",     FrameDelay.TRANSITION],
      ],

      [FighterState.HURT_BODY_LIGHT]: [
        ["hit-stomach-1", FIGHTER_HURT_DELAY], ["hit-stomach-1", 11],
        ["hit-stomach-1", FrameDelay.TRANSITION],
      ],

      [FighterState.HURT_BODY_MEDIUM]: [
        ["hit-stomach-1", FIGHTER_HURT_DELAY], ["hit-stomach-1",  7], ["hit-stomach-2",  8],
        ["hit-stomach-2", FrameDelay.TRANSITION],
      ],

      [FighterState.HURT_BODY_HEAVY]: [
        ["hit-stomach-2", FIGHTER_HURT_DELAY], ["hit-stomach-2",  3], ["hit-stomach-3",  4],
        ["hit-stomach-4",  4], ["hit-stomach-5",         9],
        ["hit-stomach-5",        FrameDelay.TRANSITION],
      ],

      [FighterState.HURT_AIR]: [
        ["hurt-air-1", 18 + FIGHTER_HURT_DELAY], ["hurt-air-2",  2], ["hurt-air-3",  2],
        ["hurt-air-4",  2], ["hurt-air-5",  2],
        ["hurt-air-6", FrameDelay.FREEZE],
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
        ["crouch-1",  8], ["winner-pose-1",  8], ["winner-pose-2",  8],
        ["winner-pose-3", FrameDelay.FREEZE],
      ],

      [FighterState.WINNER_POSE_2]: [
        ["winner-pose-4",  8],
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
        ["stun-1", 22], ["stun-2", 18], ["stun-3", 26],
        ["stun-2", 20],
      ],

      [FighterState.ELECTROCUTED]: [
        ["electrocuted-1",  5], ["electrocuted-2",  5],
      ],

      ...BurnAnimations,

      [FighterState.THROWN_FALL]: [
        ["thrown-fall", FrameDelay.FREEZE], ["knockdown-4", FrameDelay.FREEZE],
        ["ko-impact-1",  4], ["ko-impact-1", FrameDelay.TRANSITION],
        ["ko-bounce-1", FrameDelay.FREEZE], ["ko-grounded-1", FrameDelay.FREEZE],
      ],

      [FighterState.THROWN]: [
        ["thrown-1",  8], ["thrown-2",  8], ["thrown-3",  8],
        ["thrown-4",  8], ["thrown-5",  8], ["thrown-6",  8],
        ["thrown-7",  8], ["thrown-8",  8], ["thrown-9",  8],
        ["thrown-10",  8], ["thrown-11",  8], ["thrown-12",  8],
        ["thrown-grounded-1",  8], ["thrown-13",  8], ["thrown-14",  8],
        ["thrown-15",  8], ["thrown-16",  8], ["thrown-17",  8],
        ["thrown-18",  8], ["thrown-19",  8], ["thrown-20",  8],
        ["thrown-21",  8], ["thrown-22",  8], ["thrown-23",  8],
        ["thrown-24",  8], ["thrown-25",  8],
        ["thrown-25", FrameDelay.TRANSITION],
      ],

      [FighterState.KNOCKDOWN]: [
        ["knockdown-1",  4], ["knockdown-2",  4], ["knockdown-3",  8],
        ["knockdown-3", FrameDelay.FREEZE],
      ],

      [FighterState.KNOCKDOWN_1]: [
        ["ko-airborne-2",  8],
        ["ko-airborne-2", FrameDelay.TRANSITION],
      ],

      [FighterState.KNOCKDOWN_2]: [
        ["knockdown-1",  4], ["knockdown-2",  4], ["knockdown-3",  8],
        ["knockdown-3", FrameDelay.TRANSITION],
      ],

      [FighterState.KNOCKDOWN_3]: [
        ["knockdown-2",  4], ["knockdown-3",  8],
        ["knockdown-3", FrameDelay.TRANSITION],
      ],

      [FighterState.KNOCKDOWN_4]: [
        ["knockdown-4",  8],
        ["knockdown-4", FrameDelay.TRANSITION],
      ],

      [FighterState.SHOULDER_THROW]: [
        ["shoulder-throw-1", 15, "grunt"], ["shoulder-throw-2", 10], ["shoulder-throw-3",  6],
        ["shoulder-throw-4",  6], ["shoulder-throw-5",  6], ["shoulder-throw-5", 30],
        ["shoulder-throw-5",  1],
        ["shoulder-throw-5", FrameDelay.TRANSITION],
      ],

      [FighterState.ROLLING_THROW]: [
        ["rolling-throw-1", 15], ["rolling-throw-2", 10], ["rolling-throw-3",  6],
        ["rolling-throw-4",  4], ["rolling-throw-4",  2], ["rolling-throw-4", 30],
        ["rolling-throw-5",  6], ["rolling-throw-6",  6], ["rolling-throw-6",  6],
        ["rolling-throw-6", FrameDelay.TRANSITION],
      ],

      [FighterState.HADOKEN_LIGHT]: [
        ["hadoken-1",  2], ["hadoken-2",  8], ["hadoken-3",  2],
        ["hadoken-4", 41],
        ["hadoken-4", FrameDelay.TRANSITION],
      ],

      [FighterState.HADOKEN_MEDIUM]: [
        ["hadoken-1",  2], ["hadoken-2",  8], ["hadoken-3",  2],
        ["hadoken-4", 41],
        ["hadoken-4", FrameDelay.TRANSITION],
      ],

      [FighterState.HADOKEN_HEAVY]: [
        ["hadoken-1",  2], ["hadoken-2",  8], ["hadoken-3",  2],
        ["hadoken-4", 41],
        ["hadoken-4", FrameDelay.TRANSITION],
      ],

      [FighterState.SHORYUKEN_LIGHT]: [
        ["shoryuken-1",  4, 'shoto-shouryuken'], ["shoryuken-2",  4], ["shoryuken-3", 14],
        ["shoryuken-4",  6], ["shoryuken-5", 11], ["shoryuken-6",  4, 'land'],
        ["shoryuken-6",  2],
        ["shoryuken-6", FrameDelay.TRANSITION],
      ],

      [FighterState.SHORYUKEN_MEDIUM]: [
        ["shoryuken-1",  4, 'shoto-shouryuken'], ["shoryuken-2",  4], ["shoryuken-3", 22],
        ["shoryuken-4",  6], ["shoryuken-5", 14], ["shoryuken-6",  4, 'land'],
        ["shoryuken-6",  2],
        ["shoryuken-6", FrameDelay.TRANSITION],
      ],

      [FighterState.SHORYUKEN_HEAVY]: [
        ["shoryuken-1",  4, 'shoto-shouryuken'], ["shoryuken-2",  4], ["shoryuken-3", 26],
        ["shoryuken-4",  6], ["shoryuken-5", 21], ["shoryuken-6",  4, 'land'],
        ["shoryuken-6",  2],
        ["shoryuken-6", FrameDelay.TRANSITION],
      ],

      [FighterState.TATSUMAKI_START]: [
        ["tatsumaki-start-1",  4, 'shoto-tatsumakisenpukyaku'], ["tatsumaki-start-2",  4],
        ["tatsumaki-start-3",  3],
        ["tatsumaki-start-3", FrameDelay.TRANSITION],
      ],

      [FighterState.TATSUMAKI_LIGHT]: [
        ["tatsumaki-1",  3], ["tatsumaki-2",  3], ["tatsumaki-3",  3],
        ["tatsumaki-4",  2], ["tatsumaki-4",  1, 'spin-whoosh'],
      ],

      [FighterState.TATSUMAKI_MEDIUM]: [
        ["tatsumaki-1",  3], ["tatsumaki-2",  3], ["tatsumaki-3",  3],
        ["tatsumaki-4",  2], ["tatsumaki-4",  1, 'spin-whoosh'],
      ],

      [FighterState.TATSUMAKI_HEAVY]: [
        ["tatsumaki-1",  3], ["tatsumaki-2",  3], ["tatsumaki-3",  3],
        ["tatsumaki-4",  2], ["tatsumaki-4",  1, 'spin-whoosh'],
      ],

      [FighterState.TATSUMAKI_END]: [
        ["tatsumaki-end-1",  3], ["tatsumaki-end-2",  4], ["tatsumaki-end-3",  4],
        ["tatsumaki-end-4",  1],
        ["tatsumaki-end-4", FrameDelay.TRANSITION],
      ],

      [FighterState.ROLLING_THROW_LONG]: [
        ["rolling-throw-long-1", 15, "grunt"], ["rolling-throw-long-2", 10], ["rolling-throw-long-3",  8],
        ["rolling-throw-long-4",  7], ["rolling-throw-long-5",  6], ["rolling-throw-long-6",  5],
        ["rolling-throw-long-7",  4], ["rolling-throw-long-8",  4], ["rolling-throw-long-8",  2],
        ["rolling-throw-long-9", 31], ["rolling-throw-long-10",  2], ["rolling-throw-long-10",  6],
        ["rolling-throw-long-11",  8], ["rolling-throw-long-11",  1],
        ["rolling-throw-long-11", FrameDelay.TRANSITION],
      ],

      [FighterState.TURN_END]: [
        ["idle-turn-2", 20], ["idle-turn-1",  8], ["idle-turn-1",  8],
        ["idle-turn-1", FrameDelay.TRANSITION],
      ],

      [FighterState.HADOKEN_PROJECTILE]: [
        ["hadoken-projectile-1",  2, 'shoto-hadouken'], ["projectile-empty-1",  2], ["hadoken-projectile-2",  2],
        ["projectile-empty-1",  2], ["hadoken-projectile-3",  2],
      ],
    };

    this.holdAttackFrame = true;

    this.states[FighterState.LIGHT_PUNCH].closeAttack  = { range: 25, animation: FighterState.LIGHT_PUNCH_CLOSE };
    this.states[FighterState.MEDIUM_PUNCH].closeAttack = { range: 31, animation: FighterState.MEDIUM_PUNCH_CLOSE };
    this.states[FighterState.HEAVY_PUNCH].closeAttack  = { range: 41, animation: FighterState.HEAVY_PUNCH_CLOSE };
    this.states[FighterState.LIGHT_KICK].closeAttack   = { range:  0, animation: FighterState.LIGHT_KICK_CLOSE };
    this.states[FighterState.MEDIUM_KICK].closeAttack  = { range:  0, animation: FighterState.MEDIUM_KICK_CLOSE };
    this.states[FighterState.HEAVY_KICK].closeAttack   = { range: 40, animation: FighterState.HEAVY_KICK_CLOSE };

    this.secondHitFrames = {
      [FighterState.HEAVY_KICK_CLOSE]: 4,
    };

    this.lightAttackRepeatFrames = {
      [FighterState.LIGHT_PUNCH]:        2,
      [FighterState.LIGHT_PUNCH_CLOSE]:  2,
      [FighterState.LIGHT_KICK]:         3,
      [FighterState.LIGHT_KICK_CLOSE]:   3,
      [FighterState.CROUCH_LIGHT_PUNCH]: 2,
      [FighterState.CROUCH_LIGHT_KICK]:  2,
    };

    this.animationHitSounds = {
      [FighterState.JUMP_UP_HEAVY_PUNCH]:        this.hitStrengthSounds[FighterAttackStrength.MEDIUM][FighterAttackType.PUNCH],
      [FighterState.JUMP_DIAGONAL_MEDIUM_PUNCH]: this.hitStrengthSounds[FighterAttackStrength.HEAVY][FighterAttackType.PUNCH],
    };

    this.addSpecialMove(SpecialMove.SHORYUKEN, {
      motion: SpecialMoveMotion.DRAGON_PUNCH, attackType: FighterAttackType.PUNCH, buttonDelay: 12,
      update: this.handleRisingAttackState,
      damage: [37, 37, 36], score: 1000,
      rising: { start: [9, 9, 9], x: [4, 6, 8], y: [5, 7, 9], friction: 0.5, pause: [19, 23, 27] },
    });

    this.addSpecialMove(SpecialMove.HADOKEN, {
      motion: SpecialMoveMotion.QUARTER_CIRCLE_FORWARD, attackType: FighterAttackType.PUNCH, buttonDelay: 12,
      update: this.handleProjectileState,
      damage: [21, 21, 19], score: 500,
      projectile: { animation: FighterState.HADOKEN_PROJECTILE, frame: 13, x: 80, y: -56, loop: 1 },
    });

    this.addSpecialMove(SpecialMove.TATSUMAKI, {
      motion: SpecialMoveMotion.QUARTER_CIRCLE_BACK, attackType: FighterAttackType.KICK, buttonDelay: 12,
      update: this.handleSpinningKickState,
      damage: [26, 26, 21], followUp: [22, 22, 21], score: 500,
      start: FighterState.TATSUMAKI_START, end: FighterState.TATSUMAKI_END,
      spin: { start: 0, rise: 11, y: 4, x: [2.5, 3, 3.5], landing: [46, 58, 70], stop: [58, 70, 82] },
    });

    this.throwMoves = {
      [FighterState.SHOULDER_THROW]: {
        box: ThrowBox.GROUND, reverse: true, release: 44, damage: 38, score: 1000,
        velocity: { x: 3.5, y: -3.5 }, gravity: 72 / 256 * FPS * FPS,
        poses: {
          Blanka:  [[0, -60, 2, 1], [4, -69, -17, 1], [23, -56, -117, -1], [15, -18, -72, -1], [17, 90, -43, -1], [10, 127, -16, 1]],
          Chunli:  [[0, -38, 0, 1], [4, -34, -24, 1], [23, -62, -9, -1], [16, 1, -62, -1], [17, 64, -20, -1], [9, 127, -48, 1]],
          Dhalsim: [[0, -45, 0, 1], [4, -46, -17, 1], [19, -85, -41, -1], [14, 10, -58, -1], [16, 63, -52, -1], [8, 127, -40, 1]],
          EHonda:  [[0, -30, 0, 1], [3, -62, -18, 1], [20, -62, -55, -1], [13, -9, -67, -1], [8, 127, -47, 1], [7, 125, -28, 1]],
          Guile:   [[0, -42, 0, 1], [4, -57, -11, 1], [23, -70, 5, -1], [14, -17, -57, -1], [16, 83, -49, -1], [9, 104, -54, 1]],
          Ryu:     [[1, -25, 0, 1], [5, -45, -29, 1], [22, -44, -71, -1], [21, 21, -51, -1], [20, 56, -33, -1], [9, 127, -44, 1]],
          Zangief: [[1, -31, 0, 1], [5, -62, -12, 1], [28, -51, 1, -1], [18, 16, -42, -1], [20, 112, -51, -1], [11, 127, -32, 1]],
        },
      },

      [FighterState.ROLLING_THROW_LONG]: {
        shakeDelay: 1,
        box: ThrowBox.GROUND, reverse: true, release: 62, damage: 38, score: 1000,
        velocity: { x: 3.5, y: -3.5 }, gravity: 72 / 256 * FPS * FPS,
        poses: {
          Blanka:  [[0, -60, 2, 1], [1, -18, 4, 1], [23, -14, -75, -1], [13, 6, 5, -1], [10, 4, 33, 1], [4, -16, 7, 1], [23, 35, -93, -1], [15, 78, -24, -1], [10, 127, -16, 1], [10, 127, -16, 1]],
          Chunli:  [[0, -38, 0, 1], [4, -14, -5, 1], [21, -2, -4, -1], [20, -6, 15, -1], [8, 1, 22, 1], [6, 6, 5, 1], [21, 33, -21, -1], [16, 72, -22, -1], [17, 99, -22, -1], [9, 127, -64, 1]],
          Dhalsim: [[0, -45, 0, 1], [4, -23, -1, 1], [21, -59, 32, -1], [15, 14, 0, -1], [10, 50, -11, 1], [6, -14, 22, 1], [19, -4, -24, -1], [14, 80, -31, -1], [15, 123, -31, -1], [8, 127, -40, 1]],
          EHonda:  [[0, -30, 0, 1], [3, -29, -19, 1], [18, -20, -59, -1], [8, 60, -3, 1], [9, 14, 4, 1], [19, -59, -25, -1], [20, 27, -48, -1], [13, 79, -27, -1], [8, 127, -53, 1], [7, 127, -48, 1]],
          Guile:   [[0, -42, 0, 1], [4, -33, 2, 1], [21, 4, -2, -1], [20, -16, 12, -1], [8, -11, 24, 1], [6, -13, 13, 1], [23, 8, 22, -1], [13, 65, -33, -1], [17, 113, -31, -1], [9, 127, -44, 1]],
          Ryu:     [[1, -25, 0, 1], [5, -15, -13, 1], [21, -2, -27, -1], [20, -6, 15, -1], [8, 1, 22, 1], [6, 6, 5, 1], [24, 36, -46, -1], [15, 76, -25, -1], [19, 114, -28, -1], [9, 127, -32, 1]],
          Zangief: [[1, -31, 0, 1], [5, -43, 1, 1], [25, -18, -1, -1], [20, 22, -1, -1], [10, 13, 37, 1], [5, -22, 34, 1], [28, 31, 21, -1], [18, 84, -9, -1], [21, 127, -50, -1], [11, 127, -48, 1]],
        },
      },
    };

    this.states[FighterState.MEDIUM_PUNCH].throw = FighterState.SHOULDER_THROW;
    this.states[FighterState.HEAVY_PUNCH].throw  = FighterState.SHOULDER_THROW;
    this.states[FighterState.MEDIUM_KICK].throw  = FighterState.ROLLING_THROW_LONG;
    this.states[FighterState.HEAVY_KICK].throw   = FighterState.ROLLING_THROW_LONG;

    this.initialVelocity = {
      x: {
        [FighterState.WALK_FORWARD]:   180,
        [FighterState.WALK_BACKWARD]: -120,
        [FighterState.JUMP_FORWARD]:    896 / 256 * FPS,
        [FighterState.JUMP_BACKWARD]: -1024 / 256 * FPS,
      },
      jump: {
        [FighterState.JUMP_UP]:       -1824 / 256 * FPS,
        [FighterState.JUMP_FORWARD]:  -1792 / 256 * FPS,
        [FighterState.JUMP_BACKWARD]: -1856 / 256 * FPS,
      },
    };

    this.gravity          =  72 / 256 * FPS * FPS;
    this.jumpAcceleration =   5 / 256 * FPS * FPS;
  }

  updateThrowPosition(frame) {
    if (this.throwAnimation !== FighterState.ROLLING_THROW_LONG || frame < 26) return;

    const roll = Math.min(33, frame - 26);
    const distance = Math.min(37, frame - 26) * 4.5 * this.throwDirection;
    this.position.x = this.throwOrigin.x + Math.floor(distance);
    this.position.y = this.throwOrigin.y - Math.floor(roll * (33 - roll) / 16);
  }
}
