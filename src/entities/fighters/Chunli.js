import { FIGHTER_HURT_DELAY, FighterAttackReaction, FighterAttackStrength, FighterState, FighterAttackType, FrameDelay, BurnAnimations, HurtBox, PushBox, ThrowBox, SpecialMove, SpecialMoveMotion } from '../../constants/fighter.js';
import { Fighter } from './Fighter.js';
import * as control from '../../engine/InputHandler.js';
import { FPS, SCREEN_WIDTH } from '../../constants/game.js';
import { STAGE_FLOOR } from '../../constants/stage.js';

export class Chunli extends Fighter {
  constructor(playerId, onAttackHit) {
    super(playerId, onAttackHit);
    this.image = document.querySelector('img[alt=\'chun-li\']');
    this.knockoutSound = document.querySelector('audio#chun-li-ko');

    this.frames = new Map([
      ["idle-1",                      [[[  45,   56,   72,   85], [ 34,  83], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["idle-2",                      [[[ 139,   55,   72,   86], [ 34,  84], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["idle-3",                      [[[ 233,   54,   72,   87], [ 34,  85], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["idle-4",                      [[[ 139,   55,   72,   86], [ 34,  84], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],

      ["forwards-1",                  [[[ 414,   59,   78,   82], [ 36,  80], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.FORWARD]],
      ["forwards-2",                  [[[ 514,   56,   71,   85], [ 29,  83], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.FORWARD]],
      ["forwards-3",                  [[[ 607,   55,   63,   86], [ 21,  84], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.FORWARD]],
      ["forwards-4",                  [[[ 692,   53,   62,   88], [ 17,  86], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.FORWARD]],
      ["forwards-5",                  [[[ 776,   55,   67,   86], [ 20,  84], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.FORWARD]],
      ["forwards-6",                  [[[ 865,   56,   76,   85], [ 29,  83], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.FORWARD]],
      ["forwards-7",                  [[[ 963,   57,   81,   84], [ 34,  82], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.FORWARD]],
      ["forwards-8",                  [[[ 865,   56,   76,   85], [ 29,  83], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.FORWARD]],
      ["forwards-9",                  [[[ 776,   55,   67,   86], [ 20,  84], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.FORWARD]],
      ["forwards-10",                 [[[ 692,   53,   62,   88], [ 17,  86], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.FORWARD]],
      ["forwards-11",                 [[[ 607,   55,   63,   86], [ 21,  84], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.FORWARD]],
      ["forwards-12",                 [[[ 514,   56,   71,   85], [ 29,  83], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.FORWARD]],

      ["backwards-1",                 [[[1153,   55,   73,   86], [ 36,  84], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["backwards-2",                 [[[1248,   52,   63,   89], [ 29,  87], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["backwards-3",                 [[[1333,   51,   60,   90], [ 26,  88], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["backwards-4",                 [[[1415,   50,   63,   91], [ 27,  89], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["backwards-5",                 [[[1500,   51,   64,   90], [ 28,  88], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["backwards-6",                 [[[1586,   52,   65,   89], [ 29,  87], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["backwards-7",                 [[[1673,   53,   72,   88], [ 34,  86], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["backwards-8",                 [[[1586,   52,   65,   89], [ 29,  87], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["backwards-9",                 [[[1500,   51,   64,   90], [ 28,  88], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["backwards-10",                [[[1415,   50,   63,   91], [ 27,  89], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["backwards-11",                [[[1333,   51,   60,   90], [ 26,  88], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["backwards-12",                [[[1248,   52,   63,   89], [ 29,  87], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],

      ["jump-up-1",                   [[[1019,  193,   47,  110], [ 21, 108], 27], PushBox.Chunli.JUMP, HurtBox.Chunli.JUMP]],
      ["jump-up-2",                   [[[1088,  219,   50,   84], [ 25, 102], 27], PushBox.Chunli.JUMP, HurtBox.Chunli.JUMP]],
      ["jump-up-3",                   [[[1160,  228,   52,   75], [ 26, 100], 27], PushBox.Chunli.JUMP, HurtBox.Chunli.JUMP]],
      ["jump-up-4",                   [[[1234,  238,   57,   65], [ 28,  94], 27], PushBox.Chunli.JUMP, HurtBox.Chunli.JUMP]],
      ["jump-up-5",                   [[[1160,  228,   52,   75], [ 26, 100], 27], PushBox.Chunli.JUMP, HurtBox.Chunli.JUMP]],
      ["jump-up-6",                   [[[1088,  219,   50,   84], [ 25, 102], 27], PushBox.Chunli.JUMP, HurtBox.Chunli.JUMP]],
      ["jump-up-7",                   [[[1019,  193,   47,  110], [ 21, 108], 27], PushBox.Chunli.JUMP, HurtBox.Chunli.JUMP]],

      ["jump-roll-1",                 [[[1019,  193,   47,  110], [ 21, 108], 27], PushBox.Chunli.JUMP, HurtBox.Chunli.JUMP]],
      ["jump-roll-2",                 [[[1610,  222,   88,   81], [ 50,  95], 27], PushBox.Chunli.JUMP, [[   9,  -86,   30,   20], [ -15,  -91,   30,   30], [ -35,  -86,   28,   32]]]],
      ["jump-roll-3",                 [[[1720,  255,  121,   48], [ 86,  91], 27], PushBox.Chunli.JUMP, [[   9,  -86,   30,   20], [ -15,  -91,   30,   30], [ -35,  -86,   28,   32]]]],
      ["jump-roll-4",                 [[[1863,  215,  109,   88], [ 84, 124], 27], PushBox.Chunli.JUMP, [[  -6,  -56,   30,   20], [ -16,  -74,   36,   24], [ -23,  -89,   30,   26]]]],
      ["jump-roll-5",                 [[[1994,  199,   52,  104], [ 28, 135], 27], PushBox.Chunli.JUMP, [[  -6,  -56,   30,   20], [ -16,  -74,   36,   24], [ -23,  -89,   30,   26]]]],
      ["jump-roll-6",                 [[[2068,  222,  110,   81], [ 44, 119], 27], PushBox.Chunli.JUMP, [[ -47,  -57,   30,   20], [ -32,  -72,   30,   22], [ -20,  -95,   30,   24]]]],
      ["jump-roll-7",                 [[[2200,  237,  119,   66], [ 47, 104], 27], PushBox.Chunli.JUMP, [[ -47,  -57,   30,   20], [ -32,  -72,   30,   22], [ -20,  -95,   30,   24]]]],
      ["jump-roll-8",                 [[[2341,  227,   95,   76], [ 53,  90], 27], PushBox.Chunli.JUMP, [[ -56,  -80,   30,   20], [ -35,  -84,   30,   26], [  -9,  -80,   28,   26]]]],
      ["jump-roll-9",                 [[[1019,  193,   47,  110], [ 21, 108], 27], PushBox.Chunli.JUMP, HurtBox.Chunli.JUMP]],

      ["jump-land-1",                 [[[2221,   60,   74,   81], [ 36,  79], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],

      ["crouch-1",                    [[[2221,   60,   74,   81], [ 36,  79], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["crouch-2",                    [[[2317,   69,   73,   72], [ 36,  70], 29], PushBox.Chunli.CROUCH, HurtBox.Chunli.BEND]],
      ["crouch-3",                    [[[2412,   75,   72,   66], [ 34,  64], 29], PushBox.Chunli.CROUCH, HurtBox.Chunli.BEND]],

      ["idle-turn-1",                 [[[2039,   50,   73,   91], [ 37,  89], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["idle-turn-2",                 [[[1949,   44,   68,   97], [ 33,  94], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["idle-turn-3",                 [[[1854,   50,   73,   91], [ 38,  89], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],

      ["crouch-turn-1",               [[[ 697,  237,   72,   66], [ 35,  63], 29], PushBox.Chunli.CROUCH, HurtBox.Chunli.BEND]],
      ["crouch-turn-2",               [[[ 601,  238,   74,   65], [ 38,  63], 29], PushBox.Chunli.CROUCH, HurtBox.Chunli.BEND]],
      ["crouch-turn-3",               [[[ 507,  237,   72,   66], [ 39,  63], 29], PushBox.Chunli.CROUCH, HurtBox.Chunli.BEND]],

      ["light-punch-1",               [[[  44,  526,   78,   87], [ 36,  85], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["light-punch-2",               [[[ 144,  524,  101,   89], [ 35,  87], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE, [   4,  -79,   62,   12]]],
      ["light-punch-3",               [[[ 267,  517,   87,   96], [ 38,  94], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["light-punch-4",               [[[ 144,  524,  101,   89], [ 35,  87], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],

      ["light-punch-close-1",         [[[ 462,  523,   74,   90], [ 35,  88], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["light-punch-close-2",         [[[ 558,  521,   75,   92], [ 35,  90], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["light-punch-close-3",         [[[ 655,  522,   81,   91], [ 35,  89], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE, [   6,  -79,   48,   22]]],

      ["medium-punch-1",              [[[ 844,  529,  101,   84], [ 33,  82], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["medium-punch-2",              [[[ 967,  532,  119,   81], [ 35,  79], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["medium-punch-3",              [[[1108,  532,  143,   81], [ 35,  78], 29], PushBox.Chunli.IDLE, [[  24,  -80,   30,   20], [  12,  -63,   38,   32], [  -6,  -35,   74,   36]], [  27,  -76,   80,   12]]],

      ["medium-punch-close-1",        [[[1359,  526,   78,   87], [ 36,  85], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["medium-punch-close-2",        [[[1459,  523,   83,   90], [ 35,  88], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["medium-punch-close-3",        [[[1564,  524,  105,   89], [ 37,  87], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE, [   2,  -79,   62,   22]]],

      ["heavy-punch-1",               [[[1777,  529,  101,   84], [ 33,  82], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["heavy-punch-2",               [[[1900,  534,  119,   79], [ 33,  77], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["heavy-punch-3",               [[[2041,  537,  130,   76], [ 34,  73], 29], PushBox.Chunli.IDLE, [[  18,  -78,   34,   44], [  12,  -63,   38,   32], [  -6,  -35,   74,   36]], [  26,  -77,   84,   12]]],
      ["heavy-punch-4",               [[[1900,  534,  119,   79], [ 33,  77], 29], PushBox.Chunli.IDLE, [[  23,  -81,   54,   30], [ -31,  -73,   34,   40], [ -33,  -31,   44,   32]]]],
      ["heavy-punch-5",               [[[1777,  529,  101,   84], [ 33,  82], 29], PushBox.Chunli.IDLE, [[  18,  -78,   34,   44], [ -31,  -73,   34,   40], [ -33,  -31,   44,   32]]]],

      ["heavy-punch-close-1",         [[[2279,  527,   85,   86], [ 34,  84], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["heavy-punch-close-2",         [[[2386,  530,  101,   83], [ 34,  81], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE, [   2,  -64,   74,   32]]],

      ["light-kick-1",                [[[  64,  679,   66,   89], [ 23,  89], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["light-kick-2",                [[[ 152,  675,   71,   93], [ 15,  91], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["light-kick-3",                [[[ 245,  671,  106,   97], [ -1,  95], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE, [  30,  -78,   66,   10]]],

      ["light-kick-close-1",          [[[ 479,  670,   96,   98], [ 31,  95], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["light-kick-close-2",          [[[ 597,  672,   86,   96], [ 23,  94], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["light-kick-close-3",          [[[ 705,  672,   62,   96], [ -9,  94], 29], PushBox.Chunli.IDLE, [[  24,  -80,   30,   20], [  12,  -63,   38,   32], [  -6,  -35,   74,   36]], [  24,  -57,   50,   28]]],

      ["medium-kick-1",               [[[1076,  673,  109,   95], [ 24,  93], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE, [  21,  -84,   80,   18]]],

      ["medium-kick-close-1",         [[[ 597,  672,   86,   96], [ 22,  94], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["medium-kick-close-2",         [[[1539,  671,   87,   97], [-11,  95], 29], PushBox.Chunli.IDLE, [[  24,  -80,   30,   20], [  12,  -63,   38,   32], [  -6,  -35,   74,   36]], [  30,  -60,   66,   28]]],
      ["medium-kick-close-3",         [[[1648,  665,   64,  103], [-11, 101], 29], PushBox.Chunli.IDLE, [[  24,  -80,   30,   20], [  12,  -63,   38,   32], [  -6,  -35,   74,   36]]]],
      ["medium-kick-close-4",         [[[1539,  671,   87,   97], [-11,  95], 29], PushBox.Chunli.IDLE, [[  24,  -80,   30,   20], [  12,  -63,   38,   32], [  -6,  -35,   74,   36]]]],

      ["heavy-kick-1",                [[[1840,  690,   64,   78], [ 27,  76], 29], PushBox.Chunli.IDLE, [[   0,    0,    0,    0], [ -31,  -73,   34,   40], [ -33,  -31,   44,   32]]]],
      ["heavy-kick-2",                [[[1926,  676,   70,   92], [ 16,  90], 29], PushBox.Chunli.IDLE, [[   0,    0,    0,    0], [ -31,  -73,   34,   40], [ -33,  -31,   44,   32]]]],
      ["heavy-kick-3",                [[[2018,  678,   82,   90], [ 22,  88], 29], PushBox.Chunli.IDLE, [[  -2,  -89,   60,   32], [ -31,  -73,   34,   40], [ -33,  -31,   44,   32]]]],
      ["heavy-kick-4",                [[[2122,  671,  123,   97], [ 34,  95], 29], PushBox.Chunli.IDLE, [[   4,  -94,   76,   32], [ -31,  -73,   34,   40], [ -33,  -31,   44,   32]], [  31, -102,   78,   26]]],
      ["heavy-kick-5",                [[[2267,  685,  102,   83], [ 35,  81], 29], PushBox.Chunli.IDLE, [[   2,  -73,   60,   32], [ -31,  -73,   34,   40], [ -33,  -31,   44,   32]]]],
      ["heavy-kick-6",                [[[2391,  687,   70,   81], [ 33,  79], 29], PushBox.Chunli.IDLE, [[   0,    0,    0,    0], [ -31,  -73,   34,   40], [ -33,  -31,   44,   32]]]],

      ["heavy-kick-close-1",          [[[1076,  673,  109,   95], [ 24,  93], 29], PushBox.Chunli.IDLE, [[ -13,  -87,   84,   32], [ -31,  -73,   34,   40], [ -33,  -31,   44,   32]], [  21,  -82,   68,   28]]],

      ["crouch-light-punch-1",        [[[  43,  827,   71,   66], [ 32,  64], 29], PushBox.Chunli.CROUCH, HurtBox.Chunli.BEND]],
      ["crouch-light-punch-2",        [[[ 136,  827,   77,   66], [ 32,  64], 29], PushBox.Chunli.CROUCH, HurtBox.Chunli.BEND]],
      ["crouch-light-punch-3",        [[[ 235,  829,  107,   64], [ 31,  61], 29], PushBox.Chunli.CROUCH, HurtBox.Chunli.BEND, [  13,  -52,   62,   16]]],

      ["crouch-medium-punch-1",       [[[ 449,  826,   80,   67], [ 31,  64], 29], PushBox.Chunli.CROUCH, HurtBox.Chunli.BEND]],
      ["crouch-medium-punch-2",       [[[ 551,  826,   88,   67], [ 24,  64], 29], PushBox.Chunli.CROUCH, HurtBox.Chunli.BEND]],
      ["crouch-medium-punch-3",       [[[ 661,  826,  124,   67], [ 21,  64], 29], PushBox.Chunli.CROUCH, HurtBox.Chunli.BEND, [  19,  -53,   72,   18]]],

      ["crouch-heavy-punch-1",        [[[ 994,  826,  100,   67], [ 34,  65], 29], PushBox.Chunli.CROUCH, HurtBox.Chunli.BEND]],
      ["crouch-heavy-punch-2",        [[[1116,  826,  138,   67], [ 35,  65], 29], PushBox.Chunli.CROUCH, HurtBox.Chunli.BEND, [  20,  -53,   86,   18]]],

      ["crouch-light-kick-1",         [[[1361,  835,   63,   58], [ 26,  56], 29], PushBox.Chunli.CROUCH, HurtBox.Chunli.BEND]],
      ["crouch-light-kick-2",         [[[1446,  835,   61,   58], [ 23,  54], 29], PushBox.Chunli.CROUCH, HurtBox.Chunli.BEND]],
      ["crouch-light-kick-3",         [[[1529,  845,  107,   48], [ 28,  44], 29], PushBox.Chunli.CROUCH, HurtBox.Chunli.BEND, [   3,  -17,   74,   18]]],

      ["crouch-medium-kick-1",        [[[1743,  830,   77,   63], [ 14,  60], 29], PushBox.Chunli.CROUCH, HurtBox.Chunli.BEND]],
      ["crouch-medium-kick-2",        [[[1842,  838,  115,   55], [  6,  53], 29], PushBox.Chunli.CROUCH, [[  -7,  -59,   30,   20], [ -17,  -51,   34,   24], [  -1,  -21,   82,   22]], [  11,  -17,   98,   18]]],
      ["crouch-medium-kick-3",        [[[1979,  831,   76,   62], [  3,  59], 29], PushBox.Chunli.CROUCH, HurtBox.Chunli.BEND]],

      ["crouch-heavy-kick-1",         [[[2162,  831,   72,   62], [ 18,  62], 29], PushBox.Chunli.CROUCH, HurtBox.Chunli.BEND]],
      ["crouch-heavy-kick-2",         [[[2256,  829,   78,   64], [ 13,  60], 29], PushBox.Chunli.CROUCH, HurtBox.Chunli.BEND]],
      ["crouch-heavy-kick-3",         [[[2356,  820,  128,   73], [ 16,  69], 29], PushBox.Chunli.CROUCH, [[  -7,  -59,   30,   20], [ -17,  -51,   34,   24], [  32,  -58,   54,   30]], [  21,  -60,   88,   32], FighterAttackReaction.SWEEP]],

      ["jump-up-light-punch-1",       [[[  80,  966,   66,   89], [ 27, 109], 27], PushBox.Chunli.JUMP, HurtBox.Chunli.JUMP]],
      ["jump-up-light-punch-2",       [[[ 168,  965,   53,   90], [ 27, 110], 27], PushBox.Chunli.JUMP, HurtBox.Chunli.JUMP]],
      ["jump-up-light-punch-3",       [[[ 243,  980,   85,   75], [ 27,  95], 27], PushBox.Chunli.JUMP, HurtBox.Chunli.JUMP]],
      ["jump-up-light-punch-4",       [[[ 350,  978,   87,   77], [ 27,  97], 27], PushBox.Chunli.JUMP, HurtBox.Chunli.JUMP, [   5,  -85,   52,   40], FighterAttackReaction.JUMP]],

      ["jump-up-medium-punch-1",      [[[ 350,  978,   87,   77], [ 27,  97], 27], PushBox.Chunli.JUMP, HurtBox.Chunli.JUMP, [  15,  -81,   52,   40], FighterAttackReaction.JUMP]],
      ["jump-up-medium-punch-2",      [[[1019,  193,   47,  110], [ 21, 108], 27], PushBox.Chunli.JUMP, HurtBox.Chunli.JUMP]],

      ["jump-up-heavy-punch-1",       [[[ 350,  978,   87,   77], [ 27,  97], 27], PushBox.Chunli.JUMP, HurtBox.Chunli.JUMP, [  14,  -81,   60,   40], FighterAttackReaction.JUMP]],

      ["jump-up-light-kick-1",        [[[1151,  960,   57,   95], [ 24, 105], 27], PushBox.Chunli.JUMP, HurtBox.Chunli.JUMP]],
      ["jump-up-light-kick-2",        [[[1230,  961,   84,   94], [ 21, 104], 27], PushBox.Chunli.JUMP, HurtBox.Chunli.JUMP]],
      ["jump-up-light-kick-3",        [[[1336,  956,   63,   99], [ 26, 110], 27], PushBox.Chunli.JUMP, HurtBox.Chunli.JUMP, [   3,  -81,   60,   40], FighterAttackReaction.JUMP]],

      ["jump-up-medium-kick-1",       [[[1336,  956,   63,   99], [ 26, 110], 27], PushBox.Chunli.JUMP, HurtBox.Chunli.JUMP, [   3,  -81,   70,   40], FighterAttackReaction.JUMP]],

      ["jump-up-heavy-kick-1",        [[[1769,  958,   87,   97], [-10,  95], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE, [  30,  -64,   66,   26], FighterAttackReaction.KNOCKDOWN]],
      ["jump-up-heavy-kick-2",        [[[1878,  990,   99,   65], [  4, 113], 27], PushBox.Chunli.JUMP, [[  -8, -115,   30,   20], [   5, -101,   30,   26], [  20,  -84,   30,   20]], [  30,  -83,   66,   34], FighterAttackReaction.KNOCKDOWN]],
      ["jump-up-heavy-kick-3",        [[[1999,  985,  110,   70], [ 14, 122], 27], PushBox.Chunli.JUMP, [[ -14,  -72,   30,   20], [   5, -101,   30,   26], [  20,  -84,   30,   20]], [  30, -118,   66,   66], FighterAttackReaction.KNOCKDOWN]],
      ["jump-up-heavy-kick-4",        [[[2131,  962,   86,   93], [ 43, 150], 27], PushBox.Chunli.JUMP, [[  -2,  -75,   30,   20], [   5,  -96,   30,   24], [   4, -111,   30,   20]]]],
      ["jump-up-heavy-kick-5",        [[[2239,  987,  101,   68], [ 63,  96], 27], PushBox.Chunli.JUMP, [[  11,  -85,   30,   20], [  -8,  -93,   30,   22], [ -32,  -89,   30,   28]]]],

      ["jump-roll-light-punch-1",     [[[ 131, 1143,   53,   74], [ 27,  94], 27], PushBox.Chunli.JUMP, HurtBox.Chunli.JUMP]],
      ["jump-roll-light-punch-2",     [[[ 206, 1142,   59,   75], [ 27,  95], 27], PushBox.Chunli.JUMP, HurtBox.Chunli.JUMP]],
      ["jump-roll-light-punch-3",     [[[ 287, 1140,   83,   77], [ 27,  97], 27], PushBox.Chunli.JUMP, HurtBox.Chunli.JUMP, [   3,  -80,   44,   28], FighterAttackReaction.JUMP]],

      ["jump-roll-medium-punch-1",    [[[ 287, 1140,   83,   77], [ 27,  97], 27], PushBox.Chunli.JUMP, HurtBox.Chunli.JUMP, [   2,  -80,   52,   34], FighterAttackReaction.JUMP]],

      ["jump-roll-heavy-punch-1",     [[[ 287, 1140,   83,   77], [ 27,  97], 27], PushBox.Chunli.JUMP, HurtBox.Chunli.JUMP, [   1,  -79,   60,   40], FighterAttackReaction.JUMP]],

      ["jump-roll-light-kick-1",      [[[1068, 1154,   57,   63], [ 23,  90], 27], PushBox.Chunli.JUMP, HurtBox.Chunli.JUMP]],
      ["jump-roll-light-kick-2",      [[[1147, 1154,   72,   63], [ 21,  90], 27], PushBox.Chunli.JUMP, HurtBox.Chunli.JUMP]],
      ["jump-roll-light-kick-3",      [[[1241, 1161,  111,   56], [ 29,  84], 27], PushBox.Chunli.JUMP, HurtBox.Chunli.JUMP, [  14,  -62,   62,   26], FighterAttackReaction.JUMP]],

      ["jump-roll-medium-kick-1",     [[[1241, 1161,  111,   56], [ 29,  84], 27], PushBox.Chunli.JUMP, HurtBox.Chunli.JUMP, [  12,  -59,   76,   30], FighterAttackReaction.JUMP]],

      ["jump-roll-heavy-kick-1",      [[[1336,  956,   63,   99], [ 26, 110], 27], PushBox.Chunli.JUMP, [[  -7, -102,   30,   20], [ -19,  -90,   30,   26], [ -14,  -66,   72,   32]], [   4,  -73,   78,   42], FighterAttackReaction.JUMP]],
      ["jump-roll-heavy-kick-2",      [[[1817, 1124,   86,   93], [ 19, 104], 27], PushBox.Chunli.JUMP, [[  -7, -102,   30,   20], [ -19,  -90,   30,   26], [ -14,  -66,   72,   32]], [   2,  -68,    0,    0], FighterAttackReaction.JUMP]],
      ["jump-roll-heavy-kick-3",      [[[1925, 1118,   62,   99], [ 19, 112], 27], PushBox.Chunli.JUMP, [[  -7, -102,   30,   20], [ -19,  -90,   30,   26], [ -14,  -66,   72,   32]], [   4,  -73,   78,   42], FighterAttackReaction.JUMP]],
      ["jump-roll-heavy-kick-4",      [[[1230,  961,   84,   94], [ 21, 104], 27], PushBox.Chunli.JUMP, [[  -7, -102,   30,   20], [ -19,  -90,   30,   26], [ -14,  -66,   72,   32]]]],
      ["jump-roll-heavy-kick-5",      [[[1151,  960,   57,   95], [ 24, 105], 27], PushBox.Chunli.JUMP, [[  -7, -102,   30,   20], [ -19,  -90,   30,   26], [ -14,  -66,   72,   32]]]],

      ["head-stomp-1",                [[[2335, 1117,   62,  100], [ 34, 106], 27], PushBox.Chunli.JUMP, HurtBox.Chunli.JUMP, [ -19,  -40,   38,   34], FighterAttackReaction.JUMP]],

      ["block-stand-1",               [[[1587,  379,   73,   86], [ 36,  84], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["block-stand-2",               [[[1682,  380,   83,   85], [ 46,  83], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["block-stand-3",               [[[1682,  380,   83,   85], [ 46,  83], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],

      ["block-crouch-1",              [[[2095,  397,   73,   68], [ 35,  66], 29], PushBox.Chunli.CROUCH, HurtBox.Chunli.BEND]],
      ["block-crouch-2",              [[[2190,  398,   74,   67], [ 38,  65], 29], PushBox.Chunli.CROUCH, HurtBox.Chunli.BEND]],
      ["block-crouch-3",              [[[2190,  398,   74,   67], [ 38,  65], 29], PushBox.Chunli.CROUCH, HurtBox.Chunli.BEND]],

      ["hit-face-1",                  [[[2011, 1621,   73,   92], [ 36,  90], 29], PushBox.Chunli.IDLE, [[ -37,  -92,   30,   20], [ -44,  -70,   38,   40], [ -33,  -31,   44,   32]]]],
      ["hit-face-2",                  [[[2106, 1621,   76,   92], [ 39,  90], 29], PushBox.Chunli.IDLE, [[ -37,  -92,   30,   20], [ -44,  -70,   38,   40], [ -33,  -31,   44,   32]]]],
      ["hit-face-3",                  [[[2204, 1623,   87,   90], [ 50,  88], 29], PushBox.Chunli.IDLE, [[ -62,  -85,   30,   20], [ -44,  -70,   38,   40], [ -33,  -31,   44,   32]]]],
      ["hit-face-4",                  [[[2313, 1629,  102,   84], [ 66,  82], 29], PushBox.Chunli.IDLE, [[ -62,  -85,   30,   20], [ -44,  -70,   38,   40], [ -33,  -31,   44,   32]]]],

      ["hit-stomach-1",               [[[ 115, 1780,   73,   81], [ 46,  78], 29], PushBox.Chunli.IDLE, [[ -26,  -78,   30,   20], [ -44,  -64,   34,   34], [ -38,  -31,   44,   34]]]],
      ["hit-stomach-2",               [[[ 210, 1786,   70,   75], [ 54,  72], 29], PushBox.Chunli.IDLE, [[ -26,  -78,   30,   20], [ -44,  -64,   34,   34], [ -38,  -31,   44,   34]]]],
      ["hit-stomach-3",               [[[ 302, 1790,   74,   71], [ 64,  68], 29], PushBox.Chunli.IDLE, [[ -36,  -66,   30,   20], [ -68,  -64,   36,   34], [ -55,  -29,   44,   30]]]],
      ["hit-stomach-4",               [[[ 398, 1791,   73,   70], [ 70,  67], 29], PushBox.Chunli.IDLE, [[ -36,  -66,   30,   20], [ -68,  -64,   36,   34], [ -55,  -29,   44,   30]]]],

      ["hit-crouch-1",                [[[ 650, 1792,   72,   69], [ 34,  67], 29], PushBox.Chunli.CROUCH, [[ -29,  -70,   30,   20], [ -17,  -51,   34,   24], [ -17,  -26,   42,   24]]]],
      ["hit-crouch-2",                [[[ 650, 1792,   72,   69], [ 34,  67], 29], PushBox.Chunli.CROUCH, [[ -29,  -70,   30,   20], [ -17,  -51,   34,   24], [ -17,  -26,   42,   24]]]],
      ["hit-crouch-3",                [[[ 744, 1790,   73,   71], [ 35,  69], 29], PushBox.Chunli.CROUCH, [[ -29,  -70,   30,   20], [ -17,  -51,   34,   24], [ -17,  -26,   42,   24]]]],
      ["hit-crouch-4",                [[[ 839, 1794,   76,   67], [ 39,  65], 29], PushBox.Chunli.CROUCH, [[ -54,  -62,   30,   20], [ -17,  -51,   34,   24], [ -17,  -26,   42,   24]]]],
      ["hit-crouch-5",                [[[ 650, 1792,   72,   69], [ 34,  67], 29], PushBox.Chunli.CROUCH, [[ -29,  -70,   30,   20], [ -17,  -51,   34,   24], [ -17,  -26,   42,   24]]]],
      ["hit-crouch-6",                [[[ 744, 1790,   73,   71], [ 35,  69], 29], PushBox.Chunli.CROUCH, [[ -29,  -70,   30,   20], [ -17,  -51,   34,   24], [ -17,  -26,   42,   24]]]],
      ["hit-crouch-7",                [[[ 839, 1794,   76,   67], [ 39,  65], 29], PushBox.Chunli.CROUCH, [[ -54,  -62,   30,   20], [ -17,  -51,   34,   24], [ -17,  -26,   42,   24]]]],
      ["hit-crouch-8",                [[[ 937, 1800,   92,   61], [ 54,  59], 29], PushBox.Chunli.CROUCH, [[ -54,  -62,   30,   20], [ -17,  -51,   34,   24], [ -17,  -26,   42,   24]]]],

      ["stun-1",                      [[[1660, 1781,   72,   80], [ 34,  78], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["stun-2",                      [[[1754, 1778,   72,   83], [ 34,  81], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["stun-3",                      [[[1848, 1774,   76,   87], [ 38,  85], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["stun-4",                      [[[1946, 1774,   79,   87], [ 41,  85], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],

      ["hurt-air-1",                  [[[1208, 1789,  124,   72], [ 56,  62], 27], PushBox.Chunli.IDLE]],
      ["hurt-air-2",                  [[[1354, 1822,  127,   39], [ 63,  33], 27], PushBox.Chunli.CROUCH]],

      ["sweep-fall-1",                [[[  54, 1945,   83,   60], [ 40,  89], 27], PushBox.Chunli.JUMP, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["sweep-fall-2",                [[[ 159, 1948,  104,   57], [ 56,  80], 27], PushBox.Chunli.JUMP, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["sweep-fall-3",                [[[ 285, 1934,   94,   71], [ 48,  68], 29], PushBox.Chunli.CROUCH, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["sweep-fall-4",                [[[ 401, 1957,  117,   48], [ 56,  44], 29], PushBox.Chunli.CROUCH, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["sweep-fall-5",                [[[ 540, 1967,  139,   38], [ 67,  25], 29], PushBox.Chunli.CROUCH, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],

      ["sweep-grounded-1",            [[[ 540, 1967,  139,   38], [ 67,  25], 29], PushBox.Chunli.CROUCH, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],

      ["knockdown-1",                 [[[ 115, 1780,   73,   81], [ 46,  78], 29], PushBox.Chunli.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["knockdown-2",                 [[[2106, 1621,   76,   92], [ 39,  90], 29], PushBox.Chunli.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["knockdown-3",                 [[[2313, 1629,  102,   84], [ 66,  82], 29], PushBox.Chunli.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["knockdown-4",                 [[[1208, 1789,  124,   72], [ 56,  62], 27], PushBox.Chunli.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["knockdown-5",                 [[[1354, 1822,  127,   39], [ 63,  33], 27], PushBox.Chunli.CROUCH, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["knockdown-6",                 [[[2403, 1934,   74,   71], [ 64,  88], 27]]],

      ["getup-1",                     [[[ 797, 1959,  129,   46], [ 57,  33], 29], PushBox.Chunli.CROUCH, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["getup-2",                     [[[ 948, 1945,  106,   60], [ 52,  47], 29], PushBox.Chunli.CROUCH, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["getup-3",                     [[[2221,   60,   74,   81], [ 36,  79], 29], PushBox.Chunli.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],

      ["ko-airborne-1",               [[[1208, 1789,  124,   72], [ 56,  62], 27]]],
      ["ko-airborne-2",               [[[1354, 1822,  127,   39], [ 63,  33], 27]]],

      ["ko-impact-1",                 [[[1261, 2081,   92,   68], [ 64,  67], 29]]],

      ["ko-bounce-1",                 [[[1354, 1822,  127,   39], [ 63,  33], 27]]],

      ["ko-grounded-1",               [[[ 540, 1967,  139,   38], [ 67,  25], 29]]],

      ["winner-pose-1",               [[[1070, 2238,   73,   91], [ 36,  89], 29]]],
      ["winner-pose-2",               [[[1165, 2232,   68,   97], [ 36,  94], 29]]],
      ["winner-pose-3",               [[[1255, 2232,   68,   97], [ 36,  94], 29]]],
      ["winner-pose-4",               [[[1345, 2232,   68,   97], [ 36,  94], 29]]],
      ["winner-pose-5",               [[[1435, 2236,   68,   93], [ 36,  90], 29]]],
      ["winner-pose-6",               [[[1862, 2227,   48,  102], [ 26,  99], 29]]],
      ["winner-pose-7",               [[[1932, 2201,   74,  128], [ 39, 141], 27]]],
      ["winner-pose-8",               [[[2028, 2217,   74,  112], [ 39, 149], 27]]],
      ["winner-pose-9",               [[[2124, 2228,   74,  101], [ 39, 153], 27]]],
      ["winner-pose-10",              [[[1932, 2201,   74,  128], [ 39, 141], 29]]],
      ["winner-pose-11",              [[[2220, 2226,   48,  103], [ 26, 100], 29]]],
      ["winner-pose-12",              [[[2290, 2226,   48,  103], [ 26, 100], 29]]],
      ["winner-pose-13",              [[[2360, 2213,   58,  116], [ 36, 113], 29]]],

      ["loser-pose-1",                [[[1854,   50,   73,   91], [ 38,  89], 29]]],

      ["electrocuted-1",              [[[2204, 1623,   87,   90], [ 50,  88], 0]]],
      ["electrocuted-2",              [[[2313, 1765,   99,   96], [ 59,  90], 0]]],

      ["burned-1",                    [[[ 362, 2404,  119,   69], [ 57,  79], 0]]],
      ["burned-2",                    [[[ 503, 2402,  121,   71], [ 57,  80], 0]]],
      ["burned-3",                    [[[ 646, 2402,  119,   71], [ 57,  80], 0]]],
      ["burned-shadow",               [[[1127, 2414,  118,   59], [ 57,  69], 0]]],
      ["burned-blue-1",               [[[1607, 2404,  119,   69], [ 57,  79], 0]]],
      ["burned-blue-2",               [[[1748, 2402,  121,   71], [ 57,  80], 0]]],
      ["burned-blue-3",               [[[1891, 2402,  119,   71], [ 57,  80], 0]]],

      ["thrown-fall",                 [[[1354, 1822,  127,   39], [ 63,  33], 27], PushBox.Chunli.CROUCH]],
      ["thrown-1",                    [[[1208, 1789,  124,   72], [ 56,  62], 29]]],
      ["thrown-2",                    [[[1354, 1822,  127,   39], [ 63,  33], 29]]],
      ["thrown-3",                    [[[1375, 2088,  121,   61], [ 60,  44], 29]]],
      ["thrown-4",                    [[[1781, 2057,   73,   92], [ 36,  87], 29]]],
      ["thrown-5",                    [[[1876, 2057,   76,   92], [ 39,  87], 29]]],
      ["thrown-6",                    [[[1974, 2059,   87,   90], [ 50,  87], 29]]],
      ["thrown-7",                    [[[2083, 2065,  102,   84], [ 66,  87], 29]]],
      ["thrown-8",                    [[[2207, 2068,   73,   81], [ 46,  88], 29]]],
      ["thrown-9",                    [[[2302, 2074,   70,   75], [ 54,  88], 29]]],
      ["thrown-10",                   [[[2403, 1934,   74,   71], [ 64,  88], 29]]],
      ["thrown-11",                   [[[ 110, 2259,   73,   70], [ 70,  88], 29]]],
      ["thrown-12",                   [[[ 205, 2257,  124,   72], [ 56,  95], 29]]],
      ["thrown-13",                   [[[ 351, 2290,  127,   39], [ 63,  91], 29]]],
      ["thrown-14",                   [[[ 500, 2261,   92,   68], [ 64,  86], 29]]],
      ["thrown-15",                   [[[ 614, 2268,  121,   61], [ 60, 102], 29]]],
      ["thrown-16",                   [[[ 757, 2291,  139,   38], [ 67,  98], 29]]],

      ["throw-1",                     [[[  41, 1287,   70,   97], [ 33,  91], 29]]],
      ["throw-2",                     [[[ 133, 1299,  102,   85], [ 31,  82], 29]]],
      ["throw-3",                     [[[ 257, 1319,   98,   65], [ 31,  63], 29]]],
      ["throw-4",                     [[[ 377, 1329,  109,   55], [ 30,  53], 29]]],

      ["air-throw-1",                 [[[  41, 1287,   70,   97], [ 33,  91], 27]]],
      ["air-throw-2",                 [[[ 133, 1299,  102,   85], [ 31,  82], 27]]],
      ["air-throw-3",                 [[[ 257, 1319,   98,   65], [ 31,  63], 27]]],
      ["air-throw-4",                 [[[ 377, 1329,  109,   55], [ 30,  53], 27]]],

      ["forward-kick-1",              [[[ 479,  670,   96,   98], [ 31,  95], 29]]],
      ["forward-kick-2",              [[[ 597,  672,   86,   96], [ 23,  94], 29]]],
      ["forward-kick-3",              [[[1769,  958,   87,   97], [-10,  95], 29]]],
      ["forward-kick-4",              [[[1878,  990,   99,   65], [  4, 113], 27]]],
      ["forward-kick-5",              [[[1999,  985,  110,   70], [ 14, 122], 27]]],
      ["forward-kick-6",              [[[2131,  962,   86,   93], [ 43, 150], 27]]],
      ["forward-kick-7",              [[[2239,  987,  101,   68], [ 63,  96], 27]]],

      ["flip-kick-1",                 [[[2040, 1269,   55,  115], [ 31, 135], 27]]],
      ["flip-kick-2",                 [[[2117, 1285,  112,   99], [ 36, 118], 27]]],
      ["flip-kick-3",                 [[[2251, 1323,  127,   61], [ 39,  78], 27]]],
      ["flip-kick-4",                 [[[2400, 1303,   89,   81], [ 41,  56], 27]]],

      ["head-stomp-up-1",             [[[2335, 1117,   62,  100], [ 34, 106], 27]]],

      ["head-stomp-diagonal-1",       [[[2335, 1117,   62,  100], [ 34, 106], 27]]],

      ["spinning-bird-kick-start-1",  [[[1610,  222,   88,   81], [ 50, 111], 27], PushBox.Chunli.JUMP, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["spinning-bird-kick-start-2",  [[[1720,  255,  121,   48], [ 86, 105], 27], PushBox.Chunli.JUMP, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["spinning-bird-kick-start-3",  [[[1863,  215,  109,   88], [ 84, 132], 27], PushBox.Chunli.JUMP, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["spinning-bird-kick-start-4",  [[[ 530, 1436,   55,  122], [ 32, 136], 27], PushBox.Chunli.JUMP, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["spinning-bird-kick-start-5",  [[[ 607, 1443,   55,  115], [ 32, 112], 29], PushBox.Chunli.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],

      ["spinning-bird-kick-1",        [[[ 803, 1485,  101,   73], [ 56,  97], 27], PushBox.Chunli.JUMP, [[   0,    0,    0,    0], [ -22,  -65,   30,   28], [ -22,  -85,   30,   22]]]],
      ["spinning-bird-kick-2",        [[[ 926, 1487,   54,   71], [ 36,  95], 27], PushBox.Chunli.JUMP, [[   0,    0,    0,    0], [ -22,  -65,   30,   28], [ -22,  -85,   30,   22]], [  -7,  -76,    0,    0]]],
      ["spinning-bird-kick-3",        [[[1002, 1485,  101,   73], [ 57,  97], 27], PushBox.Chunli.JUMP, [[   0,    0,    0,    0], [ -22,  -65,   30,   28], [ -22,  -85,   30,   22]], [  -7,  -76,    0,    0]]],
      ["spinning-bird-kick-4",        [[[1125, 1489,  146,   69], [ 83,  93], 27], PushBox.Chunli.JUMP, [[   0,    0,    0,    0], [ -22,  -65,   30,   28], [ -22,  -85,   30,   22]], [ -82,  -95,  150,   40]]],
      ["spinning-bird-kick-5",        [[[1293, 1489,   86,   69], [ 56,  93], 27], PushBox.Chunli.JUMP, [[   0,    0,    0,    0], [ -22,  -65,   30,   28], [ -22,  -85,   30,   22]], [  -7,  -76,    0,    0]]],
      ["spinning-bird-kick-6",        [[[1401, 1490,   48,   68], [ 33,  92], 27], PushBox.Chunli.JUMP, [[   0,    0,    0,    0], [ -22,  -65,   30,   28], [ -22,  -85,   30,   22]], [  -7,  -76,    0,    0]]],
      ["spinning-bird-kick-7",        [[[1471, 1489,   86,   69], [ 46,  93], 27], PushBox.Chunli.JUMP, [[   0,    0,    0,    0], [ -22,  -65,   30,   28], [ -22,  -85,   30,   22]], [  -7,  -76,    0,    0]]],
      ["spinning-bird-kick-8",        [[[1579, 1489,  146,   69], [ 79,  93], 27], PushBox.Chunli.JUMP, [[   0,    0,    0,    0], [ -22,  -65,   30,   28], [ -22,  -85,   30,   22]], [ -77,  -95,  150,   40]]],

      ["spinning-bird-kick-end-1",    [[[1866, 1436,   55,  122], [ 23, 136], 27], PushBox.Chunli.JUMP, [[  -9,  -51,   26,   20], [ -11,  -75,   30,   26], [ -13,  -91,   28,   20]]]],
      ["spinning-bird-kick-end-2",    [[[1943, 1443,   55,  115], [ 23, 112], 29], PushBox.Chunli.IDLE, [[ -10,  -28,   26,   14], [ -12,  -49,   30,   22], [ -13,  -65,   26,   22]]]],
      ["spinning-bird-kick-end-3",    [[[2020, 1470,  109,   88], [ 25, 132], 27], PushBox.Chunli.JUMP, [[ -23,  -64,   26,   20], [ -14,  -83,   30,   26], [   0,  -98,   30,   26]]]],
      ["spinning-bird-kick-end-4",    [[[2151, 1510,  121,   48], [ 35, 105], 27], PushBox.Chunli.JUMP, [[ -23,  -64,   26,   20], [ -14,  -83,   30,   26], [   0,  -98,   30,   26]]]],
      ["spinning-bird-kick-end-5",    [[[2294, 1477,   88,   81], [ 38, 111], 27], PushBox.Chunli.JUMP, [[ -39, -102,   24,   20], [ -22, -107,   32,   30], [   5, -100,   30,   24]]]],
      ["spinning-bird-kick-end-6",    [[[2404, 1448,   47,  110], [ 26, 108], 27], PushBox.Chunli.JUMP, HurtBox.Chunli.JUMP]],

      ["wall-jump-1",                 [[[ 111, 1652,   45,   61], [ 10,  66], 27], PushBox.Chunli.CROUCH, HurtBox.Chunli.BEND]],

      ["lightning-kick-1",            [[[  64,  679,   66,   89], [ 23,  89], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["lightning-kick-2",            [[[ 152,  675,   71,   93], [ 15,  91], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["lightning-kick-3",            [[[ 512, 1614,  107,   99], [ 20,  97], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE, [  58,  -76,   30,   14]]],
      ["lightning-kick-4",            [[[ 641, 1610,  123,  103], [ 20, 101], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["lightning-kick-5",            [[[ 786, 1618,  119,   95], [ 20,  93], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE, [  24,  -53,   70,   38]]],
      ["lightning-kick-6",            [[[ 927, 1618,  136,   95], [ 20,  93], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["lightning-kick-7",            [[[1085, 1620,  120,   93], [ 19,  91], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE, [  57,  -62,   50,   24]]],
      ["lightning-kick-8",            [[[1227, 1618,  152,   95], [ 20,  93], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["lightning-kick-9",            [[[1401, 1620,  101,   93], [ 19,  91], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE, [  15,  -28,   82,   28]]],

      ["lightning-kick-end-1",        [[[ 152,  675,   71,   93], [ 15,  91], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],
      ["lightning-kick-end-2",        [[[  64,  679,   66,   89], [ 23,  89], 29], PushBox.Chunli.IDLE, HurtBox.Chunli.IDLE]],

      ["spinning-bird-kick-start-6",  [[[1019,  193,   47,  110], [ 21, 108], 27], PushBox.Chunli.JUMP, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
    ]);

    this.animations = {
      [FighterState.IDLE]: [
        ["idle-1", 12], ["idle-2",  9], ["idle-3", 12],
        ["idle-2",  9],
      ],

      [FighterState.WALK_FORWARD]: [
        ["forwards-1",  3], ["forwards-2",  3], ["forwards-3",  3],
        ["forwards-4",  3], ["forwards-5",  3], ["forwards-6",  3],
        ["forwards-7",  3], ["forwards-6",  3], ["forwards-5",  3],
        ["forwards-4",  3], ["forwards-3",  3], ["forwards-2",  3],
      ],

      [FighterState.WALK_BACKWARD]: [
        ["backwards-1",  4], ["backwards-2",  4], ["backwards-3",  4],
        ["backwards-4",  4], ["backwards-5",  4], ["backwards-6",  4],
        ["backwards-7",  4], ["backwards-6",  4], ["backwards-5",  4],
        ["backwards-4",  4], ["backwards-3",  4], ["backwards-2",  4],
      ],

      [FighterState.JUMP_START]: [
        ["crouch-1",  3],
        ["crouch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.JUMP_UP]: [
        ["jump-up-1", 12], ["jump-up-2",  5], ["jump-up-3",  4],
        ["jump-up-4",  8], ["jump-up-3",  4], ["jump-up-2",  5],
        ["jump-up-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_FORWARD]: [
        ["jump-roll-1", 10], ["jump-roll-2",  6], ["jump-roll-3",  5],
        ["jump-roll-4",  4], ["jump-roll-5",  3], ["jump-roll-6",  4],
        ["jump-roll-7",  5], ["jump-roll-8",  6],
        ["jump-roll-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_BACKWARD]: [
        ["jump-up-1",   10], ["jump-roll-8",  6], ["jump-roll-7",  5],
        ["jump-roll-6",  4], ["jump-roll-5",  3], ["jump-roll-4",  4],
        ["jump-roll-3",  5], ["jump-roll-2",  6],
        ["jump-up-1",   FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_LAND]: [
        ["crouch-1",  2], ["crouch-1",  5],
        ["crouch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH]: [
        ["crouch-3", FrameDelay.FREEZE],
      ],

      [FighterState.CROUCH_DOWN]: [
        ["crouch-1",  1], ["crouch-2",  2],
        ["crouch-3", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_UP]: [
        ["crouch-3",  1], ["crouch-2",  2], ["crouch-1",  1],
        ["crouch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.IDLE_TURN]: [
        ["idle-turn-3",  3], ["idle-turn-2",  3], ["idle-turn-1",  3],
        ["idle-turn-1", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_TURN]: [
        ["crouch-turn-3",  3], ["crouch-turn-2",  3], ["crouch-turn-1",  3],
        ["crouch-turn-1", FrameDelay.TRANSITION],
      ],

      [FighterState.LIGHT_PUNCH]: [
        ["idle-1",  1], ["light-punch-1",  2], ["light-punch-2",  2],
        ["light-punch-3",  4], ["light-punch-4",  3],
        ["light-punch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.LIGHT_PUNCH_CLOSE]: [
        ["idle-1",  1], ["light-punch-close-1",  2], ["light-punch-close-2",  2],
        ["light-punch-close-3",  4], ["light-punch-close-2",  3],
        ["light-punch-close-1", FrameDelay.TRANSITION],
      ],

      [FighterState.MEDIUM_PUNCH]: [
        ["idle-1",  1], ["medium-punch-1",  2], ["medium-punch-2",  2],
        ["medium-punch-3",  4], ["medium-punch-2",  3],
        ["medium-punch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.MEDIUM_PUNCH_CLOSE]: [
        ["idle-1",  1], ["medium-punch-close-1",  2], ["medium-punch-close-2",  2],
        ["medium-punch-close-3",  4], ["medium-punch-close-2",  3],
        ["medium-punch-close-1", FrameDelay.TRANSITION],
      ],

      [FighterState.HEAVY_PUNCH]: [
        ["idle-1",  1], ["heavy-punch-1",  2], ["heavy-punch-2",  3],
        ["heavy-punch-3",  6], ["heavy-punch-4", 10], ["heavy-punch-5",  7],
        ["heavy-punch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.HEAVY_PUNCH_CLOSE]: [
        ["idle-1",  1], ["heavy-punch-close-1",  3], ["heavy-punch-close-2", 20],
        ["heavy-punch-close-1", 10],
        ["heavy-punch-close-1", FrameDelay.TRANSITION],
      ],

      [FighterState.LIGHT_KICK]: [
        ["idle-1",  1], ["light-kick-1",  3], ["light-kick-2",  3],
        ["light-kick-3",  5], ["light-kick-2",  4],
        ["light-kick-1", FrameDelay.TRANSITION],
      ],

      [FighterState.LIGHT_KICK_CLOSE]: [
        ["idle-1",  1], ["light-kick-close-1",  3], ["light-kick-close-2",  3],
        ["light-kick-close-3",  5], ["light-kick-close-2",  4],
        ["light-kick-close-1", FrameDelay.TRANSITION],
      ],

      [FighterState.MEDIUM_KICK]: [
        ["idle-1",  1], ["light-kick-1",  3], ["light-kick-2",  3],
        ["medium-kick-1",  5], ["light-kick-2",  4], ["light-kick-1",  3],
        ["light-kick-1", FrameDelay.TRANSITION],
      ],

      [FighterState.MEDIUM_KICK_CLOSE]: [
        ["idle-1",  1], ["light-kick-close-1",  3], ["medium-kick-close-1",  3],
        ["medium-kick-close-2",  3], ["medium-kick-close-3",  4], ["medium-kick-close-4",  3],
        ["medium-kick-close-1",  4],
        ["light-kick-close-1", FrameDelay.TRANSITION],
      ],

      [FighterState.HEAVY_KICK]: [
        ["idle-1",  1], ["heavy-kick-1",  3], ["heavy-kick-2",  3],
        ["heavy-kick-3",  4], ["heavy-kick-4",  8], ["heavy-kick-5",  7],
        ["heavy-kick-6",  6],
        ["heavy-kick-6", FrameDelay.TRANSITION],
      ],

      [FighterState.HEAVY_KICK_CLOSE]: [
        ["idle-1",  1], ["light-kick-1",  3], ["light-kick-2",  3],
        ["heavy-kick-close-1",  6], ["light-kick-2",  8], ["light-kick-1", 10],
        ["light-kick-1", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_LIGHT_PUNCH]: [
        ["crouch-3",  1], ["crouch-light-punch-1",  2], ["crouch-light-punch-2",  2],
        ["crouch-light-punch-3",  4], ["crouch-light-punch-2",  4],
        ["crouch-light-punch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_MEDIUM_PUNCH]: [
        ["crouch-3",  1], ["crouch-medium-punch-1",  2], ["crouch-medium-punch-2",  2],
        ["crouch-medium-punch-3",  4], ["crouch-medium-punch-2",  4],
        ["crouch-medium-punch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_HEAVY_PUNCH]: [
        ["crouch-3",  1], ["crouch-medium-punch-1",  3], ["crouch-heavy-punch-1",  3],
        ["crouch-heavy-punch-2",  6], ["crouch-heavy-punch-1",  8], ["crouch-medium-punch-1", 10],
        ["crouch-medium-punch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_LIGHT_KICK]: [
        ["crouch-3",  1], ["crouch-light-kick-1",  3], ["crouch-light-kick-2",  3],
        ["crouch-light-kick-3",  4], ["crouch-light-kick-2",  4],
        ["crouch-light-kick-1", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_MEDIUM_KICK]: [
        ["crouch-3",  1], ["crouch-medium-kick-1",  4], ["crouch-medium-kick-2",  5],
        ["crouch-medium-kick-3",  3],
        ["crouch-medium-kick-3", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_HEAVY_KICK]: [
        ["crouch-3",  1], ["crouch-heavy-kick-1",  3], ["crouch-heavy-kick-2",  3],
        ["crouch-heavy-kick-3",  6], ["crouch-heavy-kick-2",  8], ["crouch-heavy-kick-1", 10],
        ["crouch-heavy-kick-1", FrameDelay.TRANSITION],
      ],

      [FighterState.JUMP_UP_LIGHT_PUNCH]: [
        ["jump-up-light-punch-1",  3], ["jump-up-light-punch-2",  3], ["jump-up-light-punch-3",  2],
        ["jump-up-light-punch-4", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_UP_MEDIUM_PUNCH]: [
        ["jump-up-light-punch-1",  3], ["jump-up-light-punch-2",  3], ["jump-up-light-punch-3",  2],
        ["jump-up-medium-punch-1", 16], ["jump-up-light-punch-3",  2], ["jump-up-light-punch-2",  3],
        ["jump-up-light-punch-1",  4],
        ["jump-up-medium-punch-2", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_UP_HEAVY_PUNCH]: [
        ["jump-up-light-punch-1",  3], ["jump-up-light-punch-2",  3], ["jump-up-light-punch-3",  2],
        ["jump-up-heavy-punch-1",  8], ["jump-up-light-punch-3",  2], ["jump-up-light-punch-2",  3],
        ["jump-up-light-punch-1",  4],
        ["jump-up-medium-punch-2", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_DIAGONAL_LIGHT_PUNCH]: [
        ["jump-roll-light-punch-1",  3], ["jump-roll-light-punch-2",  3],
        ["jump-roll-light-punch-3", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_DIAGONAL_MEDIUM_PUNCH]: [
        ["jump-roll-light-punch-1",  3], ["jump-roll-light-punch-2",  3], ["jump-roll-medium-punch-1", 16],
        ["jump-roll-light-punch-2",  3], ["jump-roll-light-punch-1",  4],
        ["jump-up-medium-punch-2", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_DIAGONAL_HEAVY_PUNCH]: [
        ["jump-roll-light-punch-1",  3], ["jump-roll-light-punch-2",  3], ["jump-roll-heavy-punch-1",  8],
        ["jump-roll-light-punch-2",  3], ["jump-roll-light-punch-1",  4],
        ["jump-up-medium-punch-2", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_UP_LIGHT_KICK]: [
        ["jump-up-light-kick-1",  3], ["jump-up-light-kick-2",  3],
        ["jump-up-light-kick-3", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_UP_MEDIUM_KICK]: [
        ["jump-up-light-kick-1",  3], ["jump-up-light-kick-2",  3], ["jump-up-medium-kick-1", 16],
        ["jump-up-light-kick-2",  6],
        ["jump-up-light-kick-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_UP_HEAVY_KICK]: [
        ["light-kick-close-1",  1], ["light-kick-close-2",  2], ["jump-up-heavy-kick-1",  5],
        ["jump-up-heavy-kick-2",  4], ["jump-up-heavy-kick-3",  4], ["jump-up-heavy-kick-4",  4],
        ["jump-up-heavy-kick-5",  6],
        ["jump-roll-2", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_DIAGONAL_LIGHT_KICK]: [
        ["jump-roll-light-kick-1",  3], ["jump-roll-light-kick-2",  3],
        ["jump-roll-light-kick-3", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_DIAGONAL_MEDIUM_KICK]: [
        ["jump-roll-light-kick-1",  3], ["jump-roll-light-kick-2",  3], ["jump-roll-medium-kick-1", 16],
        ["jump-roll-light-kick-2",  3],
        ["jump-roll-light-kick-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_DIAGONAL_HEAVY_KICK]: [
        ["jump-up-light-kick-1",  3], ["jump-up-light-kick-2",  3], ["jump-roll-heavy-kick-1",  6],
        ["jump-roll-heavy-kick-2",  4], ["jump-roll-heavy-kick-3",  6], ["jump-roll-heavy-kick-4",  6],
        ["jump-roll-heavy-kick-5", FrameDelay.FREEZE],
      ],

      [FighterState.BLOCK_STAND]: [
        ["block-stand-1",  2],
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
        ["block-crouch-1",  2],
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
        ["hit-crouch-1", FIGHTER_HURT_DELAY], ["hit-crouch-1",  4],
        ["hit-crouch-1", FrameDelay.FREEZE],
      ],

      [FighterState.HURT_CROUCH_MEDIUM]: [
        ["hit-crouch-2", FIGHTER_HURT_DELAY], ["hit-crouch-2",  4], ["hit-crouch-3",  4],
        ["hit-crouch-4", FrameDelay.FREEZE],
      ],

      [FighterState.HURT_CROUCH_HEAVY]: [
        ["hit-crouch-5", FIGHTER_HURT_DELAY], ["hit-crouch-5",  4], ["hit-crouch-6",  4],
        ["hit-crouch-7",  4],
        ["hit-crouch-8", FrameDelay.FREEZE],
      ],

      [FighterState.SWEEP_FALL]: [
        ["sweep-fall-1",  6], ["sweep-fall-2",  4], ["sweep-fall-3",  8],
        ["sweep-fall-4",  4],
        ["sweep-fall-5", FrameDelay.FREEZE],
      ],

      [FighterState.SWEEP_GROUNDED]: [
        ["sweep-grounded-1", FrameDelay.FREEZE],
      ],

      [FighterState.GETUP]: [
        ["getup-1",  8], ["getup-2",  8], ["getup-3",  8],
        ["getup-3", FrameDelay.TRANSITION],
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
        ["hit-face-1", FIGHTER_HURT_DELAY], ["hit-face-1",  3], ["hit-face-2",  4],
        ["hit-face-3",  4], ["hit-face-4",  9],
        ["hit-face-4", FrameDelay.TRANSITION],
      ],

      [FighterState.HURT_BODY_LIGHT]: [
        ["hit-stomach-1", FIGHTER_HURT_DELAY], ["hit-stomach-1",  3], ["hit-stomach-2",  8],
        ["hit-stomach-2", FrameDelay.TRANSITION],
      ],

      [FighterState.HURT_BODY_MEDIUM]: [
        ["hit-stomach-1", FIGHTER_HURT_DELAY], ["hit-stomach-1",  3], ["hit-stomach-2",  4],
        ["hit-stomach-3",  9],
        ["hit-stomach-3", FrameDelay.TRANSITION],
      ],

      [FighterState.HURT_BODY_HEAVY]: [
        ["hit-stomach-1", FIGHTER_HURT_DELAY], ["hit-stomach-1",  3], ["hit-stomach-2",  4],
        ["hit-stomach-3",  4], ["hit-stomach-4",  9],
        ["hit-stomach-4", FrameDelay.TRANSITION],
      ],

      [FighterState.HURT_AIR]: [
        ["hurt-air-1", 8 + FIGHTER_HURT_DELAY],
        ["hurt-air-2", FrameDelay.FREEZE],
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
        ["winner-pose-1",  8], ["winner-pose-2", 48], ["winner-pose-3", 12],
        ["winner-pose-4", 12],
        ["winner-pose-5", FrameDelay.FREEZE],
      ],

      [FighterState.WINNER_POSE_2]: [
        ["winner-pose-1",  8], ["winner-pose-2",  8], ["winner-pose-6",  8],
        ["winner-pose-7",  1, "chun-li-laugh"], ["winner-pose-7",  7], ["winner-pose-8",  8],
        ["winner-pose-9",  8], ["winner-pose-8",  8], ["winner-pose-6",  8],
        ["winner-pose-7",  1], ["winner-pose-7",  7], ["winner-pose-8",  8],
        ["winner-pose-9",  8], ["winner-pose-8",  8], ["winner-pose-10",  8],
        ["winner-pose-11",  8], ["winner-pose-6",  8], ["winner-pose-12",  8],
        ["winner-pose-6",  8], ["winner-pose-11",  8], ["winner-pose-6",  8],
        ["winner-pose-12",  8],
        ["winner-pose-13", FrameDelay.FREEZE],
      ],

      [FighterState.LOSER_POSE]: [
        ["loser-pose-1", FrameDelay.FREEZE],
      ],

      [FighterState.DRAW_POSE]: [
        ["loser-pose-1", FrameDelay.FREEZE],
      ],

      [FighterState.BLOCK_STAND_RELEASE]: [
        ["block-stand-2",  2], ["block-stand-1",  2], ["block-stand-1",  2],
        ["block-stand-1", FrameDelay.TRANSITION],
      ],

      [FighterState.BLOCK_CROUCH_RELEASE]: [
        ["block-crouch-2",  2], ["block-crouch-1",  2], ["block-crouch-1",  2],
        ["block-crouch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.STUN]: [
        ["stun-1", 24], ["stun-2", 16], ["stun-3", 18],
        ["stun-4", 20], ["stun-3", 18], ["stun-2", 16],
      ],

      [FighterState.ELECTROCUTED]: [
        ["electrocuted-1",  4], ["electrocuted-2",  8],
      ],

      ...BurnAnimations,

      [FighterState.THROWN_FALL]: [
        ["thrown-fall", FrameDelay.FREEZE], ["knockdown-6", FrameDelay.FREEZE],
        ["ko-impact-1",  4], ["ko-impact-1", FrameDelay.TRANSITION],
        ["ko-bounce-1", FrameDelay.FREEZE], ["thrown-3",  8],
        ["ko-grounded-1", FrameDelay.FREEZE],
      ],

      [FighterState.THROWN]: [
        ["hit-face-1",  8], ["hit-face-2",  8], ["hit-face-3",  8],
        ["knockdown-3",  8], ["hit-stomach-1",  8], ["hit-stomach-2",  8],
        ["hit-stomach-3",  8], ["hit-stomach-4",  8], ["thrown-1",  8],
        ["thrown-2",  8], ["ko-impact-1",  8], ["thrown-3",  8],
        ["sweep-fall-5",  8], ["thrown-4",  8], ["thrown-5",  8],
        ["thrown-6",  8], ["thrown-7",  8], ["thrown-8",  8],
        ["thrown-9",  8], ["thrown-10",  8], ["thrown-11",  8],
        ["thrown-12",  8], ["thrown-13",  8], ["thrown-14",  8],
        ["thrown-15",  8], ["thrown-16",  8],
        ["thrown-16", FrameDelay.TRANSITION],
      ],

      [FighterState.KNOCKDOWN]: [
        ["knockdown-1",  4], ["knockdown-2",  4], ["knockdown-3",  4],
        ["knockdown-4",  8],
        ["knockdown-5", FrameDelay.FREEZE],
      ],

      [FighterState.KNOCKDOWN_1]: [
        ["knockdown-5",  8],
        ["knockdown-5", FrameDelay.TRANSITION],
      ],

      [FighterState.KNOCKDOWN_2]: [
        ["knockdown-1",  4], ["knockdown-2",  4], ["knockdown-3",  4],
        ["knockdown-4",  8], ["knockdown-5",  8],
        ["knockdown-5", FrameDelay.TRANSITION],
      ],

      [FighterState.KNOCKDOWN_3]: [
        ["knockdown-2",  4], ["hit-face-3",  4], ["knockdown-3",  9],
        ["knockdown-3", FrameDelay.TRANSITION],
      ],

      [FighterState.KNOCKDOWN_4]: [
        ["knockdown-6",  8],
        ["knockdown-6", FrameDelay.TRANSITION],
      ],

      [FighterState.THROW]: [
        ["throw-1", 20, "chun-li-grunt"], ["throw-2",  6], ["throw-3",  4],
        ["throw-4", 30], ["throw-3",  6], ["throw-2",  4],
        ["throw-2", FrameDelay.TRANSITION],
      ],

      [FighterState.AIR_THROW]: [
        ["air-throw-1", 21, "chun-li-grunt"], ["air-throw-2",  5], ["air-throw-3",  3],
        ["air-throw-4",  1],
        ["air-throw-4", FrameDelay.TRANSITION],
      ],

      [FighterState.JUMP_DESCENT]: [
        ["jump-up-4",  8], ["jump-up-3",  4], ["jump-up-2",  5],
        ["jump-up-1", 12],
        ["jump-up-1", FrameDelay.FREEZE],
      ],

      [FighterState.FORWARD_KICK]: [
        ["forward-kick-1",  2], ["forward-kick-2",  2], ["forward-kick-3",  5],
        ["forward-kick-4",  4], ["forward-kick-5",  4], ["forward-kick-6",  4],
        ["forward-kick-7",  6], ["jump-roll-2",  8],
        ["jump-roll-2", FrameDelay.TRANSITION],
      ],

      [FighterState.FLIP_KICK]: [
        ["jump-up-1",  4], ["jump-roll-2",  4], ["jump-roll-3",  5],
        ["jump-roll-4",  6], ["flip-kick-1",  7], ["flip-kick-2",  8],
        ["flip-kick-3",  2], ["flip-kick-4",  8],
        ["flip-kick-4", FrameDelay.TRANSITION],
      ],

      [FighterState.HEAD_STOMP]: [
        ["jump-up-4",  1], ["jump-up-3",  2],
        ["head-stomp-1", FrameDelay.FREEZE],
      ],

      [FighterState.HEAD_STOMP_UP]: [
        ["jump-up-4",  2], ["jump-up-3",  2], ["head-stomp-up-1",  8],
      ],

      [FighterState.HEAD_STOMP_DIAGONAL]: [
        ["jump-up-4",  2], ["jump-up-3",  2], ["head-stomp-diagonal-1",  8],
      ],

      [FighterState.SPINNING_BIRD_KICK_START]: [
        ["spinning-bird-kick-start-6",  3], ["spinning-bird-kick-start-1",  8],
        ["spinning-bird-kick-start-2",  6], ["spinning-bird-kick-start-3",  4],
        ["spinning-bird-kick-start-4",  3], ["spinning-bird-kick-start-5",  5],
        ["spinning-bird-kick-start-4",  5], ["spinning-bird-kick-start-4",  2, 'chun-li-spinningbirdkick'],
        ["spinning-bird-kick-start-4", FrameDelay.TRANSITION],
      ],

      [FighterState.SPINNING_BIRD_KICK_LIGHT]: [
        ["spinning-bird-kick-1",  4], ["spinning-bird-kick-2",  3], ["spinning-bird-kick-3",  3],
        ["spinning-bird-kick-4",  3], ["spinning-bird-kick-5",  2], ["spinning-bird-kick-6",  2],
        ["spinning-bird-kick-7",  2], ["spinning-bird-kick-8",  2, 'light-attack'], ["spinning-bird-kick-1",  1],
        ["spinning-bird-kick-2",  1], ["spinning-bird-kick-3",  1], ["spinning-bird-kick-4",  1],
        ["spinning-bird-kick-5",  1, 'light-attack'], ["spinning-bird-kick-6",  1], ["spinning-bird-kick-7",  1],
        ["spinning-bird-kick-8",  1], ["spinning-bird-kick-1",  1], ["spinning-bird-kick-2",  1],
        ["spinning-bird-kick-3",  2], ["spinning-bird-kick-4",  1, 'light-attack'], ["spinning-bird-kick-5",  1],
        ["spinning-bird-kick-6",  1], ["spinning-bird-kick-7",  2], ["spinning-bird-kick-8",  2],
        ["spinning-bird-kick-1",  2], ["spinning-bird-kick-2",  2], ["spinning-bird-kick-3",  3],
        ["spinning-bird-kick-4",  3], ["spinning-bird-kick-5",  1],
        ["spinning-bird-kick-5", FrameDelay.TRANSITION],
      ],

      [FighterState.SPINNING_BIRD_KICK_MEDIUM]: [
        ["spinning-bird-kick-1",  4], ["spinning-bird-kick-2",  4], ["spinning-bird-kick-3",  3],
        ["spinning-bird-kick-4",  3], ["spinning-bird-kick-5",  3], ["spinning-bird-kick-6",  2],
        ["spinning-bird-kick-7",  2], ["spinning-bird-kick-8",  2, 'light-attack'], ["spinning-bird-kick-1",  2],
        ["spinning-bird-kick-2",  1], ["spinning-bird-kick-3",  1], ["spinning-bird-kick-4",  1],
        ["spinning-bird-kick-5",  1], ["spinning-bird-kick-6",  1, 'light-attack'], ["spinning-bird-kick-7",  1],
        ["spinning-bird-kick-8",  1], ["spinning-bird-kick-1",  1], ["spinning-bird-kick-2",  1],
        ["spinning-bird-kick-3",  1], ["spinning-bird-kick-4",  1], ["spinning-bird-kick-5",  1],
        ["spinning-bird-kick-6",  1, 'light-attack'], ["spinning-bird-kick-7",  1], ["spinning-bird-kick-8",  1],
        ["spinning-bird-kick-1",  1], ["spinning-bird-kick-2",  1], ["spinning-bird-kick-3",  1],
        ["spinning-bird-kick-4",  2], ["spinning-bird-kick-5",  1], ["spinning-bird-kick-6",  1],
        ["spinning-bird-kick-7",  1, 'light-attack'], ["spinning-bird-kick-8",  2], ["spinning-bird-kick-1",  2],
        ["spinning-bird-kick-2",  2], ["spinning-bird-kick-3",  3], ["spinning-bird-kick-4",  3],
        ["spinning-bird-kick-5",  3],
        ["spinning-bird-kick-5", FrameDelay.TRANSITION],
      ],

      [FighterState.SPINNING_BIRD_KICK_HEAVY]: [
        ["spinning-bird-kick-1",  5], ["spinning-bird-kick-2",  4], ["spinning-bird-kick-3",  4],
        ["spinning-bird-kick-4",  3], ["spinning-bird-kick-5",  3], ["spinning-bird-kick-6",  3],
        ["spinning-bird-kick-7",  2], ["spinning-bird-kick-8",  2, 'light-attack'], ["spinning-bird-kick-1",  2],
        ["spinning-bird-kick-2",  1], ["spinning-bird-kick-3",  1], ["spinning-bird-kick-4",  1],
        ["spinning-bird-kick-5",  1], ["spinning-bird-kick-6",  1], ["spinning-bird-kick-7",  1, 'light-attack'],
        ["spinning-bird-kick-8",  1], ["spinning-bird-kick-1",  1], ["spinning-bird-kick-2",  1],
        ["spinning-bird-kick-3",  1], ["spinning-bird-kick-4",  1], ["spinning-bird-kick-5",  1],
        ["spinning-bird-kick-6",  1], ["spinning-bird-kick-7",  1, 'light-attack'], ["spinning-bird-kick-8",  1],
        ["spinning-bird-kick-1",  1], ["spinning-bird-kick-2",  1], ["spinning-bird-kick-3",  1],
        ["spinning-bird-kick-4",  1], ["spinning-bird-kick-5",  1], ["spinning-bird-kick-6",  1],
        ["spinning-bird-kick-7",  1, 'light-attack'], ["spinning-bird-kick-8",  1], ["spinning-bird-kick-1",  1],
        ["spinning-bird-kick-2",  1], ["spinning-bird-kick-3",  1], ["spinning-bird-kick-4",  1],
        ["spinning-bird-kick-5",  1], ["spinning-bird-kick-6",  1], ["spinning-bird-kick-7",  1, 'light-attack'],
        ["spinning-bird-kick-8",  1], ["spinning-bird-kick-1",  1], ["spinning-bird-kick-2",  1],
        ["spinning-bird-kick-3",  1], ["spinning-bird-kick-4",  1], ["spinning-bird-kick-5",  1],
        ["spinning-bird-kick-6",  1], ["spinning-bird-kick-7",  1, 'light-attack'], ["spinning-bird-kick-8",  1],
        ["spinning-bird-kick-1",  1], ["spinning-bird-kick-2",  1], ["spinning-bird-kick-3",  1],
        ["spinning-bird-kick-4",  2], ["spinning-bird-kick-5",  1], ["spinning-bird-kick-6",  1],
        ["spinning-bird-kick-7",  2], ["spinning-bird-kick-8",  2, 'light-attack'], ["spinning-bird-kick-1",  2],
        ["spinning-bird-kick-2",  3], ["spinning-bird-kick-3",  3], ["spinning-bird-kick-4",  3],
        ["spinning-bird-kick-5",  1],
        ["spinning-bird-kick-5", FrameDelay.TRANSITION],
      ],

      [FighterState.SPINNING_BIRD_KICK_END]: [
        ["spinning-bird-kick-end-1",  5], ["spinning-bird-kick-end-2",  5], ["spinning-bird-kick-end-1",  3],
        ["spinning-bird-kick-end-3",  4], ["spinning-bird-kick-end-4",  5], ["spinning-bird-kick-end-5",  6],
        ["spinning-bird-kick-end-6",  1, 'land'],
        ["spinning-bird-kick-end-6", FrameDelay.TRANSITION],
      ],

      [FighterState.WALL_JUMP]: [
        ["wall-jump-1",  6],
        ["wall-jump-1", FrameDelay.TRANSITION],
      ],

      [FighterState.LIGHTNING_KICK_LIGHT]: [
        ["lightning-kick-1",  7], ["lightning-kick-2",  8], ["lightning-kick-3",  4],
        ["lightning-kick-4",  4], ["lightning-kick-5",  4], ["lightning-kick-6",  4],
        ["lightning-kick-7",  4], ["lightning-kick-8",  4], ["lightning-kick-9",  4],
        ["lightning-kick-6",  4, 'chun-li-grunt'],
      ],

      [FighterState.LIGHTNING_KICK_MEDIUM]: [
        ["lightning-kick-1",  7], ["lightning-kick-2",  8], ["lightning-kick-3",  2],
        ["lightning-kick-4",  2], ["lightning-kick-5",  2], ["lightning-kick-6",  2],
        ["lightning-kick-7",  2], ["lightning-kick-8",  2], ["lightning-kick-9",  2],
        ["lightning-kick-6",  2, 'chun-li-grunt'],
      ],

      [FighterState.LIGHTNING_KICK_HEAVY]: [
        ["lightning-kick-1",  7], ["lightning-kick-2",  8], ["lightning-kick-3",  1],
        ["lightning-kick-4",  1], ["lightning-kick-5",  1], ["lightning-kick-6",  1],
        ["lightning-kick-7",  1], ["lightning-kick-8",  1, 'chun-li-grunt'], ["lightning-kick-9",  1],
        ["lightning-kick-6",  1],
      ],

      [FighterState.LIGHTNING_KICK_END]: [
        ["lightning-kick-end-1",  8], ["lightning-kick-end-2",  8], ["lightning-kick-end-2",  1],
        ["lightning-kick-end-2", FrameDelay.TRANSITION],
      ],
    };

    this.holdAttackFrame = true;

    this.states[FighterState.LIGHT_PUNCH].closeAttack  = { range: 20, animation: FighterState.LIGHT_PUNCH_CLOSE };
    this.states[FighterState.MEDIUM_PUNCH].closeAttack = { range: 35, animation: FighterState.MEDIUM_PUNCH_CLOSE };
    this.states[FighterState.HEAVY_PUNCH].closeAttack  = { range: 40, animation: FighterState.HEAVY_PUNCH_CLOSE };
    this.states[FighterState.LIGHT_KICK].closeAttack   = { range: 35, animation: FighterState.LIGHT_KICK_CLOSE };
    this.states[FighterState.MEDIUM_KICK].closeAttack  = { range: 40, animation: FighterState.MEDIUM_KICK_CLOSE };
    this.states[FighterState.HEAVY_KICK].closeAttack   = { range: 40, animation: FighterState.HEAVY_KICK_CLOSE };

    this.states[FighterState.JUMP_UP_MEDIUM_KICK].directionalAttack = {
      isPressed: control.isDown,
      animation: FighterState.HEAD_STOMP,
    };

    this.states[FighterState.JUMP_DIAGONAL_MEDIUM_KICK].directionalAttack = this.states[FighterState.JUMP_UP_MEDIUM_KICK].directionalAttack;

    this.states[FighterState.WALL_JUMP] = {
      init:   this.handleWallJumpInit.bind(this),
      update: this.handleWallJumpState.bind(this),
      validFrom: [FighterState.JUMP_FORWARD, FighterState.JUMP_BACKWARD],
    };

    this.states[FighterState.JUMP_FORWARD].validFrom.push(FighterState.WALL_JUMP);

    this.states[FighterState.JUMP_DESCENT] = {
      init:   this.handleJumpDescentInit.bind(this),
      update: this.handleJumpState.bind(this),
      validFrom: [FighterState.JUMP_UP_MEDIUM_KICK, FighterState.JUMP_DIAGONAL_MEDIUM_KICK],
    };

    this.animationHitSounds = {
      [FighterState.SPINNING_BIRD_KICK_LIGHT]:  this.hitStrengthSounds[FighterAttackStrength.LIGHT][FighterAttackType.KICK],
      [FighterState.SPINNING_BIRD_KICK_MEDIUM]: this.hitStrengthSounds[FighterAttackStrength.MEDIUM][FighterAttackType.KICK],
    };

    this.addSpecialMove(SpecialMove.SPINNING_BIRD_KICK, {
      motion: SpecialMoveMotion.CHARGE_DOWN, attackType: FighterAttackType.KICK, charge: 61, holdUp: true,
      update: this.handleSpinningKickState,
      damage: [30, 30, 34], followUp: [30, 30, 30], score: 500, blockDelay: 28,
      start: FighterState.SPINNING_BIRD_KICK_START, end: FighterState.SPINNING_BIRD_KICK_END,
      spin: { start: 35, rise: 11, y: 3.625, x: [3.5, 3.5, 3.5], landing: [80, 92, 119], stop: [86, 98, 125] },
    });

    this.addSpecialMove(SpecialMove.LIGHTNING_KICK, {
      motion: SpecialMoveMotion.RAPID, attackType: FighterAttackType.KICK, presses: 10,
      update: this.handleRapidAttackState,
      hitSound: this.hitStrengthSounds[FighterAttackStrength.HEAVY][FighterAttackType.PUNCH],
      damage: [30, 30, 30], score: 500, duration: [40, 32, 24], loop: 2,
      end: FighterState.LIGHTNING_KICK_END,
    });

    this.throwMoves = {
      [FighterState.THROW]: {
        box: ThrowBox.GROUND_LONG, range: 34, release: 30, damage: 38, score: 1000,
        velocity: { x: 7, y: -1 }, gravity: 88 / 256 * FPS * FPS,
        bounce: { x: 5.5, y: -1.5 }, slide: 1.5,
        poses: {
          Blanka:  [[2, -27, -8, -1], [2, -8, 0, -1], [10, 30, 0, -1]],
          Dhalsim: [[1, 0, -4, -1], [2, -4, 4, -1], [8, -17, 0, -1]],
          EHonda:  [[2, -48, -8, -1], [6, -24, -4, -1], [7, 8, -20, -1]],
          Guile:   [[1, -28, 0, -1], [1, -18, 2, -1], [9, 50, -3, -1]],
          Ken:     [[2, -35, -15, -1], [3, -19, -12, -1], [8, 40, -10, -1]],
          Ryu:     [[2, -35, -15, -1], [3, -19, -12, -1], [8, 40, -10, -1]],
          Zangief: [[1, -32, 6, -1], [10, -10, -10, -1], [10, 28, 14, -1]],
        },
      },

      [FighterState.AIR_THROW]: {
        box: ThrowBox.AIR, minHeight: 48, landDelay: 0, landing: 7, reverseOnDown: true, release: 30, damage: 42, score: 1000,
        velocity: { x: 3.5, y: 6 }, gravity: 128 / 256 * FPS * FPS,
        bounce: { x: 2.5, y: -4 },
        poses: {
          Blanka:  [[2, -27, -8, -1], [2, -8, 0, -1], [10, 30, 0, -1], [10, 60, 20, -1]],
          Dhalsim: [[1, 0, -4, -1], [2, -4, 4, -1], [8, -17, 0, -1], [9, 22, -2, -1]],
          EHonda:  [[2, -48, -8, -1], [6, -24, -4, -1], [7, 8, -20, -1], [7, 52, 0, -1]],
          Guile:   [[1, -28, 0, -1], [1, -18, 2, -1], [9, 50, -3, -1], [9, 65, 6, -1]],
          Ken:     [[2, -35, -15, -1], [3, -19, -12, -1], [8, 40, -10, -1], [9, 78, 1, -1]],
          Ryu:     [[2, -35, -15, -1], [3, -19, -12, -1], [8, 40, -10, -1], [9, 78, 1, -1]],
          Zangief: [[1, -32, 6, -1], [10, -10, -10, -1], [10, 28, 14, -1], [10, 68, 27, -1]],
        },
      },
    };

    this.states[FighterState.MEDIUM_PUNCH].throw               = FighterState.THROW;
    this.states[FighterState.HEAVY_PUNCH].throw                = FighterState.THROW;
    this.states[FighterState.JUMP_UP_MEDIUM_PUNCH].throw       = FighterState.AIR_THROW;
    this.states[FighterState.JUMP_DIAGONAL_MEDIUM_PUNCH].throw = FighterState.AIR_THROW;
    this.states[FighterState.JUMP_UP_HEAVY_PUNCH].throw        = FighterState.AIR_THROW;
    this.states[FighterState.JUMP_DIAGONAL_HEAVY_PUNCH].throw  = FighterState.AIR_THROW;
    this.states[FighterState.JUMP_UP_MEDIUM_PUNCH].throwBox = ThrowBox.AIR_LONG;
    this.states[FighterState.JUMP_DIAGONAL_MEDIUM_PUNCH].throwBox = ThrowBox.AIR_LONG;

    this.initialVelocity = {
      x: {
        [FighterState.WALK_FORWARD]:   240,
        [FighterState.WALK_BACKWARD]: -180,
        [FighterState.JUMP_FORWARD]:   1056 / 256 * FPS,
        [FighterState.JUMP_BACKWARD]: -1088 / 256 * FPS,
      },
      jump: {
        [FighterState.JUMP_UP]:       -2608 / 256 * FPS,
        [FighterState.JUMP_FORWARD]:  -2560 / 256 * FPS,
        [FighterState.JUMP_BACKWARD]: -2640 / 256 * FPS,
      },
    };

    this.gravity          = 112 / 256 * FPS * FPS;
    this.jumpAcceleration =   5 / 256 * FPS * FPS;
  }

  handleJumpInit(time) {
    super.handleJumpInit(time);
    this.rebounding = false;
  }

  handleWallJumpInit() {
    this.resetVelocities();
  }

  handleWallJumpState(time) {
    if (!this.isAnimationCompleted()) return;

    this.direction *= -1;
    this.changeState(FighterState.JUMP_FORWARD, time);
    this.velocity = { x: 4 * FPS, y: -6 * FPS };
    this.rebounding = true;
  }

  handleJumpState(time, context, camera) {
    if (!this.rebounding && this.velocity.x !== 0 && camera) {
      const x = this.position.x - camera.position.x;
      const y = this.position.y + (this.velocity.y + this.gravity * time.secondsPassed) * time.secondsPassed;
      const leftWall = x <= this.boxes.push.width && control.isRight(this.playerId);
      const rightWall = x >= SCREEN_WIDTH - this.boxes.push.width && control.isLeft(this.playerId);

      if (y <= STAGE_FLOOR - 64 && (leftWall || rightWall)) {
        this.position.y = y;
        this.direction = leftWall ? -1 : 1;
        this.changeState(FighterState.WALL_JUMP, time);
        return;
      }
    }

    super.handleJumpState(time);
  }

  handleJumpDescentInit() {
    this.jumpState = FighterState.JUMP_DESCENT;
    this.velocity = { x: this.velocity.x < 0 ? -4 * FPS : 4 * FPS, y: -6 * FPS };
    this.rebounding = true;
  }

  handleJumpAttackState(time, context, camera) {
    if (!camera || this.currentAnimation !== FighterState.HEAD_STOMP || !this.attackStruck) {
      super.handleJumpAttackState(time);
      return;
    }

    const x = this.position.x - camera.position.x;
    this.changeState(FighterState.JUMP_DESCENT, time);
    if (x < 96) this.velocity.x = this.direction * 4 * FPS;
    if (x > SCREEN_WIDTH - 96) this.velocity.x = -this.direction * 4 * FPS;
    this.handleJumpAttackControls(time);
  }

  updateJumpVelocity(time) {
    if (!this.rebounding) {
      super.updateJumpVelocity(time);
      return;
    }

    this.velocity.y += 72 / 256 * FPS * FPS * time.secondsPassed;
    this.velocity.x -= Math.sign(this.velocity.x) * this.jumpAcceleration * time.secondsPassed;
  }

  handleWinnerPoseInit(time) {
    super.handleWinnerPoseInit(time);
    this.direction *= -1;
  }
}
