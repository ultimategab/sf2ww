import { FIGHTER_HURT_DELAY, FighterState, FighterAttackType, FighterAttackReaction, FighterAttackStrength, FrameDelay, BurnAnimations, HurtBox, PushBox, ThrowBox, SpecialMove, SpecialMoveMotion } from '../../constants/fighter.js';
import { Fighter } from './Fighter.js';
import { FPS } from '../../constants/game.js';

export class Guile extends Fighter {
  constructor(playerId, onAttackHit) {
    super(playerId, onAttackHit);
    this.image = document.querySelector('img[alt=\'guile\']');

    this.frames = new Map([
      ["idle-1",                      [[[ 386,   51,   76,   90], [ 31,  87], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["idle-2",                      [[[ 484,   52,   76,   89], [ 31,  86], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["idle-3",                      [[[  96,   51,   75,   90], [ 31,  87], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["idle-4",                      [[[ 193,   51,   74,   90], [ 31,  87], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["idle-5",                      [[[ 289,   51,   75,   90], [ 31,  87], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["idle-6",                      [[[ 386,   51,   76,   90], [ 31,  87], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],

      ["forwards-1",                  [[[ 716,   50,   84,   91], [ 42,  88], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["forwards-2",                  [[[ 822,   50,   68,   91], [ 25,  90], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["forwards-3",                  [[[ 912,   49,   59,   92], [ 16,  93], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["forwards-4",                  [[[ 993,   48,   58,   93], [ 16,  92], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["forwards-5",                  [[[1073,   51,   60,   90], [ 15,  87], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],

      ["backwards-1",                 [[[1289,   46,   70,   95], [ 25,  92], 27], PushBox.Guile.IDLE, HurtBox.Guile.BACKWARD]],
      ["backwards-2",                 [[[1381,   40,   66,  101], [ 23, 100], 27], PushBox.Guile.IDLE, HurtBox.Guile.BACKWARD]],
      ["backwards-3",                 [[[1469,   41,   66,  100], [ 23, 101], 27], PushBox.Guile.IDLE, HurtBox.Guile.BACKWARD]],
      ["backwards-4",                 [[[1557,   42,   68,   99], [ 25,  98], 27], PushBox.Guile.IDLE, HurtBox.Guile.BACKWARD]],
      ["backwards-5",                 [[[1647,   45,   85,   96], [ 42,  93], 27], PushBox.Guile.IDLE, HurtBox.Guile.BACKWARD]],

      ["jump-up-1",                   [[[1272,  193,   67,  107], [ 23, 104], 25], PushBox.Guile.JUMP, HurtBox.Guile.JUMP]],
      ["jump-up-2",                   [[[1361,  210,   65,   90], [ 22,  98], 25], PushBox.Guile.JUMP, HurtBox.Guile.JUMP]],
      ["jump-up-3",                   [[[1448,  222,   57,   78], [ 17,  90], 25], PushBox.Guile.JUMP, HurtBox.Guile.JUMP]],
      ["jump-up-4",                   [[[1527,  234,   51,   66], [ 14,  90], 25], PushBox.Guile.JUMP, HurtBox.Guile.JUMP]],

      ["jump-forward-1",              [[[1887,  194,   78,  106], [ 27, 103], 25], PushBox.Guile.JUMP, [[  28,  -93,   26,   20], [   4,  -89,   30,   30], [ -20,  -75,   34,   36]]]],
      ["jump-forward-2",              [[[1987,  240,   88,   60], [ 37, 100], 25], PushBox.Guile.JUMP, [[  30,  -81,   26,   20], [   0,  -88,   32,   34], [ -21,  -91,   22,   34]]]],
      ["jump-forward-3",              [[[2097,  242,   81,   58], [ 29, 100], 25], PushBox.Guile.JUMP, [[  17,  -65,   26,   20], [  -3,  -81,   38,   20], [ -12,  -91,   34,   16]]]],
      ["jump-forward-4",              [[[2200,  227,   75,   73], [ 30, 114], 25], PushBox.Guile.JUMP, [[ -13,  -60,   26,   20], [ -13,  -79,   38,   20], [ -13,  -92,   38,   16]]]],
      ["jump-forward-5",              [[[2297,  245,   88,   55], [ 39,  98], 25], PushBox.Guile.JUMP, [[ -32,  -65,   26,   20], [ -20,  -79,   32,   24], [   5,  -89,   20,   28]]]],
      ["jump-forward-6",              [[[2407,  240,   83,   60], [ 42, 100], 25], PushBox.Guile.JUMP, [[ -41,  -94,   26,   20], [ -23,  -89,   32,   24], [  -4,  -75,   22,   28]]]],
      ["jump-forward-7",              [[[2512,  194,   78,  106], [ 45, 103], 25], PushBox.Guile.JUMP, [[ -47,  -91,   26,   20], [ -32,  -83,   34,   26], [  -7,  -76,   24,   34]]]],

      ["jump-backward-1",             [[[2512,  194,   78,  106], [ 45, 103], 25], PushBox.Guile.JUMP, [[ -47,  -91,   26,   20], [ -32,  -83,   34,   26], [  -7,  -76,   24,   34]]]],
      ["jump-backward-2",             [[[2407,  240,   83,   60], [ 42, 100], 25], PushBox.Guile.JUMP, [[ -41,  -94,   26,   20], [ -23,  -89,   32,   24], [  -4,  -75,   22,   28]]]],
      ["jump-backward-3",             [[[2297,  245,   88,   55], [ 39,  98], 25], PushBox.Guile.JUMP, [[ -32,  -65,   26,   20], [ -20,  -79,   32,   24], [   5,  -89,   20,   28]]]],
      ["jump-backward-4",             [[[2200,  227,   75,   73], [ 30, 114], 25], PushBox.Guile.JUMP, [[ -13,  -60,   26,   20], [ -13,  -79,   38,   20], [ -13,  -92,   38,   16]]]],
      ["jump-backward-5",             [[[2097,  242,   81,   58], [ 29, 100], 25], PushBox.Guile.JUMP, [[  17,  -65,   26,   20], [  -3,  -81,   38,   20], [ -12,  -91,   34,   16]]]],
      ["jump-backward-6",             [[[1987,  240,   88,   60], [ 37, 100], 25], PushBox.Guile.JUMP, [[  30,  -81,   26,   20], [   0,  -88,   32,   34], [ -21,  -91,   22,   34]]]],
      ["jump-backward-7",             [[[1887,  194,   78,  106], [ 27, 103], 25], PushBox.Guile.JUMP, [[  28,  -93,   26,   20], [   4,  -89,   30,   30], [ -20,  -75,   34,   36]]]],

      ["jump-land-1",                 [[[2389,   60,   73,   81], [ 31,  77], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],

      ["crouch-1",                    [[[2389,   60,   73,   81], [ 31,  77], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["crouch-2",                    [[[2484,   76,   73,   65], [ 31,  62], 27], PushBox.Guile.CROUCH, HurtBox.Guile.CROUCH]],
      ["crouch-3",                    [[[2579,   78,   68,   63], [ 27,  58], 27], PushBox.Guile.CROUCH, HurtBox.Guile.CROUCH]],

      ["idle-turn-1",                 [[[2065,   51,   71,   90], [ 31,  87], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["idle-turn-2",                 [[[1975,   51,   68,   90], [ 38,  87], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["idle-turn-3",                 [[[1888,   50,   65,   91], [ 34,  88], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],

      ["crouch-turn-1",               [[[ 807,  238,   63,   62], [ 30,  59], 27], PushBox.Guile.CROUCH, HurtBox.Guile.CROUCH]],
      ["crouch-turn-2",               [[[ 715,  238,   70,   62], [ 37,  58], 27], PushBox.Guile.CROUCH, HurtBox.Guile.CROUCH]],
      ["crouch-turn-3",               [[[ 626,  237,   67,   63], [ 40,  58], 27], PushBox.Guile.CROUCH, HurtBox.Guile.CROUCH]],
      ["crouch-turn-4",               [[[ 892,  238,   71,   62], [ 31,  59], 27], PushBox.Guile.CROUCH, HurtBox.Guile.CROUCH]],

      ["light-punch-1",               [[[ 483,  532,   71,   91], [ 23,  88], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["light-punch-2",               [[[ 142,  538,  132,   85], [ 36,  82], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE, [  20,  -79,   76,   10]]],
      ["light-punch-3",               [[[ 296,  531,   80,   92], [ 34,  89], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["light-punch-4",               [[[  47,  531,   73,   92], [ 33,  89], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],

      ["light-punch-close-1",         [[[ 576,  532,  102,   91], [ 23,  88], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE, [  30,  -81,   50,   18]]],
      ["light-punch-close-2",         [[[ 700,  532,   79,   91], [ 23,  88], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],

      ["medium-punch-1",              [[[ 886,  545,   98,   78], [ 17,  75], 27], PushBox.Guile.IDLE, [[  22,  -85,   26,   20], [  16,  -67,   32,   28], [  -8,  -39,   70,   42]]]],
      ["medium-punch-2",              [[[1006,  541,   93,   82], [ 18,  79], 27], PushBox.Guile.IDLE, [[  22,  -85,   26,   20], [  16,  -67,   32,   28], [  -8,  -39,   70,   42]], [  30,  -80,   60,   12]]],
      ["medium-punch-3",              [[[1121,  510,   93,  113], [ 18, 110], 27], PushBox.Guile.IDLE, [[  22,  -85,   26,   20], [  16,  -67,   32,   28], [  -8,  -39,   70,   42]]]],
      ["medium-punch-4",              [[[1236,  527,   93,   96], [ 18,  93], 27], PushBox.Guile.IDLE, [[  22,  -85,   26,   20], [  16,  -67,   32,   28], [  -8,  -39,   70,   42]]]],
      ["medium-punch-5",              [[[1006,  541,   93,   82], [ 18,  79], 27], PushBox.Guile.IDLE, [[  22,  -85,   26,   20], [  16,  -67,   32,   28], [  -8,  -39,   70,   42]]]],
      ["medium-punch-6",              [[[1073,   51,   60,   90], [ 15,  87], 27], PushBox.Guile.IDLE, [[   2,  -90,   26,   20], [ -14,  -74,   36,   34], [  -8,  -39,   70,   42]]]],

      ["medium-punch-close-1",        [[[1518,  527,   79,   96], [ 31,  93], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["medium-punch-close-2",        [[[1619,  531,  100,   92], [ 31,  89], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE, [   9,  -81,   62,   18]]],
      ["medium-punch-close-3",        [[[1741,  533,   79,   90], [ 36,  87], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["medium-punch-close-4",        [[[1842,  518,   54,  105], [ 22, 102], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["medium-punch-close-5",        [[[1918,  528,   62,   95], [ 24,  91], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["medium-punch-close-6",        [[[2002,  524,   58,   99], [ 25,  95], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],

      ["heavy-punch-1",               [[[2247,  526,   60,   97], [ 21,  93], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["heavy-punch-2",               [[[2329,  526,   52,   97], [ -7,  93], 27], PushBox.Guile.IDLE, [[  22,  -85,   26,   20], [  16,  -67,   32,   28], [  -8,  -39,   70,   42]]]],
      ["heavy-punch-3",               [[[2403,  528,  113,   95], [-20,  92], 27], PushBox.Guile.IDLE, [[  28,  -90,   86,   38], [  16,  -67,   32,   28], [  -8,  -39,   70,   42]], [  70,  -85,   62,   14]]],
      ["heavy-punch-4",               [[[2538,  533,   56,   90], [-13,  87], 27], PushBox.Guile.IDLE, [[  22,  -85,   26,   20], [  16,  -67,   32,   28], [  -8,  -39,   70,   42]]]],

      ["heavy-punch-close-1",         [[[ 140,  709,   85,   90], [ 26,  85], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["heavy-punch-close-2",         [[[ 247,  698,   93,  101], [ 26,  98], 27], PushBox.Guile.IDLE, [[  -4,  -91,   52,   28], [ -14,  -74,   36,   34], [ -14,  -41,   36,   42]], [  27,  -85,   60,   24]]],
      ["heavy-punch-close-3",         [[[ 362,  675,   58,  124], [ 19, 121], 27], PushBox.Guile.IDLE, [[  -2, -115,   36,   40], [ -14,  -74,   36,   34], [ -14,  -41,   36,   42]]]],
      ["heavy-punch-close-4",         [[[ 442,  695,   78,  104], [ 27, 101], 27], PushBox.Guile.IDLE, [[  -4,  -91,   52,   28], [ -14,  -74,   36,   34], [ -14,  -41,   36,   42]]]],
      ["heavy-punch-close-5",         [[[ 247,  698,   93,  101], [ 26,  98], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],

      ["light-kick-1",                [[[ 720,  706,   61,   93], [ 25,  90], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["light-kick-2",                [[[ 803,  706,   77,   93], [ 26,  90], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["light-kick-3",                [[[ 902,  706,  119,   93], [ 20,  90], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE, [  10,  -52,   76,   24]]],

      ["medium-kick-1",               [[[1301,  700,   68,   99], [ 35, 104], 25], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["medium-kick-2",               [[[1391,  702,   68,   97], [ 45, 111], 25], PushBox.Guile.JUMP, [[ -16, -115,   26,   20], [ -24,  -99,   42,   30], [ -24,  -74,   42,   18]]]],
      ["medium-kick-3",               [[[1481,  710,   73,   89], [ 42, 115], 25], PushBox.Guile.JUMP, [[ -16, -115,   26,   20], [ -24,  -99,   42,   30], [ -24,  -74,   42,   18]]]],
      ["medium-kick-4",               [[[1576,  726,  141,   73], [ 42, 119], 25], PushBox.Guile.JUMP, [[ -16, -115,   26,   20], [ -24,  -99,   42,   30], [ -24,  -74,   42,   18]], [  20,  -86,   80,   20]]],
      ["medium-kick-5",               [[[1739,  718,   61,   81], [ 21, 112], 25], PushBox.Guile.JUMP, [[ -16, -115,   26,   20], [ -24,  -99,   42,   30], [ -24,  -74,   42,   18]]]],
      ["medium-kick-6",               [[[1822,  710,   57,   89], [ 10,  86], 25], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["medium-kick-7",               [[[2484,   76,   73,   65], [ 31,  62], 27], PushBox.Guile.CROUCH, HurtBox.Guile.CROUCH]],

      ["medium-kick-close-1",         [[[2359,  714,   57,   85], [ 16,  87], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["medium-kick-close-2",         [[[2438,  695,   56,  104], [ 15, 106], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["medium-kick-close-3",         [[[2516,  684,   90,  115], [ 28, 117], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE, [  14, -115,   58,   56]]],

      ["heavy-kick-1",                [[[  94,  888,   60,   98], [ 23,  95], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["heavy-kick-2",                [[[ 176,  886,   68,  100], [  8,  96], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["heavy-kick-3",                [[[ 266,  886,  103,  100], [ 11,  97], 27], PushBox.Guile.IDLE, [[  -3,  -92,   60,   36], [ -14,  -74,   36,   34], [ -14,  -41,   36,   42]], [  21, -102,   84,   26]]],
      ["heavy-kick-4",                [[[ 391,  878,   76,  108], [ 14, 105], 27], PushBox.Guile.IDLE, [[  -4,  -99,   82,   30], [ -14,  -74,   36,   34], [ -14,  -41,   36,   42]]]],
      ["heavy-kick-5",                [[[ 489,  887,   80,   99], [ 22,  95], 27], PushBox.Guile.IDLE, [[  -4,  -99,   82,   30], [ -14,  -74,   36,   34], [ -14,  -41,   36,   42]]]],
      ["heavy-kick-6",                [[[ 591,  884,   72,  102], [ 27, 100], 27], PushBox.Guile.IDLE, [[  -3,  -92,   60,   36], [ -14,  -74,   36,   34], [ -14,  -41,   36,   42]]]],
      ["heavy-kick-7",                [[[ 591,  884,   72,  102], [ 27, 100], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],

      ["heavy-kick-close-1",          [[[ 817,  888,   78,   98], [ 54,  95], 27], PushBox.Guile.IDLE, [[ -47,  -94,   30,   26], [ -14,  -74,   36,   34], [ -14,  -41,   36,   42]]]],
      ["heavy-kick-close-2",          [[[ 917,  890,   87,   96], [ 46,  93], 27], PushBox.Guile.IDLE, [[ -47,  -94,   30,   26], [ -14,  -74,   36,   34], [ -14,  -41,   36,   42]]]],
      ["heavy-kick-close-3",          [[[1026,  891,  142,   95], [ 66,  92], 27], PushBox.Guile.IDLE, [[ -47,  -94,   30,   26], [ -14,  -74,   36,   34], [ -14,  -41,   36,   42]], [   8,  -92,   68,   32]]],

      ["crouch-light-punch-1",        [[[1322,  923,   71,   63], [ 27,  58], 27], PushBox.Guile.CROUCH, HurtBox.Guile.CROUCH]],
      ["crouch-light-punch-2",        [[[1415,  923,  101,   63], [ 27,  58], 27], PushBox.Guile.CROUCH, HurtBox.Guile.CROUCH, [  26,  -52,   50,   20]]],
      ["crouch-light-punch-3",        [[[1538,  923,   94,   63], [ 27,  58], 27], PushBox.Guile.CROUCH, HurtBox.Guile.CROUCH]],

      ["crouch-medium-punch-1",       [[[1786,  926,   89,   60], [ 28,  55], 27], PushBox.Guile.CROUCH, HurtBox.Guile.CROUCH]],
      ["crouch-medium-punch-2",       [[[1897,  927,  103,   59], [ 28,  54], 27], PushBox.Guile.CROUCH, HurtBox.Guile.CROUCH, [  27,  -47,   50,   20]]],
      ["crouch-medium-punch-3",       [[[2022,  927,   93,   59], [ 28,  54], 27], PushBox.Guile.CROUCH, HurtBox.Guile.CROUCH]],

      ["crouch-heavy-punch-1",        [[[2269,  916,   78,   70], [ 27,  65], 27], PushBox.Guile.CROUCH, HurtBox.Guile.CROUCH]],
      ["crouch-heavy-punch-2",        [[[2369,  906,   80,   80], [ 27,  76], 27], PushBox.Guile.CROUCH, HurtBox.Guile.CROUCH]],
      ["crouch-heavy-punch-3",        [[[2471,  891,   99,   95], [ 26,  91], 27], PushBox.Guile.CROUCH, [[  15, -104,   54,   70], [   6,  -80,   38,   38], [ -15,  -44,   62,   46]], [  21,  -83,   54,   24]]],
      ["crouch-heavy-punch-4",        [[[2592,  851,   61,  135], [ 13, 131], 27], PushBox.Guile.CROUCH, [[  15, -104,   54,   70], [   6,  -80,   38,   38], [ -15,  -44,   62,   46]], [  22, -111,   40,   42]]],
      ["crouch-heavy-punch-5",        [[[2471,  891,   99,   95], [ 26,  91], 27], PushBox.Guile.CROUCH, [[  15, -104,   54,   70], [   6,  -80,   38,   38], [ -15,  -44,   62,   46]]]],
      ["crouch-heavy-punch-6",        [[[2471,  891,   99,   95], [ 26,  91], 27], PushBox.Guile.CROUCH, [[  15, -100,   26,   20], [   6,  -80,   38,   38], [ -15,  -44,   62,   46]]]],

      ["crouch-light-kick-1",         [[[ 107, 1044,   59,   60], [ 16,  57], 27], PushBox.Guile.CROUCH, HurtBox.Guile.CROUCH]],
      ["crouch-light-kick-2",         [[[ 188, 1048,   97,   56], [ 23,  54], 27], PushBox.Guile.CROUCH, HurtBox.Guile.CROUCH]],
      ["crouch-light-kick-3",         [[[ 307, 1048,  143,   56], [ 27,  54], 27], PushBox.Guile.CROUCH, [[  -1,  -59,   26,   20], [ -15,  -45,   40,   22], [  -1,  -29,  102,   30]], [   5,  -26,   88,   26]]],

      ["crouch-medium-kick-1",        [[[ 617, 1047,   56,   57], [ 20,  57], 27], PushBox.Guile.CROUCH, HurtBox.Guile.CROUCH]],
      ["crouch-medium-kick-2",        [[[ 695, 1044,  100,   60], [ 22,  62], 27], PushBox.Guile.CROUCH, HurtBox.Guile.CROUCH]],
      ["crouch-medium-kick-3",        [[[ 817, 1038,  148,   66], [ 19,  59], 27], PushBox.Guile.CROUCH, [[  -1,  -59,   26,   20], [ -15,  -45,   40,   22], [  -1,  -29,  102,   30]], [  13,  -26,  116,   26]]],
      ["crouch-medium-kick-4",        [[[ 987, 1041,  107,   63], [ 22,  65], 27], PushBox.Guile.CROUCH, [[  -1,  -59,   26,   20], [ -15,  -45,   40,   22], [  -1,  -29,  102,   30]]]],
      ["crouch-medium-kick-5",        [[[1116, 1043,   90,   61], [ 13,  63], 27], PushBox.Guile.CROUCH, HurtBox.Guile.CROUCH]],

      ["crouch-heavy-kick-1",         [[[ 307, 1048,  143,   56], [ 27,  54], 27], PushBox.Guile.CROUCH, [[  -1,  -59,   26,   20], [ -15,  -45,   40,   22], [  -1,  -29,  102,   30]], [  -1,  -26,  106,   26], FighterAttackReaction.SWEEP]],
      ["crouch-heavy-kick-2",         [[[1738, 1048,  110,   56], [ 19,  54], 27], PushBox.Guile.CROUCH, [[  -1,  -59,   26,   20], [ -15,  -45,   40,   22], [  -1,  -29,  102,   30]]]],
      ["crouch-heavy-kick-3",         [[[1870, 1047,   78,   57], [ 20,  55], 27], PushBox.Guile.CROUCH, HurtBox.Guile.CROUCH]],
      ["crouch-heavy-kick-4",         [[[1970, 1045,   56,   59], [ 20,  57], 27], PushBox.Guile.CROUCH, HurtBox.Guile.CROUCH]],
      ["crouch-heavy-kick-5",         [[[ 817, 1038,  148,   66], [ 19,  59], 27], PushBox.Guile.CROUCH, [[  -1,  -59,   26,   20], [ -15,  -45,   40,   22], [  -1,  -29,  102,   30]], [   6,  -26,  134,   26], FighterAttackReaction.SWEEP]],

      ["jump-up-light-punch-1",       [[[ 113, 1156,   59,  112], [ 16, 106], 25], PushBox.Guile.JUMP, HurtBox.Guile.JUMP]],
      ["jump-up-light-punch-2",       [[[ 194, 1190,   58,   78], [ 10,  94], 25], PushBox.Guile.JUMP, HurtBox.Guile.JUMP]],
      ["jump-up-light-punch-3",       [[[ 274, 1193,   89,   75], [  9,  96], 25], PushBox.Guile.JUMP, HurtBox.Guile.JUMP, [  28,  -80,   44,   36], FighterAttackReaction.JUMP]],

      ["jump-up-medium-punch-1",      [[[ 274, 1193,   89,   75], [  9,  96], 25], PushBox.Guile.JUMP, HurtBox.Guile.JUMP, [  36,  -71,   44,   36], FighterAttackReaction.JUMP]],
      ["jump-up-medium-punch-2",      [[[1361,  210,   65,   90], [ 22,  98], 25], PushBox.Guile.JUMP, HurtBox.Guile.JUMP]],

      ["jump-up-heavy-punch-1",       [[[ 274, 1193,   89,   75], [  9,  96], 25], PushBox.Guile.JUMP, HurtBox.Guile.JUMP, [  29,  -71,   62,   46], FighterAttackReaction.JUMP]],

      ["jump-up-light-kick-1",        [[[1822,  710,   57,   89], [ 10,  86], 25], PushBox.Guile.JUMP, HurtBox.Guile.IDLE]],
      ["jump-up-light-kick-2",        [[[1125, 1177,   56,   91], [  9,  88], 25], PushBox.Guile.JUMP, HurtBox.Guile.IDLE]],
      ["jump-up-light-kick-3",        [[[1203, 1175,   85,   93], [ 22,  99], 25], PushBox.Guile.JUMP, [[   2,  -90,   26,   20], [ -14,  -74,   36,   34], [   0,    0,    0,    0]], [  22,  -96,   42,   62], FighterAttackReaction.JUMP]],

      ["jump-up-medium-kick-1",       [[[1203, 1175,   85,   93], [ 22,  99], 25], PushBox.Guile.JUMP, [[   2,  -90,   26,   20], [ -14,  -74,   36,   34], [   0,    0,    0,    0]], [  18,  -96,   62,   62], FighterAttackReaction.JUMP]],

      ["jump-up-heavy-kick-1",        [[[1963, 1208,   56,   60], [ 28, 105], 25], PushBox.Guile.JUMP, HurtBox.Guile.JUMP]],
      ["jump-up-heavy-kick-2",        [[[2041, 1204,  100,   64], [ 33, 107], 25], PushBox.Guile.JUMP, [[   7,  -94,   26,   20], [  -9,  -78,   42,   24], [ -19,  -68,   80,   28]]]],
      ["jump-up-heavy-kick-3",        [[[2163, 1205,  142,   63], [ 23, 104], 25], PushBox.Guile.JUMP, [[   7,  -94,   26,   20], [  -9,  -78,   42,   24], [  -3,  -79,  104,   32]], [  15,  -80,  104,   26], FighterAttackReaction.JUMP]],
      ["jump-up-heavy-kick-4",        [[[2327, 1205,  107,   63], [ 32, 102], 25], PushBox.Guile.JUMP, [[   7,  -94,   26,   20], [  -9,  -78,   42,   24], [ -19,  -68,   80,   28]]]],
      ["jump-up-heavy-kick-5",        [[[2456, 1205,   90,   63], [ 39,  92], 25], PushBox.Guile.JUMP, HurtBox.Guile.JUMP]],

      ["jump-roll-light-punch-1",     [[[ 231, 1344,   87,   86], [ 61, 100], 25], PushBox.Guile.JUMP, HurtBox.Guile.JUMP]],
      ["jump-roll-light-punch-2",     [[[ 340, 1320,   87,  110], [ 55, 135], 25], PushBox.Guile.JUMP, HurtBox.Guile.JUMP]],
      ["jump-roll-light-punch-3",     [[[ 449, 1356,  107,   74], [ 33, 107], 25], PushBox.Guile.JUMP, HurtBox.Guile.JUMP, [   9, -101,   50,   28], FighterAttackReaction.JUMP]],

      ["jump-roll-medium-punch-1",    [[[ 449, 1356,  107,   74], [ 33, 107], 25], PushBox.Guile.JUMP, HurtBox.Guile.JUMP, [   2,  -98,   72,   28], FighterAttackReaction.JUMP]],

      ["jump-roll-heavy-punch-1",     [[[ 449, 1356,  107,   74], [ 33, 107], 25], PushBox.Guile.JUMP, HurtBox.Guile.JUMP, [  -4, -101,   84,   40], FighterAttackReaction.JUMP]],

      ["jump-roll-light-kick-1",      [[[1550, 1366,   81,   64], [ 34, 102], 25], PushBox.Guile.JUMP, HurtBox.Guile.JUMP]],
      ["jump-roll-light-kick-2",      [[[1653, 1371,   65,   59], [ 27, 102], 25], PushBox.Guile.JUMP, HurtBox.Guile.JUMP]],
      ["jump-roll-light-kick-3",      [[[1740, 1374,   85,   56], [ 34, 101], 25], PushBox.Guile.JUMP, HurtBox.Guile.JUMP, [   3,  -81,   50,   34], FighterAttackReaction.JUMP]],

      ["jump-roll-medium-kick-1",     [[[2306, 1367,  118,   63], [ 36,  99], 25], PushBox.Guile.JUMP, [[   7,  -94,   26,   20], [  -9,  -78,   42,   24], [ -19,  -68,   80,   28]], [   5,  -66,   80,   30], FighterAttackReaction.JUMP]],

      ["block-stand-1",               [[[1502,  370,   71,   88], [ 41,  84], 27], [ -18,  -77,   36,   78], [[   2,  -90,   26,   20], [ -14,  -74,   36,   34], [ -14,  -41,   36,   42]]]],
      ["block-stand-2",               [[[1595,  382,   84,   76], [ 55,  72], 27], [ -18,  -77,   36,   78], [[   2,  -90,   26,   20], [ -14,  -74,   36,   34], [ -14,  -41,   36,   42]]]],
      ["block-stand-3",               [[[1701,  375,   83,   83], [ 54,  80], 27], [ -18,  -77,   36,   78], [[   2,  -90,   26,   20], [ -14,  -74,   36,   34], [ -14,  -41,   36,   42]]]],

      ["block-crouch-1",              [[[2166,  388,   83,   70], [ 45,  64], 27], [ -18,  -49,   36,   50], [[  -1,  -59,   26,   20], [ -15,  -45,   40,   22], [ -15,  -23,   40,   24]]]],
      ["block-crouch-2",              [[[2271,  390,   68,   68], [ 38,  65], 27], [ -18,  -49,   36,   50], [[  -1,  -59,   26,   20], [ -15,  -45,   40,   22], [ -15,  -23,   40,   24]]]],
      ["block-crouch-3",              [[[2361,  393,   62,   65], [ 34,  61], 27], PushBox.Guile.CROUCH, HurtBox.Guile.CROUCH]],

      ["hit-face-1",                  [[[  72, 1972,   64,   96], [ 34,  93], 27], PushBox.Guile.IDLE, [[ -24,  -90,   26,   20], [ -14,  -74,   36,   34], [ -14,  -41,   36,   42]]]],
      ["hit-face-2",                  [[[ 158, 1979,   81,   89], [ 60,  86], 27], PushBox.Guile.IDLE, [[ -64,  -86,   26,   20], [ -49,  -73,   40,   30], [ -14,  -41,   36,   42]]]],
      ["hit-face-3",                  [[[ 261, 1987,   76,   81], [ 66,  78], 27], PushBox.Guile.IDLE, [[ -70,  -76,   26,   20], [ -49,  -73,   40,   30], [ -14,  -41,   36,   42]]]],
      ["hit-face-4",                  [[[ 359, 1985,   82,   83], [ 74,  80], 27], PushBox.Guile.IDLE, [[ -70,  -76,   26,   20], [ -49,  -73,   40,   30], [ -14,  -41,   36,   42]]]],

      ["hit-stomach-1",               [[[ 573, 1976,   68,   92], [ 31,  88], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["hit-stomach-2",               [[[ 663, 1981,   65,   87], [ 33,  83], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["hit-stomach-3",               [[[ 750, 1993,   78,   75], [ 42,  72], 27], PushBox.Guile.IDLE, [[  -6,  -72,   26,   20], [ -36,  -69,   36,   34], [ -14,  -41,   36,   42]]]],
      ["hit-stomach-4",               [[[ 850, 2007,   84,   61], [ 68,  58], 27], PushBox.Guile.IDLE, [[ -31,  -57,   26,   20], [ -61,  -51,   38,   30], [ -14,  -41,   36,   42]]]],

      ["hit-crouch-1",                [[[1066, 1995,   72,   73], [ 34,  70], 27], PushBox.Guile.CROUCH, [[ -22,  -67,   26,   20], [ -15,  -45,   40,   22], [ -15,  -23,   40,   24]]]],
      ["hit-crouch-2",                [[[1160, 2007,   92,   61], [ 54,  58], 27], PushBox.Guile.CROUCH, [[ -54,  -62,   26,   20], [ -37,  -53,   36,   28], [ -15,  -23,   40,   24]]]],

      ["stun-1",                      [[[2212, 1976,   77,   92], [ 33,  89], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["stun-2",                      [[[2311, 1977,   77,   91], [ 32,  88], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["stun-3",                      [[[2410, 1980,   86,   88], [ 29,  86], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["stun-4",                      [[[2518, 1977,   61,   91], [ 30,  87], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["stun-5",                      [[[2601, 1976,   69,   92], [ 38,  88], 27], PushBox.Guile.IDLE, [[ -24,  -90,   26,   20], [ -14,  -74,   36,   34], [ -14,  -41,   36,   42]]]],

      ["hurt-air-1",                  [[[ 573, 1976,   68,   92], [ 31,  88], 25], PushBox.Guile.IDLE]],
      ["hurt-air-2",                  [[[1474, 1994,   85,   74], [ 33,  77], 25], PushBox.Guile.IDLE]],
      ["hurt-air-3",                  [[[1581, 2021,  116,   47], [ 56,  43], 25], PushBox.Guile.JUMP]],
      ["hurt-air-4",                  [[[1719, 1989,   82,   79], [ 66,  75], 25], PushBox.Guile.JUMP]],
      ["hurt-air-5",                  [[[1756, 1869,   85,   40], [ 48,  87], 25], PushBox.Guile.CROUCH]],
      ["hurt-air-6",                  [[[1863, 1849,   61,   60], [ 24, 100], 25], PushBox.Guile.CROUCH]],
      ["hurt-air-7",                  [[[1272,  193,   67,  107], [ 23, 104], 25], PushBox.Guile.IDLE]],

      ["sweep-fall-1",                [[[ 356, 2140,   97,   87], [ 34,  84], 25], [ -18,  -77,   36,   78], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["sweep-fall-2",                [[[ 475, 2164,  105,   63], [ 41,  73], 25], [ -18,  -77,   36,   78], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["sweep-fall-3",                [[[1581, 2021,  116,   47], [ 56,  43], 25], [ -18,  -49,   36,   50], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],

      ["sweep-grounded-1",            [[[ 827, 2193,  141,   34], [ 70,  30], 27], [ -18,  -49,   36,   50], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],

      ["knockdown-1",                 [[[ 663, 1981,   65,   87], [ 33,  83], 27], [ -18,  -77,   36,   78], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["knockdown-2",                 [[[ 158, 1979,   81,   89], [ 60,  86], 27], [ -18,  -77,   36,   78], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["knockdown-3",                 [[[1474, 1994,   85,   74], [ 33,  77], 25], [ -18,  -77,   36,   78], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["knockdown-4",                 [[[2614, 2152,   78,   75], [ 42,  91], 25]]],

      ["getup-1",                     [[[1719, 1989,   82,   79], [ 66,  75], 27], [ -18,  -49,   36,   50], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["getup-2",                     [[[1756, 1869,   85,   40], [ 48,  87], 25], [ -18,  -88,   36,   50], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["getup-3",                     [[[1863, 1849,   61,   60], [ 24, 100], 25], [ -18,  -88,   36,   50], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["getup-4",                     [[[1272,  193,   67,  107], [ 23, 104], 25], [ -18,  -77,   36,   78], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["getup-5",                     [[[2579,   78,   68,   63], [ 27,  58], 27], [ -18,  -49,   36,   50], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["getup-6",                     [[[2484,   76,   73,   65], [ 31,  62], 27], [ -18,  -49,   36,   50], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["getup-7",                     [[[2389,   60,   73,   81], [ 31,  77], 27], [ -18,  -77,   36,   78], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],

      ["ko-airborne-1",               [[[1474, 1994,   85,   74], [ 33,  77], 25]]],
      ["ko-airborne-2",               [[[ 475, 2164,  105,   63], [ 41,  73], 25]]],

      ["ko-impact-1",                 [[[1581, 2021,  116,   47], [ 56,  43], 27]]],

      ["ko-bounce-1",                 [[[ 475, 2164,  105,   63], [ 41,  73], 25]]],

      ["ko-grounded-1",               [[[ 827, 2193,  141,   34], [ 70,  30], 27]]],

      ["winner-pose-1",               [[[1150, 2438,   71,  113], [ 41, 103], 27]]],
      ["winner-pose-2",               [[[1243, 2427,   69,  124], [ 39, 114], 27]]],
      ["winner-pose-3",               [[[1334, 2432,   60,  119], [ 30, 109], 27]]],
      ["winner-pose-4",               [[[1416, 2427,   60,  124], [ 30, 114], 27]]],
      ["winner-pose-5",               [[[1498, 2432,   78,  119], [ 44, 109], 27]]],
      ["winner-pose-6",               [[[1598, 2432,   68,  119], [ 38, 109], 27]]],
      ["winner-pose-7",               [[[1688, 2435,   68,  116], [ 38, 106], 27]]],
      ["winner-pose-8",               [[[1778, 2439,   68,  112], [ 38, 102], 27]]],
      ["winner-pose-9",               [[[2151, 2439,   78,  112], [ 44, 102], 27]]],
      ["winner-pose-10",              [[[2251, 2439,   68,  112], [ 38, 102], 27]]],
      ["winner-pose-11",              [[[2341, 2439,   68,  112], [ 38, 102], 27]]],

      ["loser-pose-1",                [[[2601, 1976,   69,   92], [ 38,  88], 27]]],

      ["electrocuted-1",              [[[ 158, 1979,   81,   89], [ 60,  86], 0]]],
      ["electrocuted-2",              [[[ 152, 2131,   95,   96], [ 64,  92], 0]]],

      ["burned-1",                    [[[ 310, 2620,  119,   69], [ 57,  79], 0]]],
      ["burned-2",                    [[[ 451, 2618,  121,   71], [ 57,  80], 0]]],
      ["burned-3",                    [[[ 594, 2618,  119,   71], [ 57,  80], 0]]],
      ["burned-shadow",               [[[1023, 2630,  118,   59], [ 57,  69], 0]]],
      ["burned-blue-1",               [[[1451, 2620,  119,   69], [ 57,  79], 0]]],
      ["burned-blue-2",               [[[1592, 2618,  121,   71], [ 57,  80], 0]]],
      ["burned-blue-3",               [[[1735, 2618,  119,   71], [ 57,  80], 0]]],

      ["thrown-fall",                 [[[ 475, 2164,  105,   63], [ 41,  73], 25], PushBox.Guile.IDLE]],
      ["thrown-1",                    [[[1474, 1994,   85,   74], [ 33,  77], 27]]],
      ["thrown-2",                    [[[1651, 2279,   64,   96], [ 34,  91], 27]]],
      ["thrown-3",                    [[[1927, 2286,   81,   89], [ 60,  91], 27]]],
      ["thrown-4",                    [[[2030, 2294,   76,   81], [ 66,  91], 27]]],
      ["thrown-5",                    [[[2128, 2292,   82,   83], [ 74,  91], 27]]],
      ["thrown-6",                    [[[2232, 2283,   68,   92], [ 31,  92], 27]]],
      ["thrown-7",                    [[[2322, 2288,   65,   87], [ 33,  92], 27]]],
      ["thrown-8",                    [[[2614, 2152,   78,   75], [ 42,  91], 27]]],
      ["thrown-9",                    [[[2509, 2314,   84,   61], [ 68,  91], 27]]],
      ["thrown-10",                   [[[ 245, 2477,   85,   74], [ 33,  85], 27]]],
      ["thrown-11",                   [[[ 352, 2488,  105,   63], [ 41,  78], 27]]],
      ["thrown-12",                   [[[ 479, 2504,  116,   47], [ 56,  92], 27]]],
      ["thrown-13",                   [[[ 617, 2517,  141,   34], [ 70,  92], 27]]],
      ["thrown-14",                   [[[ 780, 2460,   65,   91], [ 34,  91], 27]]],
      ["thrown-15",                   [[[ 475, 2164,  105,   63], [ 41,  73], 27], [ -18,  -77,   36,   78], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["thrown-16",                   [[[1581, 2021,  116,   47], [ 56,  43], 27], [ -18,  -49,   36,   50], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["thrown-grounded-1",           [[[1581, 2021,  116,   47], [ 56,  43], 25]]],

      ["light-punch-step-1",          [[[  47,  531,   73,   92], [ 33,  89], 27]]],
      ["light-punch-step-2",          [[[ 296,  531,   80,   92], [ 34,  89], 27]]],
      ["light-punch-step-3",          [[[ 142,  538,  132,   85], [ 36,  82], 27]]],

      ["knee-bazooka-1",              [[[ 775, 1633,   70,  112], [ 29, 109], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["knee-bazooka-2",              [[[ 867, 1647,   52,   98], [ -5,  95], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["knee-bazooka-3",              [[[ 941, 1648,   51,   97], [-10,  94], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["knee-bazooka-4",              [[[1014, 1641,   73,  104], [-13, 101], 27], PushBox.Guile.IDLE, [[  22,  -85,   26,   20], [  16,  -67,   32,   28], [  -8,  -39,   70,   42]], [  34,  -63,   52,   34]]],

      ["reverse-spin-kick-1",         [[[1887,  194,   78,  106], [ 27, 103], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["reverse-spin-kick-2",         [[[1987,  240,   88,   60], [ 37, 116], 25], PushBox.Guile.JUMP, [[  29,  -97,   26,   20], [   3, -103,   32,   32], [  -5, -103,   18,   32]]]],
      ["reverse-spin-kick-3",         [[[1653, 1685,   56,   60], [  8, 107], 25], PushBox.Guile.JUMP, [[  -6,  -67,   26,   20], [   4,  -94,   36,   34], [   0,    0,    0,    0]]]],
      ["reverse-spin-kick-4",         [[[1731, 1681,  100,   64], [ 21, 112], 25], PushBox.Guile.JUMP, [[  -6,  -67,   26,   20], [   4,  -94,   36,   34], [   0,    0,    0,    0]]]],
      ["reverse-spin-kick-5",         [[[1853, 1682,  142,   63], [ 19, 114], 25], PushBox.Guile.JUMP, [[  -6,  -67,   26,   20], [   4,  -94,   36,   34], [   0,    0,    0,    0]], [  11,  -94,  112,   40]]],
      ["reverse-spin-kick-6",         [[[2017, 1682,  107,   63], [ 29, 112], 25], PushBox.Guile.JUMP, [[  -6,  -67,   26,   20], [   4,  -94,   36,   34], [   0,    0,    0,    0]]]],
      ["reverse-spin-kick-7",         [[[2146, 1682,   90,   63], [ 40, 108], 25], PushBox.Guile.JUMP, [[  -6,  -67,   26,   20], [   4,  -94,   36,   34], [   0,    0,    0,    0]]]],
      ["reverse-spin-kick-8",         [[[2512,  194,   78,  106], [ 45, 103], 27], PushBox.Guile.IDLE, [[ -47,  -91,   26,   20], [ -32,  -83,   34,   26], [  -7,  -76,   24,   34]]]],

      ["shoulder-throw-1",            [[[ 208, 1491,   95,   90], [ 28,  86], 27]]],
      ["shoulder-throw-2",            [[[ 325, 1490,   72,   91], [ 20,  87], 27]]],
      ["shoulder-throw-3",            [[[ 419, 1488,   68,   93], [  4,  90], 27]]],
      ["shoulder-throw-4",            [[[ 509, 1506,   77,   75], [ 48,  72], 27]]],
      ["shoulder-throw-5",            [[[ 608, 1525,   73,   56], [ 48,  51], 27]]],
      ["shoulder-throw-6",            [[[ 703, 1516,   73,   65], [ 42,  62], 27]]],
      ["shoulder-throw-7",            [[[ 798, 1500,   73,   81], [ 42,  77], 27]]],

      ["suplex-1",                    [[[1139, 1495,   99,   86], [ 58,  80], 27]]],
      ["suplex-2",                    [[[1260, 1489,   55,   92], [ 12,  88], 27]]],
      ["suplex-3",                    [[[1337, 1490,   99,   91], [  3,  85], 27]]],
      ["suplex-4",                    [[[1458, 1534,  113,   47], [  2,  41], 27]]],

      ["air-throw-punch-1",           [[[1839, 1493,   80,   88], [ 15, 102], 25]]],
      ["air-throw-punch-2",           [[[1941, 1482,   55,   99], [ 10, 107], 25]]],
      ["air-throw-punch-3",           [[[2018, 1499,   87,   82], [ 36, 102], 25]]],
      ["air-throw-punch-4",           [[[2127, 1504,   87,   77], [ 45, 103], 25]]],

      ["air-throw-kick-1",            [[[2482, 1490,   55,   91], [ 13, 106], 25]]],

      ["sonic-boom-1",                [[[ 281, 1821,   95,   88], [ 58,  84], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["sonic-boom-2",                [[[ 398, 1825,  143,   84], [ 65,  80], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],
      ["sonic-boom-3",                [[[ 563, 1822,  132,   87], [ 31,  83], 27], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],

      ["flash-kick-1",                [[[ 775, 1633,   70,  112], [ 29, 109], 27], PushBox.Guile.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["flash-kick-2",                [[[1125, 1177,   56,   91], [  9,  88], 27], PushBox.Guile.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["flash-kick-3",                [[[1111, 1842,   54,   67], [ 13,  87], 25], PushBox.Guile.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["flash-kick-4",                [[[1187, 1826,   89,   83], [ 20,  87], 25], PushBox.Guile.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]], [   4,  -75,   84,   68]]],
      ["flash-kick-5",                [[[1298, 1815,   99,   94], [ 44,  86], 25], PushBox.Guile.IDLE, HurtBox.Guile.IDLE, [   4,  -75,   84,   68]]],
      ["flash-kick-6",                [[[1419, 1859,  113,   50], [ 49,  54], 25], PushBox.Guile.IDLE, [[ -26,  -28,   26,   20], [ -17,  -50,   36,   28], [  14,  -55,   36,   28]], [   4,  -75,   84,   68]]],
      ["flash-kick-7",                [[[1554, 1801,  180,  108], [ 63, 108], 25], PushBox.Guile.IDLE, [[ -36,  -31,   26,   20], [ -14,  -45,   34,   30], [ -14,  -71,   34,   30]], [  28, -101,   86,   96]]],
      ["flash-kick-8",                [[[1756, 1869,   85,   40], [ 46,  49], 25], PushBox.Guile.IDLE, [[  12,  -33,   26,   20], [ -18,  -48,   36,   32], [   0,    0,    0,    0]]]],
      ["flash-kick-9",                [[[1863, 1849,   61,   60], [ 22,  60], 25], PushBox.Guile.IDLE, [[  10,  -59,   26,   20], [ -18,  -48,   36,   32], [   0,    0,    0,    0]]]],
      ["flash-kick-10",               [[[1822,  710,   57,   89], [ 10,  86], 25], PushBox.Guile.IDLE, HurtBox.Guile.IDLE]],

      ["sonic-boom-projectile-1",     [[[2249, 1892,   63,   17], [ 38,   8]], [ -41,  -17,   82,   34], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]], [ -51,   -8,   70,   16]]],
      ["sonic-boom-projectile-2",     [[[2334, 1899,   59,   10], [ 37,   9]], [ -41,  -17,   82,   34], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]], [ -51,   -8,   70,   16]]],
      ["sonic-boom-projectile-3",     [[[2415, 1892,   63,   17], [ 25,   9]], [ -41,  -17,   82,   34], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]], [ -51,   -8,   70,   16]]],
      ["sonic-boom-projectile-4",     [[[2500, 1899,   59,   10], [ 22,   1]], [ -41,  -17,   82,   34], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]], [ -51,   -8,   70,   16]]],

      ["sonic-boom-projectile-5",     [[[2249, 1892,   63,   17], [ 38,   8]], [ -41,  -17,   82,   34], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]], [ -13,   -8,   26,   16]]],
      ["sonic-boom-projectile-6",     [[[2334, 1899,   59,   10], [ 37,   9]], [ -41,  -17,   82,   34], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]], [ -13,   -8,   26,   16]]],
      ["sonic-boom-projectile-7",     [[[2415, 1892,   63,   17], [ 25,   9]], [ -41,  -17,   82,   34], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]], [ -13,   -8,   26,   16]]],
      ["sonic-boom-projectile-8",     [[[2500, 1899,   59,   10], [ 22,   1]], [ -41,  -17,   82,   34], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]], [ -13,   -8,   26,   16]]],
    ]);

    this.animations = {
      [FighterState.IDLE]: [
        ["idle-3",  4], ["idle-4",  4], ["idle-5",  4],
        ["idle-1",  4], ["idle-2",  4],
      ],

      [FighterState.WALK_FORWARD]: [
        ["forwards-1",  6], ["forwards-2",  7], ["forwards-3",  7],
        ["forwards-4",  7], ["forwards-5",  6],
      ],

      [FighterState.WALK_BACKWARD]: [
        ["backwards-1",  6], ["backwards-2",  7], ["backwards-3",  7],
        ["backwards-4",  7], ["backwards-5",  6],
      ],

      [FighterState.JUMP_START]: [
        ["jump-land-1",  3],
        ["jump-land-1", FrameDelay.TRANSITION],
      ],

      [FighterState.JUMP_UP]: [
        ["jump-up-1", 10], ["jump-up-2",  6], ["jump-up-3",  7],
        ["jump-up-4", 10], ["jump-up-3",  7], ["jump-up-2",  6],
        ["jump-up-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_FORWARD]: [
        ["jump-forward-1",  4], ["jump-forward-2",  5], ["jump-forward-3",  6],
        ["jump-forward-4",  6], ["jump-forward-5",  6], ["jump-forward-6",  5],
        ["jump-forward-7", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_BACKWARD]: [
        ["jump-backward-1",  4], ["jump-backward-2",  5], ["jump-backward-3",  6],
        ["jump-backward-4",  6], ["jump-backward-5",  6], ["jump-backward-6",  5],
        ["jump-backward-7", FrameDelay.FREEZE],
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
        ["crouch-3",  2], ["crouch-2",  2], ["crouch-1",  1],
        ["crouch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.IDLE_TURN]: [
        ["idle-turn-3",  3], ["idle-turn-2",  3], ["idle-turn-1",  3],
        ["idle-3",      FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_TURN]: [
        ["crouch-turn-3",  3], ["crouch-turn-2",  3], ["crouch-turn-1",  3],
        ["crouch-turn-4",      FrameDelay.TRANSITION],
      ],

      [FighterState.LIGHT_PUNCH]: [
        ["idle-3",  1], ["light-punch-4",  2], ["light-punch-2",  3],
        ["light-punch-3",  3],
        ["light-punch-3", FrameDelay.TRANSITION],
      ],

      [FighterState.LIGHT_PUNCH_CLOSE]: [
        ["idle-3",  1], ["light-punch-1",  2], ["light-punch-close-1",  3],
        ["light-punch-close-2",  4], ["light-punch-1",  3],
        ["light-punch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.MEDIUM_PUNCH]: [
        ["idle-3",  1], ["medium-punch-1",  2], ["medium-punch-2",  2],
        ["medium-punch-3",  4], ["medium-punch-4",  3], ["medium-punch-5",  3],
        ["medium-punch-6",  2],
        ["medium-punch-6", FrameDelay.TRANSITION],
      ],

      [FighterState.MEDIUM_PUNCH_CLOSE]: [
        ["idle-3",  1], ["medium-punch-close-1",  3], ["medium-punch-close-2",  3],
        ["medium-punch-close-3",  3], ["medium-punch-close-4",  3], ["medium-punch-close-5",  3],
        ["medium-punch-close-6",  2],
        ["medium-punch-close-6", FrameDelay.TRANSITION],
      ],

      [FighterState.HEAVY_PUNCH]: [
        ["idle-3",  1], ["medium-punch-close-6",  2], ["heavy-punch-1",  3],
        ["heavy-punch-2",  4], ["heavy-punch-3",  5], ["heavy-punch-4", 10],
        ["light-punch-3",  7],
        ["light-punch-3", FrameDelay.TRANSITION],
      ],

      [FighterState.HEAVY_PUNCH_CLOSE]: [
        ["idle-3",  1], ["heavy-punch-close-1",  3], ["heavy-punch-close-2",  3],
        ["heavy-punch-close-3", 10], ["heavy-punch-close-4",  8], ["heavy-punch-close-5",  6],
        ["heavy-punch-close-1",  4],
        ["heavy-punch-close-1", FrameDelay.TRANSITION],
      ],

      [FighterState.LIGHT_KICK]: [
        ["idle-3",  1], ["light-kick-1",  2], ["light-kick-2",  2],
        ["light-kick-3",  4], ["light-kick-2",  3], ["light-kick-1",  2],
        ["light-kick-1", FrameDelay.TRANSITION],
      ],

      [FighterState.MEDIUM_KICK]: [
        ["idle-3",  1], ["medium-punch-close-6",  2], ["medium-kick-1",  3],
        ["medium-kick-2",  3], ["medium-kick-3",  4], ["medium-kick-4",  5],
        ["medium-kick-5",  4], ["medium-kick-6",  3], ["crouch-3",  2],
        ["medium-kick-7",  2], ["crouch-1",  1],
        ["crouch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.MEDIUM_KICK_CLOSE]: [
        ["idle-3",  1], ["medium-kick-close-1",  3], ["medium-kick-close-2",  3],
        ["medium-kick-close-3",  4], ["medium-kick-close-2",  3], ["medium-kick-close-1",  2],
        ["medium-kick-close-1", FrameDelay.TRANSITION],
      ],

      [FighterState.HEAVY_KICK]: [
        ["idle-3",  1], ["heavy-kick-1",  2], ["heavy-kick-2",  3],
        ["heavy-kick-3",  5], ["heavy-kick-4",  6], ["heavy-kick-5",  8],
        ["heavy-kick-6",  9],
        ["heavy-kick-7", FrameDelay.TRANSITION],
      ],

      [FighterState.HEAVY_KICK_CLOSE]: [
        ["idle-3",  1], ["heavy-kick-close-1",  2], ["heavy-kick-close-2",  3],
        ["heavy-kick-close-3",  4], ["heavy-kick-close-2",  8],
        ["heavy-kick-close-2", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_LIGHT_PUNCH]: [
        ["crouch-3",  1], ["crouch-light-punch-1",  2], ["crouch-light-punch-2",  3],
        ["crouch-light-punch-3",  3],
        ["crouch-light-punch-3", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_MEDIUM_PUNCH]: [
        ["crouch-3",  1], ["crouch-medium-punch-1",  3], ["crouch-medium-punch-2",  4],
        ["crouch-medium-punch-3",  4], ["crouch-medium-punch-1",  3],
        ["crouch-medium-punch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_HEAVY_PUNCH]: [
        ["crouch-3",  1], ["crouch-heavy-punch-1",  2], ["crouch-heavy-punch-2",  3],
        ["crouch-heavy-punch-3",  4], ["crouch-heavy-punch-4", 12], ["crouch-heavy-punch-5",  9],
        ["crouch-heavy-punch-6", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_LIGHT_KICK]: [
        ["crouch-3",  1], ["crouch-light-kick-1",  3], ["crouch-light-kick-2",  3],
        ["crouch-light-kick-3",  4], ["crouch-light-kick-2",  3], ["crouch-light-kick-1",  2],
        ["crouch-light-kick-1", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_MEDIUM_KICK]: [
        ["crouch-3",  1], ["crouch-medium-kick-1",  3], ["crouch-medium-kick-2",  4],
        ["crouch-medium-kick-3",  5], ["crouch-medium-kick-4",  4], ["crouch-medium-kick-5",  2],
        ["crouch-medium-kick-5", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_HEAVY_KICK]: [
        ["crouch-3",  1], ["crouch-light-kick-1",  2], ["crouch-light-kick-1",  1],
        ["crouch-light-kick-2",  4], ["crouch-heavy-kick-1",  5], ["crouch-heavy-kick-2",  4],
        ["crouch-heavy-kick-3",  6], ["crouch-heavy-kick-4",  8], ["crouch-medium-kick-1",  1],
        ["crouch-medium-kick-1",  5], ["crouch-medium-kick-2",  4], ["crouch-heavy-kick-5",  5],
        ["crouch-medium-kick-4",  4], ["crouch-medium-kick-5",  5],
        ["crouch-medium-kick-5", FrameDelay.TRANSITION],
      ],

      [FighterState.JUMP_UP_LIGHT_PUNCH]: [
        ["jump-up-light-punch-1",  3], ["jump-up-light-punch-2",  4],
        ["jump-up-light-punch-3", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_UP_MEDIUM_PUNCH]: [
        ["jump-up-light-punch-1",  3], ["jump-up-light-punch-2",  4], ["jump-up-medium-punch-1", 20],
        ["jump-up-light-punch-1",  4],
        ["jump-up-medium-punch-2", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_UP_HEAVY_PUNCH]: [
        ["jump-up-light-punch-1",  3], ["jump-up-light-punch-2",  4], ["jump-up-heavy-punch-1",  8],
        ["jump-up-light-punch-1",  4],
        ["jump-up-medium-punch-2", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_DIAGONAL_LIGHT_PUNCH]: [
        ["jump-roll-light-punch-1",  3], ["jump-roll-light-punch-2",  4],
        ["jump-roll-light-punch-3", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_DIAGONAL_MEDIUM_PUNCH]: [
        ["jump-roll-light-punch-1",  3], ["jump-roll-light-punch-2",  4], ["jump-roll-medium-punch-1", 20],
        ["jump-roll-light-punch-1",  4],
        ["jump-up-medium-punch-2", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_DIAGONAL_HEAVY_PUNCH]: [
        ["jump-roll-light-punch-1",  3], ["jump-roll-light-punch-2",  4], ["jump-roll-heavy-punch-1",  8],
        ["jump-roll-light-punch-1",  4],
        ["jump-up-medium-punch-2", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_UP_LIGHT_KICK]: [
        ["jump-up-light-kick-1",  3], ["jump-up-light-kick-2",  4],
        ["jump-up-light-kick-3", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_UP_MEDIUM_KICK]: [
        ["jump-up-light-kick-1",  3], ["jump-up-light-kick-2",  4], ["jump-up-medium-kick-1", 20],
        ["jump-up-light-kick-2",  4], ["jump-up-light-kick-1",  4],
        ["jump-up-medium-punch-2", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_UP_HEAVY_KICK]: [
        ["jump-up-heavy-kick-1",  2], ["jump-up-heavy-kick-2",  4], ["jump-up-heavy-kick-3",  5],
        ["jump-up-heavy-kick-4",  4], ["jump-up-heavy-kick-5",  4], ["jump-up-medium-punch-2",  3],
        ["jump-up-medium-punch-2", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_DIAGONAL_LIGHT_KICK]: [
        ["jump-roll-light-kick-1",  3], ["jump-roll-light-kick-2",  4],
        ["jump-roll-light-kick-3", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_DIAGONAL_MEDIUM_KICK]: [
        ["jump-roll-light-kick-1",  3], ["jump-roll-light-kick-2",  4], ["jump-roll-medium-kick-1", 20],
        ["jump-roll-light-kick-1",  4],
        ["jump-up-medium-punch-2", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_DIAGONAL_HEAVY_KICK]: [
        ["jump-up-heavy-kick-1",  2], ["jump-up-heavy-kick-2",  4], ["jump-up-heavy-kick-3",  5],
        ["jump-up-heavy-kick-4",  4], ["jump-up-heavy-kick-5",  4], ["jump-up-medium-punch-2",  3],
        ["jump-up-medium-punch-2", FrameDelay.FREEZE],
      ],

      [FighterState.BLOCK_STAND]: [
        ["block-stand-1",  3], ["block-stand-2",  3], ["block-stand-3",  3],
        ["block-stand-3", FrameDelay.FREEZE],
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
        ["block-crouch-1",  2], ["block-crouch-2",  2], ["block-crouch-3",  2],
        ["block-crouch-3", FrameDelay.FREEZE],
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
        ["hit-crouch-1", FIGHTER_HURT_DELAY], ["hit-crouch-1",  4], ["hit-crouch-1",  8],
        ["hit-crouch-1", FrameDelay.FREEZE],
      ],

      [FighterState.HURT_CROUCH_MEDIUM]: [
        ["hit-crouch-1", FIGHTER_HURT_DELAY], ["hit-crouch-1",  4], ["hit-crouch-2",  4],
        ["hit-crouch-2",  9],
        ["hit-crouch-2", FrameDelay.FREEZE],
      ],

      [FighterState.HURT_CROUCH_HEAVY]: [
        ["hit-crouch-1", FIGHTER_HURT_DELAY], ["hit-crouch-1",  4], ["hit-crouch-1",  4],
        ["hit-crouch-2",  4], ["hit-crouch-2",  9],
        ["hit-crouch-2", FrameDelay.FREEZE],
      ],

      [FighterState.SWEEP_FALL]: [
        ["sweep-fall-1",  4], ["sweep-fall-2",  4], ["sweep-fall-3",  4],
        ["sweep-fall-3", FrameDelay.FREEZE],
      ],

      [FighterState.SWEEP_GROUNDED]: [
        ["sweep-grounded-1",  8],
        ["sweep-grounded-1", FrameDelay.FREEZE],
      ],

      [FighterState.GETUP]: [
        ["getup-1",  6], ["getup-2",  6], ["getup-3",  6],
        ["getup-4",  6], ["getup-5",  1], ["getup-6",  1],
        ["getup-7", FrameDelay.TRANSITION],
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
        ["hurt-air-1", 6 + FIGHTER_HURT_DELAY], ["hurt-air-2",  6], ["hurt-air-3",  6],
        ["hurt-air-4",  6], ["hurt-air-5",  6], ["hurt-air-6",  6],
        ["hurt-air-7", FrameDelay.FREEZE],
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
        ["winner-pose-1",  1, "medium-attack"], ["winner-pose-1",  7], ["winner-pose-2",  8],
        ["winner-pose-3",  1, "medium-attack"], ["winner-pose-3",  7], ["winner-pose-4",  8],
        ["winner-pose-5",  8], ["winner-pose-6",  8], ["winner-pose-7",  8],
        ["winner-pose-8", FrameDelay.FREEZE],
      ],

      [FighterState.WINNER_POSE_2]: [
        ["winner-pose-9",  8], ["winner-pose-10",  8], ["winner-pose-11",  8],
        ["winner-pose-8", FrameDelay.FREEZE],
      ],

      [FighterState.LOSER_POSE]: [
        ["loser-pose-1", FrameDelay.FREEZE],
      ],

      [FighterState.DRAW_POSE]: [
        ["loser-pose-1", FrameDelay.FREEZE],
      ],

      [FighterState.BLOCK_STAND_RELEASE]: [
        ["block-stand-2",  3], ["block-stand-1",  3], ["block-stand-1",  3],
        ["block-stand-1", FrameDelay.TRANSITION],
      ],

      [FighterState.BLOCK_CROUCH_RELEASE]: [
        ["block-crouch-2",  4], ["block-crouch-1",  4], ["block-crouch-1",  4],
        ["block-crouch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.STUN]: [
        ["stun-1", 12], ["stun-2", 16], ["stun-3", 20],
        ["stun-2", 16], ["stun-1", 12], ["stun-4", 16],
        ["stun-5", 20], ["stun-4", 16],
      ],

      [FighterState.ELECTROCUTED]: [
        ["electrocuted-1",  5], ["electrocuted-2",  5],
      ],

      ...BurnAnimations,

      [FighterState.THROWN_FALL]: [
        ["thrown-fall", FrameDelay.FREEZE], ["knockdown-4", FrameDelay.FREEZE],
        ["ko-impact-1",  4], ["ko-impact-1", FrameDelay.TRANSITION],
        ["ko-bounce-1", FrameDelay.FREEZE], ["thrown-grounded-1",  8],
        ["ko-grounded-1", FrameDelay.FREEZE],
      ],

      [FighterState.THROWN]: [
        ["hit-face-1",  8], ["hit-face-2",  8], ["hit-face-3",  8],
        ["hit-face-4",  8], ["hit-stomach-1",  8], ["hit-stomach-2",  8],
        ["hit-stomach-3",  8], ["hit-stomach-4",  8], ["thrown-1",  8],
        ["thrown-15",  8], ["thrown-16",  8], ["sweep-grounded-1",  8],
        ["thrown-2",  8], ["thrown-3",  8], ["thrown-4",  8],
        ["thrown-5",  8], ["thrown-6",  8], ["thrown-7",  8],
        ["thrown-8",  8], ["thrown-9",  8], ["thrown-10",  8],
        ["thrown-11",  8], ["thrown-12",  8], ["thrown-13",  8],
        ["thrown-14",  8],
        ["thrown-14", FrameDelay.TRANSITION],
      ],

      [FighterState.KNOCKDOWN]: [
        ["knockdown-1",  8], ["knockdown-2",  8], ["knockdown-3",  8],
        ["knockdown-3", FrameDelay.FREEZE],
      ],

      [FighterState.KNOCKDOWN_1]: [
        ["ko-airborne-2",  8],
        ["ko-airborne-2", FrameDelay.TRANSITION],
      ],

      [FighterState.KNOCKDOWN_2]: [
        ["knockdown-1",  8], ["knockdown-2",  8], ["knockdown-3",  8],
        ["knockdown-3", FrameDelay.TRANSITION],
      ],

      [FighterState.KNOCKDOWN_3]: [
        ["hit-face-1",  8], ["knockdown-2",  8], ["ko-airborne-2",  8],
        ["ko-airborne-2", FrameDelay.TRANSITION],
      ],

      [FighterState.KNOCKDOWN_4]: [
        ["knockdown-4",  8],
        ["knockdown-4", FrameDelay.TRANSITION],
      ],

      [FighterState.LIGHT_PUNCH_STEP]: [
        ["light-punch-step-1",  4], ["light-punch-step-2",  4], ["light-punch-step-3",  8],
        ["light-punch-step-2",  4],
      ],

      [FighterState.KNEE_BAZOOKA]: [
        ["idle-1",  1],
        ["knee-bazooka-1",  3], ["knee-bazooka-2",  3], ["knee-bazooka-3",  3],
        ["knee-bazooka-4",  5], ["knee-bazooka-3",  3], ["knee-bazooka-3", FrameDelay.TRANSITION],
      ],

      [FighterState.REVERSE_SPIN_KICK]: [
        ["idle-1",  1],
        ["reverse-spin-kick-1",  3], ["reverse-spin-kick-2",  3], ["jump-forward-3",  2],
        ["reverse-spin-kick-3",  3], ["reverse-spin-kick-4",  4], ["reverse-spin-kick-5",  6],
        ["reverse-spin-kick-6",  4], ["reverse-spin-kick-7",  3], ["jump-forward-5",  3],
        ["jump-forward-6",  3], ["reverse-spin-kick-8",  2],
        ["reverse-spin-kick-8", FrameDelay.TRANSITION],
      ],

      [FighterState.SHOULDER_THROW]: [
        ["shoulder-throw-1", 15], ["shoulder-throw-2", 10], ["shoulder-throw-3",  6],
        ["shoulder-throw-4",  6], ["shoulder-throw-5",  1], ["shoulder-throw-5",  7],
        ["shoulder-throw-6", 10], ["shoulder-throw-7", 19], ["shoulder-throw-7",  1],
        ["shoulder-throw-7", FrameDelay.TRANSITION],
      ],

      [FighterState.SUPLEX]: [
        ["suplex-1",  6], ["suplex-2", 10], ["suplex-3", 18],
        ["suplex-4", 20], ["suplex-4",  1],
        ["suplex-4", FrameDelay.TRANSITION],
      ],

      [FighterState.AIR_THROW_PUNCH]: [
        ["air-throw-punch-1", 20], ["air-throw-punch-2",  6], ["air-throw-punch-3",  4],
        ["air-throw-punch-4",  1], ["air-throw-punch-4",  1],
        ["air-throw-punch-4", FrameDelay.TRANSITION],
      ],

      [FighterState.AIR_THROW_KICK]: [
        ["air-throw-kick-1", 17], ["air-throw-kick-1",  5], ["air-throw-kick-1", FrameDelay.FREEZE],
        ["getup-5", 16], ["getup-6",  3], ["getup-7",  2],
        ["getup-7", FrameDelay.TRANSITION],
      ],

      [FighterState.AIR_THROW_LAND]: [
        ["crouch-3",  3], ["crouch-2",  3], ["crouch-1",  2],
        ["crouch-1",  1],
        ["crouch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.SONIC_BOOM_LIGHT]: [
        ["crouch-1",  2, 'guile-sonicboom'], ["sonic-boom-1",  3], ["sonic-boom-2",  3],
        ["sonic-boom-3",  3], ["crouch-1",  2], ["crouch-1", 17],
        ["crouch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.SONIC_BOOM_MEDIUM]: [
        ["crouch-1",  2, 'guile-sonicboom'], ["sonic-boom-1",  3], ["sonic-boom-2",  3],
        ["sonic-boom-3",  3], ["crouch-1",  2], ["crouch-1", 17],
        ["crouch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.SONIC_BOOM_HEAVY]: [
        ["crouch-1",  2, 'guile-sonicboom'], ["sonic-boom-1",  3], ["sonic-boom-2",  3],
        ["sonic-boom-3",  3], ["crouch-1",  2], ["crouch-1", 17],
        ["crouch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.FLASH_KICK_LIGHT]: [
        ["flash-kick-1",  1, 'heavy-attack'], ["flash-kick-2",  2], ["flash-kick-3",  2],
        ["flash-kick-4",  4], ["flash-kick-5",  2], ["flash-kick-6",  2],
        ["flash-kick-7",  4], ["flash-kick-8",  2], ["flash-kick-9",  2],
        ["flash-kick-10",  2], ["flash-kick-10", 20],
        ["flash-kick-10", FrameDelay.TRANSITION],
      ],

      [FighterState.FLASH_KICK_MEDIUM]: [
        ["flash-kick-1",  2, 'heavy-attack'], ["flash-kick-2",  2], ["flash-kick-3",  1],
        ["flash-kick-4",  3], ["flash-kick-5",  2], ["flash-kick-6",  2],
        ["flash-kick-7",  5], ["flash-kick-8",  4], ["flash-kick-9",  4],
        ["flash-kick-10",  3], ["flash-kick-10", 22],
        ["flash-kick-10", FrameDelay.TRANSITION],
      ],

      [FighterState.FLASH_KICK_HEAVY]: [
        ["flash-kick-1",  3, 'heavy-attack'], ["flash-kick-2",  1], ["flash-kick-3",  1],
        ["flash-kick-4",  2], ["flash-kick-5",  2], ["flash-kick-6",  2],
        ["flash-kick-7",  6], ["flash-kick-8",  5], ["flash-kick-9",  5],
        ["flash-kick-10",  6], ["flash-kick-10", 23],
        ["flash-kick-10", FrameDelay.TRANSITION],
      ],

      [FighterState.SONIC_BOOM_PROJECTILE]: [
        ["sonic-boom-projectile-1",  1], ["sonic-boom-projectile-2",  1], ["sonic-boom-projectile-3",  1],
        ["sonic-boom-projectile-4",  1], ["sonic-boom-projectile-5",  1], ["sonic-boom-projectile-6",  1],
        ["sonic-boom-projectile-7",  1], ["sonic-boom-projectile-8",  1],
      ],
    };

    this.holdAttackFrame = true;

    this.states[FighterState.LIGHT_PUNCH].closeAttack  = { range: 19, animation: FighterState.LIGHT_PUNCH_CLOSE };
    this.states[FighterState.MEDIUM_PUNCH].closeAttack = { range: 39, animation: FighterState.MEDIUM_PUNCH_CLOSE };
    this.states[FighterState.HEAVY_PUNCH].closeAttack  = { range: 60, animation: FighterState.HEAVY_PUNCH_CLOSE };
    this.states[FighterState.MEDIUM_KICK].closeAttack  = { range: 37, animation: FighterState.MEDIUM_KICK_CLOSE };
    this.states[FighterState.HEAVY_KICK].closeAttack   = { range: 39, animation: FighterState.HEAVY_KICK_CLOSE };

    this.states[FighterState.MEDIUM_KICK].directionalAttack = {
      isPressed: this.isHorizontalAttack.bind(this, 50),
      animation: FighterState.KNEE_BAZOOKA,
    };

    this.states[FighterState.HEAVY_KICK].directionalAttack = {
      isPressed: this.isHorizontalAttack.bind(this, 70),
      animation: FighterState.REVERSE_SPIN_KICK,
    };

    this.lightAttackRepeatFrames = {
      [FighterState.LIGHT_PUNCH]:        2,
      [FighterState.LIGHT_PUNCH_CLOSE]:  2,
      [FighterState.LIGHT_KICK]:         3,
      [FighterState.CROUCH_LIGHT_PUNCH]: 2,
      [FighterState.CROUCH_LIGHT_KICK]:  3,
    };

    this.addSpecialMove(SpecialMove.SONIC_BOOM, {
      motion: SpecialMoveMotion.CHARGE_BACK, attackType: FighterAttackType.PUNCH, charge: 60,
      update: this.handleProjectileState,
      damage: [20, 20, 19], score: 500,
      blockStrength: [FighterAttackStrength.LIGHT, FighterAttackStrength.MEDIUM, FighterAttackStrength.HEAVY],
      projectile: { animation: FighterState.SONIC_BOOM_PROJECTILE, frame: 9, x: 64, y: -50, loop: 4 },
    });

    this.addSpecialMove(SpecialMove.FLASH_KICK, {
      motion: SpecialMoveMotion.CHARGE_DOWN, attackType: FighterAttackType.KICK, charge: 60,
      update: this.handleRisingAttackState,
      damage: [33, 33, 33], score: 1000, knockdown: true,
      rising: { start: [1, 2, 3], x: [1.5, 1.5, 1.5], y: [7.625, 8.625, 9.625], friction: 0, landing: true },
    });

    this.throwMoves = {
      [FighterState.SHOULDER_THROW]: {
        box: ThrowBox.GROUND, reverse: true, release: 39, damage: 38, score: 1000,
        velocity: { x: 3.5, y: -3.5 }, gravity: 72 / 256 * FPS * FPS,
        poses: {
          Blanka:  [[2, -9, 0, 1], [5, -25, 0, 1], [25, -72, -64, -1], [15, 10, -48, -1], [17, 89, -61, -1], [10, 126, -75, 1]],
          Chunli:  [[2, -40, 0, 1], [0, -36, 0, 1], [4, -36, -24, 1], [16, 8, -45, -1], [17, 58, -46, -1], [9, 127, -104, 1]],
          Dhalsim: [[2, -22, 0, 1], [6, -17, 0, 1], [19, -118, -47, -1], [14, 9, -51, -1], [16, 54, -56, -1], [8, 127, -48, 1]],
          EHonda:  [[0, -23, 0, 1], [3, -23, 0, 1], [20, -75, -74, -1], [13, 11, -44, -1], [15, 81, -52, -1], [7, 126, -82, 1]],
          Ken:     [[0, -44, 0, 1], [2, -16, 0, 1], [5, -32, -25, 1], [15, 22, -37, -1], [18, 61, -49, -1], [9, 125, -70, 1]],
          Ryu:     [[0, -44, 0, 1], [2, -16, 0, 1], [5, -32, -25, 1], [15, 22, -37, -1], [18, 61, -49, -1], [9, 125, -70, 1]],
          Zangief: [[0, -40, 0, 1], [5, -36, 0, 1], [26, -66, -26, -1], [18, 13, -40, -1], [20, 92, -54, -1], [11, 111, -64, 1]],
        },
      },

      [FighterState.SUPLEX]: {
        splash: [128, 0],
        box: ThrowBox.GROUND, release: 35, damage: 38, score: 1000, slam: true,
        velocity: { x: 2, y: -6 }, gravity: 88 / 256 * FPS * FPS, delay: 14, inverted: true,
        poses: {
          Blanka:  [[0, -16, 0, -1], [4, -5, -33, -1], [10, 42, -36, -1], [19, 110, 29, 1]],
          Chunli:  [[0, -26, 0, -1], [4, -25, -33, -1], [9, 37, -60, -1], [18, 127, 28, 1]],
          Dhalsim: [[0, -17, 0, -1], [4, -9, -23, -1], [8, 12, -27, -1], [18, 120, -1, 1]],
          EHonda:  [[0, -29, 0, -1], [2, -25, -30, -1], [7, 53, -47, -1], [8, 73, 7, -1]],
          Ken:     [[0, -23, 0, -1], [5, -17, -32, -1], [9, 56, -60, -1], [19, 122, 21, 1]],
          Ryu:     [[0, -23, 0, -1], [5, -17, -32, -1], [9, 56, -60, -1], [19, 122, 21, 1]],
          Zangief: [[0, -20, 0, -1], [6, -11, -23, -1], [10, 45, -25, -1], [22, 110, 21, 1]],
        },
      },

      [FighterState.AIR_THROW_PUNCH]: {
        box: ThrowBox.AIR, minHeight: 32, landDelay: 1, landing: 6, release: 31, damage: 46, score: 1500,
        velocity: { x: 3.5, y: 6 }, gravity: 128 / 256 * FPS * FPS,
        bounce: { x: 2.5, y: -4 },
        poses: {
          Blanka:  [[1, -13, -18, -1], [10, -8, -31, -1], [10, 25, 2, -1], [10, 32, 17, -1]],
          Chunli:  [[2, -28, -17, -1], [8, -15, -50, -1], [10, 4, -34, -1], [10, 20, -15, -1]],
          Dhalsim: [[2, -20, -11, -1], [8, -54, -44, -1], [9, -6, -17, -1], [8, 5, 26, -1]],
          EHonda:  [[0, -15, -20, -1], [6, -24, -27, -1], [7, 14, -20, -1], [7, 24, -14, -1]],
          Ken:     [[4, 30, -15, -1], [1, 16, -15, -1], [3, 28, -12, -1], [9, 71, -24, -1]],
          Ryu:     [[4, 30, -15, -1], [1, 16, -15, -1], [3, 28, -12, -1], [9, 71, -24, -1]],
          Zangief: [[0, -7, 0, -1], [3, -17, 2, -1], [10, 11, 5, -1], [11, 25, 21, -1]],
        },
      },

      [FighterState.AIR_THROW_KICK]: {
        splash: [16, -60],
        box: ThrowBox.AIR, minHeight: 32, landDelay: 1, landFrame: 3, damage: 46, score: 1500, slam: true,
        velocity: { x: -2, y: -6 }, gravity: 88 / 256 * FPS * FPS, delay: 14,
        fall: { Dhalsim: { frame: 6, velocityY: -1888 / 256 } },
        poses: {
          Blanka:  [[0, 14, -46, -1], [8, 38, -67, 1], [10, 30, -62, 1], [12, 17, -46, 1]],
          Chunli:  [[0, 7, -53, -1], [3, 51, -55, 1], [10, 31, -88, 1], [12, 31, -49, 1]],
          Dhalsim: [[0, 16, -40, -1], [3, 40, -45, 1], [10, 64, -92, 1], [8, 58, -12, 1]],
          EHonda:  [[0, 2, -38, -1], [6, 44, -67, 1], [7, 25, -82, 1], [10, 10, -44, 1]],
          Ken:     [[6, -4, -55, -1], [0, 36, -62, 1], [8, 25, -82, 1], [11, 27, -44, 1]],
          Ryu:     [[6, -4, -55, -1], [0, 36, -62, 1], [8, 25, -82, 1], [11, 27, -44, 1]],
          Zangief: [[0, 15, -35, -1], [2, 44, -37, 1], [10, 27, -57, 1], [14, 22, -51, 1]],
        },
      },
    };

    this.states[FighterState.MEDIUM_PUNCH].throw               = FighterState.SHOULDER_THROW;
    this.states[FighterState.HEAVY_PUNCH].throw                = FighterState.SUPLEX;
    this.states[FighterState.JUMP_UP_MEDIUM_PUNCH].throw       = FighterState.AIR_THROW_PUNCH;
    this.states[FighterState.JUMP_DIAGONAL_MEDIUM_PUNCH].throw = FighterState.AIR_THROW_PUNCH;
    this.states[FighterState.JUMP_UP_HEAVY_PUNCH].throw        = FighterState.AIR_THROW_PUNCH;
    this.states[FighterState.JUMP_DIAGONAL_HEAVY_PUNCH].throw  = FighterState.AIR_THROW_PUNCH;
    this.states[FighterState.JUMP_UP_MEDIUM_KICK].throw        = FighterState.AIR_THROW_KICK;
    this.states[FighterState.JUMP_DIAGONAL_MEDIUM_KICK].throw  = FighterState.AIR_THROW_KICK;
    this.states[FighterState.JUMP_UP_HEAVY_KICK].throw         = FighterState.AIR_THROW_KICK;
    this.states[FighterState.JUMP_DIAGONAL_HEAVY_KICK].throw   = FighterState.AIR_THROW_KICK;

    this.initialVelocity = {
      x: {
        [FighterState.WALK_FORWARD]:   202.5,
        [FighterState.WALK_BACKWARD]: -150,
        [FighterState.JUMP_FORWARD]:    896 / 256 * FPS,
        [FighterState.JUMP_BACKWARD]: -1024 / 256 * FPS,
      },
      jump: {
        [FighterState.JUMP_UP]:       -1760 / 256 * FPS,
        [FighterState.JUMP_FORWARD]:  -1728 / 256 * FPS,
        [FighterState.JUMP_BACKWARD]: -1792 / 256 * FPS,
      },
    };

    this.gravity          =  72 / 256 * FPS * FPS;
    this.jumpAcceleration =   5 / 256 * FPS * FPS;
  }

  updateThrowPosition(frame) {
    if (frame === 0) {
      super.updateThrowPosition(frame);
      if (this.throwAnimation === FighterState.AIR_THROW_KICK) this.velocity.y = Math.max(0, this.velocity.y);
    }

    super.updateThrowPosition(frame);
  }

  handleLightAttackReset(time) {
    const startFrame = this.currentState === FighterState.CROUCH_LIGHT_KICK ? 0 : 1;
    super.handleLightAttackReset(time, startFrame);
  }
}
