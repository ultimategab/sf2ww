import { FIGHTER_HURT_DELAY, FighterAttackReaction, FighterAttackStrength, FighterAttackType, FighterState, FrameDelay, BurnAnimations, HurtBox, PushBox, ThrowBox, SpecialMove, SpecialMoveMotion } from '../../constants/fighter.js';
import { Fighter } from './Fighter.js';
import { FPS } from '../../constants/game.js';

export class Blanka extends Fighter {
  constructor(playerId, onAttackHit) {
    super(playerId, onAttackHit);
    this.image = document.querySelector('img[alt=\'blanka\']');

    this.frames = new Map([
      ["idle-1",                      [[[ 148,   47,   97,   95], [ 36,  91], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE]],
      ["idle-2",                      [[[ 267,   46,   96,   96], [ 36,  92], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE]],
      ["idle-3",                      [[[ 385,   44,   95,   98], [ 36,  94], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE]],

      ["forwards-1",                  [[[ 692,   70,   82,   72], [ 27,  73], 14], PushBox.Blanka.CROUCH, HurtBox.Blanka.FORWARD]],
      ["forwards-2",                  [[[ 796,   74,   79,   68], [ 21,  70], 14], PushBox.Blanka.CROUCH, HurtBox.Blanka.FORWARD]],
      ["forwards-3",                  [[[ 897,   65,   77,   77], [ 18,  74], 14], PushBox.Blanka.CROUCH, HurtBox.Blanka.FORWARD]],
      ["forwards-4",                  [[[ 996,   60,   86,   82], [ 25,  79], 14], PushBox.Blanka.CROUCH, HurtBox.Blanka.FORWARD]],
      ["forwards-5",                  [[[1104,   65,   77,   77], [ 18,  74], 14], PushBox.Blanka.CROUCH, HurtBox.Blanka.FORWARD]],
      ["forwards-6",                  [[[1203,   69,   79,   73], [ 21,  70], 14], PushBox.Blanka.CROUCH, HurtBox.Blanka.FORWARD]],
      ["forwards-7",                  [[[1304,   66,   85,   76], [ 30,  73], 14], PushBox.Blanka.CROUCH, HurtBox.Blanka.FORWARD]],
      ["forwards-8",                  [[[1411,   65,   99,   77], [ 41,  78], 14], PushBox.Blanka.CROUCH, HurtBox.Blanka.FORWARD]],

      ["backwards-1",                 [[[1722,   52,   96,   90], [ 41,  91], 14], PushBox.Blanka.JUMP, HurtBox.Blanka.BACKWARD]],
      ["backwards-2",                 [[[1840,   52,   78,   90], [ 30,  87], 14], PushBox.Blanka.JUMP, HurtBox.Blanka.BACKWARD]],
      ["backwards-3",                 [[[1940,   56,   78,   86], [ 24,  83], 14], PushBox.Blanka.JUMP, HurtBox.Blanka.BACKWARD]],
      ["backwards-4",                 [[[2040,   49,   79,   93], [ 24,  90], 14], PushBox.Blanka.JUMP, HurtBox.Blanka.BACKWARD]],
      ["backwards-5",                 [[[2141,   48,   84,   94], [ 25,  91], 14], PushBox.Blanka.JUMP, HurtBox.Blanka.BACKWARD]],
      ["backwards-6",                 [[[2247,   49,   79,   93], [ 24,  90], 14], PushBox.Blanka.JUMP, HurtBox.Blanka.BACKWARD]],
      ["backwards-7",                 [[[2348,   61,   78,   81], [ 24,  83], 14], PushBox.Blanka.JUMP, HurtBox.Blanka.BACKWARD]],
      ["backwards-8",                 [[[2448,   56,   75,   86], [ 27,  87], 14], PushBox.Blanka.JUMP, HurtBox.Blanka.BACKWARD]],

      ["jump-start-1",                [[[ 148,   47,   97,   95], [ 36,  91], 13], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE]],
      ["jump-start-2",                [[[ 578,  228,   93,   87], [ 36,  83], 13], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE]],
      ["jump-start-3",                [[[ 693,  243,   86,   72], [ 36,  68], 13], PushBox.Blanka.CROUCH, [[  31,  -68,   28,   24], [ -25,  -52,   54,   30], [ -25,  -25,   54,   26]]]],

      ["jump-up-1",                   [[[2272,  194,   71,  121], [ 24, 117], 13], PushBox.Blanka.IDLE, HurtBox.Blanka.JUMP]],
      ["jump-up-2",                   [[[2365,  216,   70,   99], [ 23, 110], 13], PushBox.Blanka.JUMP, [[  10,  -97,   28,   24], [ -19,  -93,   46,   26], [ -19,  -68,   46,   20]]]],
      ["jump-up-3",                   [[[2457,  230,   70,   85], [ 23, 101], 13], PushBox.Blanka.JUMP, [[  10,  -97,   28,   24], [ -19,  -93,   46,   26], [ -19,  -68,   46,   20]]]],
      ["jump-up-4",                   [[[2549,  241,   73,   74], [ 25,  98], 13], PushBox.Blanka.JUMP, [[  10,  -97,   28,   24], [ -19,  -93,   46,   26], [ -19,  -68,   46,   20]]]],

      ["jump-forward-1",              [[[2272,  194,   71,  121], [ 24, 117], 13], PushBox.Blanka.IDLE, HurtBox.Blanka.JUMP]],
      ["jump-forward-2",              [[[2365,  216,   70,   99], [ 23, 110], 13], PushBox.Blanka.JUMP, [[  10,  -97,   28,   24], [ -19,  -93,   46,   26], [ -19,  -68,   46,   20]]]],
      ["jump-forward-3",              [[[ 825,  413,   75,   75], [ 23,  98], 13], PushBox.Blanka.JUMP, [[  10,  -97,   28,   24], [ -19,  -93,   46,   26], [ -19,  -68,   46,   20]]]],
      ["jump-forward-4",              [[[ 922,  401,   93,   87], [ 31, 107], 13], PushBox.Blanka.JUMP, [[  10,  -97,   28,   24], [ -19,  -93,   46,   26], [ -19,  -68,   46,   20]]]],
      ["jump-forward-5",              [[[1037,  381,  115,  107], [ 42, 124], 13], PushBox.Blanka.JUMP, [[  10,  -97,   28,   24], [ -19,  -93,   46,   26], [ -19,  -68,   46,   20]]]],

      ["jump-backward-1",             [[[2272,  194,   71,  121], [ 24, 117], 13], PushBox.Blanka.IDLE, HurtBox.Blanka.JUMP]],
      ["jump-backward-2",             [[[2365,  216,   70,   99], [ 23, 110], 13], PushBox.Blanka.JUMP, [[  10,  -97,   28,   24], [ -19,  -93,   46,   26], [ -19,  -68,   46,   20]]]],
      ["jump-backward-3",             [[[ 825,  413,   75,   75], [ 23,  98], 13], PushBox.Blanka.JUMP, [[  10,  -97,   28,   24], [ -19,  -93,   46,   26], [ -19,  -68,   46,   20]]]],
      ["jump-backward-4",             [[[ 922,  401,   93,   87], [ 31, 107], 13], PushBox.Blanka.JUMP, [[  10,  -97,   28,   24], [ -19,  -93,   46,   26], [ -19,  -68,   46,   20]]]],
      ["jump-backward-5",             [[[1037,  381,  115,  107], [ 42, 124], 13], PushBox.Blanka.JUMP, [[  10,  -97,   28,   24], [ -19,  -93,   46,   26], [ -19,  -68,   46,   20]]]],

      ["jump-land-1",                 [[[ 578,  228,   93,   87], [ 36,  83], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE]],
      ["jump-land-2",                 [[[ 693,  243,   86,   72], [ 36,  68], 14], PushBox.Blanka.CROUCH, [[  31,  -68,   28,   24], [ -25,  -52,   54,   30], [ -25,  -25,   54,   26]]]],

      ["crouch-1",                    [[[ 578,  228,   93,   87], [ 36,  83], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE]],
      ["crouch-2",                    [[[ 693,  243,   86,   72], [ 36,  68], 14], PushBox.Blanka.CROUCH, HurtBox.Blanka.BEND]],
      ["crouch-3",                    [[[ 801,  252,   85,   63], [ 36,  59], 14], PushBox.Blanka.CROUCH, HurtBox.Blanka.BEND]],

      ["idle-turn-1",                 [[[ 260,  220,   84,   95], [ 26,  91], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE]],
      ["idle-turn-2",                 [[[ 151,  216,   87,   99], [ 35,  95], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE]],
      ["idle-turn-3",                 [[[  51,  217,   78,   98], [ 40,  94], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE]],

      ["crouch-turn-1",               [[[1633,  254,   75,   61], [ 32,  59], 14], PushBox.Blanka.CROUCH, HurtBox.Blanka.BEND]],
      ["crouch-turn-2",               [[[1521,  256,   90,   59], [ 43,  59], 14], PushBox.Blanka.CROUCH, HurtBox.Blanka.BEND]],
      ["crouch-turn-3",               [[[1424,  254,   75,   61], [ 43,  59], 14], PushBox.Blanka.CROUCH, HurtBox.Blanka.BEND]],

      ["light-punch-1",               [[[2176,  394,   97,   94], [ 34,  90], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE]],
      ["light-punch-2",               [[[2295,  391,  135,   97], [ 33,  93], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE, [  16,  -85,   80,   24]]],
      ["light-punch-3",               [[[2452,  391,  109,   97], [ 32,  93], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE]],
      ["light-punch-4",               [[[2295,  391,  135,   97], [ 33,  93], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE]],

      ["light-punch-close-1",         [[[1551,  577,  107,   94], [ 32,  91], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE]],
      ["light-punch-close-2",         [[[ 332,  572,  149,   99], [ 30,  96], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE, [  28,  -80,   76,   26]]],
      ["light-punch-close-3",         [[[ 503,  571,  135,  100], [ 29,  97], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE]],
      ["light-punch-close-4",         [[[ 332,  572,  149,   99], [ 30,  96], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE]],
      ["light-punch-close-5",         [[[ 199,  577,  111,   94], [ 32,  91], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE]],

      ["medium-punch-1",              [[[ 901,  540,   87,  131], [ 30, 127], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE]],
      ["medium-punch-2",              [[[1010,  563,  120,  108], [ 31, 104], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE, [  17, -104,   86,   32]]],
      ["medium-punch-3",              [[[1152,  574,  130,   97], [ 30,  93], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE]],
      ["medium-punch-4",              [[[1304,  578,  103,   93], [ 30,  89], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE]],

      ["medium-punch-close-1",        [[[ 332,  572,  149,   99], [ 30,  96], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE, [  15,  -80,  102,   26]]],

      ["heavy-punch-1",               [[[2211,  577,  108,   94], [ 33,  90], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE]],
      ["heavy-punch-2",               [[[2341,  574,  128,   97], [ 30,  93], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE, [  17,  -88,   86,   20]]],
      ["heavy-punch-3",               [[[2491,  553,   99,  118], [ 31, 114], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE, [  27, -114,   60,   38]]],
      ["heavy-punch-4",               [[[2341,  574,  128,   97], [ 30,  93], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE]],

      ["heavy-punch-close-1",         [[[ 578,  228,   93,   87], [ 36,  83], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE]],
      ["heavy-punch-close-2",         [[[ 214,  764,  104,   70], [ 59,  77], 13], PushBox.Blanka.IDLE, [[  18,  -60,   24,   30], [ -12,  -76,   34,   40], [ -31,  -68,   18,   36]]]],
      ["heavy-punch-close-3",         [[[ 340,  766,   67,   68], [ 31, 108], 13], PushBox.Blanka.JUMP, [[   0,    0,    0,    0], [ -18,  -93,   48,   46], [   0,    0,    0,    0]]]],
      ["heavy-punch-close-4",         [[[ 429,  775,   76,   59], [ 34,  91], 13], PushBox.Blanka.JUMP, [[   0,    0,    0,    0], [ -18,  -93,   48,   46], [   0,    0,    0,    0]]]],
      ["heavy-punch-close-5",         [[[ 527,  764,   88,   70], [ 39, 113], 13], PushBox.Blanka.JUMP, [[   0,    0,    0,    0], [ -18,  -93,   48,   46], [   0,    0,    0,    0]]]],
      ["heavy-punch-close-6",         [[[ 637,  748,   88,   86], [ 43, 129], 13], PushBox.Blanka.JUMP, [[   0,    0,    0,    0], [ -18,  -93,   48,   46], [   0,    0,    0,    0]]]],
      ["heavy-punch-close-7",         [[[ 747,  766,  118,   68], [ 32, 112], 13], PushBox.Blanka.JUMP, [[   0,    0,    0,    0], [ -18,  -93,   48,   46], [   0,    0,    0,    0]], [   3,  -88,   74,   30]]],
      ["heavy-punch-close-8",         [[[ 887,  760,   75,   74], [ 31, 110], 13], PushBox.Blanka.JUMP, [[   0,    0,    0,    0], [ -18,  -93,   48,   46], [   0,    0,    0,    0]]]],
      ["heavy-punch-close-9",         [[[ 747,  766,  118,   68], [ 32, 112], 13], PushBox.Blanka.JUMP, [[   0,    0,    0,    0], [ -18,  -93,   48,   46], [   0,    0,    0,    0]], [   0,  -91,  102,   48]]],
      ["heavy-punch-close-10",        [[[ 693,  243,   86,   72], [ 36,  68], 14], PushBox.Blanka.CROUCH, HurtBox.Blanka.BEND]],

      ["light-kick-1",                [[[1471,  737,   81,   97], [ 36,  93], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE]],
      ["light-kick-2",                [[[1574,  739,   97,   95], [ 34,  91], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE]],
      ["light-kick-3",                [[[1693,  740,  137,   94], [ 33,  90], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE, [  47,  -76,   56,   32]]],

      ["light-kick-close-1",          [[[ 148,   47,   97,   95], [ 36,  91], 14], PushBox.Blanka.JUMP, HurtBox.Blanka.IDLE]],
      ["light-kick-close-2",          [[[ 578,  228,   93,   87], [ 36,  83], 14], PushBox.Blanka.JUMP, [[  12, -117,   28,   24], [  -6, -108,   34,   36], [  -8,  -75,   34,   30]]]],
      ["light-kick-close-3",          [[[2227,  723,   79,  111], [ 16, 118], 13], PushBox.Blanka.JUMP, [[  12, -117,   28,   24], [  -6, -108,   34,   36], [  -8,  -75,   34,   30]]]],
      ["light-kick-close-4",          [[[2328,  730,   66,  104], [  9, 117], 13], PushBox.Blanka.JUMP, [[  12, -117,   28,   24], [  -6, -108,   34,   36], [  -8,  -75,   34,   30]]]],
      ["light-kick-close-5",          [[[2416,  735,   60,   99], [  7, 121], 13], PushBox.Blanka.JUMP, [[  12, -117,   28,   24], [  -6, -108,   34,   36], [  -8,  -75,   34,   30]]]],
      ["light-kick-close-6",          [[[2498,  740,   75,   94], [ 11, 121], 13], PushBox.Blanka.JUMP, [[  12, -117,   28,   24], [  -6, -108,   34,   36], [  -8,  -75,   34,   30]], [  13,  -86,   54,   30]]],

      ["medium-kick-1",               [[[ 251,  929,   92,   85], [ 34,  89], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE]],
      ["medium-kick-2",               [[[ 365,  929,  102,   85], [ 27,  90], 14], PushBox.Blanka.IDLE, [[  25,  -88,   28,   24], [   0,  -78,   38,   40], [   9,  -42,   32,   40]]]],
      ["medium-kick-3",               [[[ 489,  929,  125,   85], [ 17,  89], 14], PushBox.Blanka.IDLE, [[  25,  -88,   28,   24], [   0,  -78,   38,   40], [   9,  -42,   32,   40]], [  37,  -90,   78,   16]]],

      ["medium-kick-close-1",         [[[2416,  735,   60,   99], [  7, 121], 13], PushBox.Blanka.JUMP, [[  12, -117,   28,   24], [  -6, -108,   34,   36], [  -8,  -75,   34,   30]], [   8,  -69,   62,   30]]],
      ["medium-kick-close-2",         [[[2498,  740,   75,   94], [ 11, 121], 13], PushBox.Blanka.JUMP, [[  12, -117,   28,   24], [  -6, -108,   34,   36], [  -8,  -75,   34,   30]], [  -1,  -87,   80,   40]]],

      ["heavy-kick-1",                [[[ 929,  954,   91,   60], [ 15,  98], 14], PushBox.Blanka.IDLE, [[  -5,  -93,   28,   24], [  -8,  -76,   42,   30], [  34,  -85,   16,   38]]]],
      ["heavy-kick-2",                [[[1042,  961,  163,   53], [ 50, 101], 14], PushBox.Blanka.IDLE, [[ -36,  -82,   28,   24], [ -23, -100,   50,   28], [  24,  -98,   68,   34]], [  27,  -89,   84,   20]]],
      ["heavy-kick-3",                [[[1227,  914,  122,  100], [ 35, 105], 14], PushBox.Blanka.IDLE, [[ -15,  -63,   28,   24], [ -33,  -92,   34,   34], [ -23, -110,   96,   42]], [   6, -109,   74,   38]]],
      ["heavy-kick-4",                [[[1371,  886,   88,  128], [ 43, 123], 14], PushBox.Blanka.IDLE, [[ -13,  -59,   36,   60], [ -40,  -69,   28,   34], [ -43, -121,   46,   58]]]],
      ["heavy-kick-5",                [[[1481,  915,  138,   99], [ 94,  94], 14], PushBox.Blanka.IDLE, [[ -13,  -59,   36,   60], [ -40,  -69,   28,   34], [ -54,  -83,   32,   26]]]],
      ["heavy-kick-6",                [[[1641,  944,  103,   70], [ 59,  72], 14], PushBox.Blanka.IDLE, [[  18,  -58,   28,   24], [  -9,  -72,   32,   40], [ -36,  -59,   24,   34]]]],

      ["heavy-kick-close-1",          [[[2174,  933,   72,   81], [ 27,  82], 14], PushBox.Blanka.IDLE, [[ -16,  -77,   28,   24], [ -24,  -72,   54,   40], [ -24,  -35,   54,   36]]]],
      ["heavy-kick-close-2",          [[[2268,  938,   91,   76], [ 26,  76], 14], PushBox.Blanka.IDLE, [[ -16,  -77,   28,   24], [ -24,  -72,   54,   40], [ -24,  -35,   54,   36]]]],
      ["heavy-kick-close-3",          [[[2381,  945,  161,   69], [ 36,  70], 14], PushBox.Blanka.IDLE, [[ -16,  -77,   28,   24], [ -24,  -72,   54,   40], [ -24,  -35,   54,   36]], [  25,  -24,  102,   24], FighterAttackReaction.SWEEP]],

      ["crouch-light-punch-1",        [[[ 801,  252,   85,   63], [ 36,  59], 14], PushBox.Blanka.CROUCH, HurtBox.Blanka.BEND]],
      ["crouch-light-punch-2",        [[[ 167, 1093,  110,   57], [ 30,  54], 14], PushBox.Blanka.CROUCH, HurtBox.Blanka.BEND]],
      ["crouch-light-punch-3",        [[[ 299, 1099,  155,   51], [ 29,  47], 14], PushBox.Blanka.CROUCH, [[  28,  -43,   68,   36], [  10,  -46,   40,   28], [ -25,  -25,   54,   26]]]],
      ["crouch-light-punch-4",        [[[ 476, 1097,  143,   53], [ 27,  48], 14], PushBox.Blanka.CROUCH, [[  28,  -43,   68,   36], [  10,  -46,   40,   28], [ -25,  -25,   54,   26]], [  27,  -29,   98,   24]]],

      ["crouch-medium-punch-1",       [[[ 743, 1086,   83,   64], [ 45,  61], 14], PushBox.Blanka.CROUCH, HurtBox.Blanka.BEND]],
      ["crouch-medium-punch-2",       [[[ 848, 1087,  140,   63], [ 23,  59], 14], PushBox.Blanka.CROUCH, [[  28,  -43,   68,   36], [  10,  -46,   40,   28], [ -25,  -25,   54,   26]]]],
      ["crouch-medium-punch-3",       [[[1010, 1080,  147,   70], [ 22,  67], 14], PushBox.Blanka.CROUCH, [[  28,  -43,   68,   36], [  10,  -46,   40,   28], [ -25,  -25,   54,   26]], [  29,  -51,   96,   24]]],
      ["crouch-medium-punch-4",       [[[1179, 1079,  140,   71], [ 21,  68], 14], PushBox.Blanka.CROUCH, [[  28,  -43,   68,   36], [  10,  -46,   40,   28], [ -25,  -25,   54,   26]]]],
      ["crouch-medium-punch-5",       [[[1010, 1080,  147,   70], [ 22,  67], 14], PushBox.Blanka.CROUCH, [[  28,  -43,   68,   36], [  10,  -46,   40,   28], [ -25,  -25,   54,   26]]]],

      ["crouch-heavy-punch-1",        [[[1550, 1092,   84,   58], [ 28,  55], 14], PushBox.Blanka.CROUCH, HurtBox.Blanka.BEND]],
      ["crouch-heavy-punch-2",        [[[1656, 1095,   96,   55], [ 23,  52], 14], PushBox.Blanka.CROUCH, [[  28,  -43,   68,   36], [ -25,  -52,   54,   30], [ -25,  -25,   54,   26]]]],
      ["crouch-heavy-punch-3",        [[[1774, 1066,  167,   84], [ 23,  80], 14], PushBox.Blanka.CROUCH, [[  27,  -61,  100,   48], [  10,  -46,   40,   28], [ -25,  -25,   54,   26]], [  44,  -62,   98,   24]]],

      ["crouch-light-kick-1",         [[[2172, 1072,   75,   78], [ 33,  65], 14], PushBox.Blanka.CROUCH, HurtBox.Blanka.BEND]],
      ["crouch-light-kick-2",         [[[2269, 1071,   75,   79], [ 29,  67], 14], PushBox.Blanka.CROUCH, HurtBox.Blanka.BEND]],
      ["crouch-light-kick-3",         [[[2366, 1082,  139,   68], [ 36,  71], 14], PushBox.Blanka.CROUCH, HurtBox.Blanka.BEND, [  13,  -26,   78,   24]]],

      ["crouch-medium-kick-1",        [[[2366, 1082,  139,   68], [ 36,  71], 14], PushBox.Blanka.CROUCH, HurtBox.Blanka.BEND, [  15,  -26,   98,   24]]],

      ["crouch-heavy-kick-1",         [[[2381,  945,  161,   69], [ 36,  70], 14], PushBox.Blanka.IDLE, [[ -16,  -77,   28,   24], [ -24,  -72,   54,   40], [ -22,  -33,  128,   32]], [  25,  -24,  102,   24], FighterAttackReaction.SWEEP]],

      ["jump-up-light-punch-1",       [[[ 668, 1218,   94,   83], [ 37, 103], 13], PushBox.Blanka.JUMP, [[  10,  -97,   28,   24], [ -19,  -93,   46,   26], [ -19,  -68,   46,   20]]]],
      ["jump-up-light-punch-2",       [[[ 784, 1220,   84,   81], [ 38, 103], 13], PushBox.Blanka.JUMP, [[  10,  -97,   28,   24], [ -19,  -93,   46,   26], [ -19,  -68,   46,   20]]]],
      ["jump-up-light-punch-3",       [[[ 890, 1221,  119,   80], [ 39, 103], 13], PushBox.Blanka.JUMP, [[  10,  -97,   28,   24], [ -19,  -93,   46,   26], [ -19,  -68,   46,   20]], [  14,  -77,   72,   30], FighterAttackReaction.JUMP]],

      ["jump-up-medium-punch-1",      [[[ 890, 1221,  119,   80], [ 39, 103], 13], PushBox.Blanka.JUMP, [[  10,  -97,   28,   24], [ -19,  -93,   46,   26], [ -19,  -68,   46,   20]], [   8,  -86,   84,   48], FighterAttackReaction.JUMP]],

      ["jump-up-heavy-punch-1",       [[[1137, 1217,  136,   84], [ 37, 110], 13], PushBox.Blanka.JUMP, [[  10,  -97,   28,   24], [ -19,  -93,   46,   26], [ -19,  -68,   46,   20]], [  21,  -95,   90,   32], FighterAttackReaction.JUMP]],
      ["jump-up-heavy-punch-2",       [[[1295, 1221,   78,   80], [ 26, 109], 13], PushBox.Blanka.JUMP, [[  10,  -97,   28,   24], [ -19,  -93,   46,   26], [ -19,  -68,   46,   20]]]],
      ["jump-up-heavy-punch-3",       [[[1395, 1219,   65,   82], [ 24, 111], 13], PushBox.Blanka.JUMP, [[  10,  -97,   28,   24], [ -19,  -93,   46,   26], [ -19,  -68,   46,   20]]]],
      ["jump-up-heavy-punch-4",       [[[1137, 1217,  136,   84], [ 37, 110], 13], PushBox.Blanka.JUMP, [[  10,  -97,   28,   24], [ -19,  -93,   46,   26], [ -19,  -68,   46,   20]]]],

      ["jump-up-light-kick-1",        [[[1680, 1222,   80,   79], [ 28, 101], 13], PushBox.Blanka.JUMP, [[  10,  -97,   28,   24], [ -19,  -93,   46,   26], [ -19,  -68,   46,   20]]]],
      ["jump-up-light-kick-2",        [[[1782, 1215,  102,   86], [ 45, 106], 13], PushBox.Blanka.JUMP, [[  10,  -97,   28,   24], [ -19,  -93,   46,   26], [ -19,  -68,   46,   20]]]],
      ["jump-up-light-kick-3",        [[[1906, 1216,  127,   85], [ 43, 111], 13], PushBox.Blanka.JUMP, [[  -8, -106,   28,   24], [ -19,  -93,   46,   26], [ -19,  -68,   46,   20]], [  24,  -71,   70,   40], FighterAttackReaction.JUMP]],

      ["jump-up-medium-kick-1",       [[[1680, 1222,   80,   79], [ 28, 101], 13], PushBox.Blanka.JUMP, [[   0,    0,    0,    0], [ -20, -102,   48,   36], [ -20,  -68,   48,   26]]]],
      ["jump-up-medium-kick-2",       [[[1782, 1215,  102,   86], [ 45, 106], 13], PushBox.Blanka.JUMP, [[   0,    0,    0,    0], [ -20, -102,   48,   36], [ -20,  -68,   48,   26]]]],
      ["jump-up-medium-kick-3",       [[[1906, 1216,  127,   85], [ 43, 111], 13], PushBox.Blanka.JUMP, [[   0,    0,    0,    0], [ -20, -102,   48,   36], [ -20,  -68,   48,   26]], [  16,  -61,   86,   32], FighterAttackReaction.JUMP]],

      ["jump-up-heavy-kick-1",        [[[2161, 1222,   96,   79], [ 34, 108], 13], PushBox.Blanka.JUMP, [[  -8, -106,   28,   24], [ -19,  -93,   46,   26], [ -19,  -68,   46,   20]]]],
      ["jump-up-heavy-kick-2",        [[[2279, 1214,  136,   87], [ 63, 112], 13], PushBox.Blanka.JUMP, [[  -8, -106,   28,   24], [ -19,  -93,   46,   26], [ -19,  -68,   46,   20]]]],
      ["jump-up-heavy-kick-3",        [[[2437, 1213,  170,   88], [ 69, 112], 13], PushBox.Blanka.JUMP, [[  -8, -106,   28,   24], [ -19,  -93,   46,   26], [ -19,  -68,   46,   20]], [  21,  -69,   92,   40], FighterAttackReaction.JUMP]],

      ["jump-roll-heavy-punch-1",     [[[ 102, 1353,   85,  117], [ 27, 137], 13], PushBox.Blanka.JUMP, [[  10,  -97,   28,   24], [ -19,  -93,   46,   26], [ -19,  -68,   46,   20]]]],
      ["jump-roll-heavy-punch-2",     [[[ 209, 1390,  126,   80], [ 26, 105], 13], PushBox.Blanka.JUMP, [[  10,  -97,   28,   24], [ -19,  -93,   46,   26], [ -19,  -68,   46,   20]]]],
      ["jump-roll-heavy-punch-3",     [[[ 357, 1385,   98,   85], [ 25, 105], 13], PushBox.Blanka.JUMP, [[  10,  -97,   28,   24], [ -19,  -93,   46,   26], [ -19,  -68,   46,   20]], [  17,  -70,   64,   52], FighterAttackReaction.JUMP]],
      ["jump-roll-heavy-punch-4",     [[[ 477, 1381,   72,   89], [ 26, 103], 13], PushBox.Blanka.JUMP, [[  10,  -97,   28,   24], [ -19,  -93,   46,   26], [ -19,  -68,   46,   20]]]],

      ["jump-roll-light-kick-1",      [[[1906, 1216,  127,   85], [ 43, 111], 13], PushBox.Blanka.JUMP, [[  -8, -106,   28,   24], [ -19,  -93,   46,   26], [ -19,  -68,   46,   20]], [  22,  -62,   54,   32], FighterAttackReaction.JUMP]],

      ["jump-roll-medium-kick-1",     [[[1906, 1216,  127,   85], [ 43, 111], 13], PushBox.Blanka.JUMP, [[   0,    0,    0,    0], [ -20, -102,   48,   36], [ -20,  -68,   48,   26]], [  22,  -69,   68,   40], FighterAttackReaction.JUMP]],

      ["jump-roll-heavy-kick-1",      [[[2437, 1213,  170,   88], [ 69, 112], 13], PushBox.Blanka.JUMP, [[  -8, -106,   28,   24], [ -19,  -93,   46,   26], [ -19,  -68,   46,   20]], [  27,  -61,   62,   32], FighterAttackReaction.JUMP]],

      ["rock-crush-1",                [[[ 148,   47,   97,   95], [ 36,  91], 13], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE]],
      ["rock-crush-2",                [[[ 834, 1369,   91,  101], [ 42,  97], 13], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE]],
      ["rock-crush-3",                [[[ 947, 1374,   91,   96], [ 12,  98], 13], PushBox.Blanka.IDLE, [[  25,  -88,   28,   24], [   0,  -78,   38,   40], [   9,  -42,   32,   40]], [  37,  -96,   44,   42]]],
      ["rock-crush-4",                [[[1060, 1393,  106,   77], [-15,  79], 13], PushBox.Blanka.IDLE, [[  86,  -60,   28,   24], [  43,  -67,   44,   50], [   9,  -42,   32,   40]], [  42,  -56,   78,   30]]],
      ["rock-crush-5",                [[[1188, 1414,  102,   56], [-17,  58], 13], PushBox.Blanka.IDLE, [[  86,  -60,   28,   24], [  43,  -67,   44,   50], [   9,  -42,   32,   40]], [  21,  -30,  106,   30]]],
      ["rock-crush-6",                [[[1060, 1393,  106,   77], [-15,  79], 13], PushBox.Blanka.IDLE, [[  86,  -60,   28,   24], [  43,  -67,   44,   50], [   9,  -42,   32,   40]]]],
      ["rock-crush-7",                [[[ 947, 1374,   91,   96], [ 12,  98], 13], PushBox.Blanka.IDLE, [[  25,  -88,   28,   24], [   0,  -78,   38,   40], [   9,  -42,   32,   40]]]],

      ["block-stand-1",               [[[1327,  399,   88,   89], [ 35,  85], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE]],
      ["block-stand-2",               [[[1437,  401,   80,   87], [ 43,  84], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE]],
      ["block-stand-3",               [[[1437,  401,   80,   87], [ 43,  84], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE]],

      ["block-crouch-1",              [[[1692,  435,   87,   53], [ 34,  49], 14], PushBox.Blanka.CROUCH, HurtBox.Blanka.BEND]],
      ["block-crouch-2",              [[[1801,  435,   81,   53], [ 35,  49], 14], PushBox.Blanka.CROUCH, HurtBox.Blanka.BEND]],
      ["block-crouch-3",              [[[1801,  435,   81,   53], [ 35,  49], 14], PushBox.Blanka.CROUCH, HurtBox.Blanka.BEND]],

      ["hit-face-1",                  [[[1613, 1522,   88,  101], [ 53,  96], 14], PushBox.Blanka.IDLE, [[ -38,  -94,   28,   24], [ -24,  -72,   54,   40], [ -24,  -35,   54,   36]]]],
      ["hit-face-2",                  [[[1723, 1525,  101,   98], [ 71,  94], 14], PushBox.Blanka.IDLE, [[ -64,  -92,   28,   24], [ -66,  -72,   42,   36], [ -24,  -35,   54,   36]]]],
      ["hit-face-3",                  [[[1846, 1537,  120,   86], [ 89,  82], 14], PushBox.Blanka.IDLE, [[ -84,  -79,   28,   24], [ -66,  -72,   42,   36], [ -24,  -35,   54,   36]]]],
      ["hit-face-4",                  [[[1988, 1537,   85,   86], [ 44,  82], 14], PushBox.Blanka.IDLE, [[ -19,  -76,   28,   24], [ -41,  -62,   38,   38], [ -24,  -35,   54,   36]]]],

      ["hit-stomach-1",               [[[2177, 1538,   96,   85], [ 40,  81], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE]],
      ["hit-stomach-2",               [[[2295, 1544,  100,   79], [ 48,  75], 14], PushBox.Blanka.IDLE, [[ -11,  -61,   28,   24], [ -41,  -62,   38,   38], [ -24,  -35,   54,   36]]]],
      ["hit-stomach-3",               [[[2417, 1551,  106,   72], [ 58,  68], 14], PushBox.Blanka.IDLE, [[ -11,  -61,   28,   24], [ -41,  -62,   38,   38], [ -24,  -35,   54,   36]]]],
      ["hit-stomach-4",               [[[1202, 2025,   96,   90], [ 38,  86], 13], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE]],
      ["hit-stomach-5",               [[[1988, 1537,   85,   86], [ 44,  82], 14], PushBox.Blanka.IDLE, [[ -19,  -76,   28,   24], [ -41,  -62,   38,   38], [ -24,  -35,   54,   36]]]],

      ["hit-crouch-1",                [[[ 173, 1710,   84,   93], [ 39,  89], 14], PushBox.Blanka.CROUCH, [[ -27,  -88,   28,   24], [ -33,  -66,   36,   32], [ -25,  -25,   54,   26]]]],
      ["hit-crouch-2",                [[[ 173, 1710,   84,   93], [ 39,  89], 14], PushBox.Blanka.CROUCH, [[ -27,  -88,   28,   24], [ -33,  -66,   36,   32], [ -25,  -25,   54,   26]]]],
      ["hit-crouch-3",                [[[ 279, 1713,  101,   90], [ 59,  86], 14], PushBox.Blanka.CROUCH, [[ -52,  -84,   28,   24], [ -33,  -66,   36,   32], [ -25,  -25,   54,   26]]]],
      ["hit-crouch-4",                [[[ 173, 1710,   84,   93], [ 39,  89], 14], PushBox.Blanka.CROUCH, [[ -27,  -88,   28,   24], [ -33,  -66,   36,   32], [ -25,  -25,   54,   26]]]],
      ["hit-crouch-5",                [[[ 279, 1713,  101,   90], [ 59,  86], 14], PushBox.Blanka.CROUCH, [[ -52,  -84,   28,   24], [ -33,  -66,   36,   32], [ -25,  -25,   54,   26]]]],
      ["hit-crouch-6",                [[[ 402, 1725,  109,   78], [ 68,  74], 14], PushBox.Blanka.CROUCH, [[ -65,  -70,   28,   24], [ -33,  -66,   36,   32], [ -25,  -25,   54,   26]]]],

      ["stun-1",                      [[[  84, 1856,   72,  106], [ 43, 102], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE]],
      ["stun-2",                      [[[ 178, 1855,   78,  107], [ 43, 105], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE]],
      ["stun-3",                      [[[ 278, 1858,   84,  104], [ 42, 107], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE]],
      ["stun-4",                      [[[ 384, 1855,   78,  107], [ 35, 105], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE]],
      ["stun-5",                      [[[ 484, 1856,   72,  106], [ 29, 102], 14], PushBox.Blanka.IDLE, HurtBox.Blanka.IDLE]],

      ["hurt-air-1",                  [[[2177, 1538,   96,   85], [ 40,  81], 13], PushBox.Blanka.IDLE]],
      ["hurt-air-2",                  [[[ 866, 1741,  144,   62], [ 76,  83], 13], PushBox.Blanka.JUMP]],
      ["hurt-air-3",                  [[[ 429,  775,   76,   59], [ 34,  91], 13], PushBox.Blanka.JUMP]],
      ["hurt-air-4",                  [[[ 340,  766,   67,   68], [ 31,  96], 13], PushBox.Blanka.JUMP]],
      ["hurt-air-5",                  [[[1427, 1567,   82,   56], [ 40,  85], 13], PushBox.Blanka.JUMP]],
      ["hurt-air-6",                  [[[1317, 1568,   88,   55], [ 41,  83], 13], PushBox.Blanka.JUMP]],
      ["hurt-air-7",                  [[[1219, 1564,   76,   59], [ 32,  88], 13], PushBox.Blanka.JUMP]],
      ["hurt-air-8",                  [[[1130, 1555,   67,   68], [ 25,  91], 13], PushBox.Blanka.JUMP]],
      ["hurt-air-9",                  [[[1026, 1567,   82,   56], [ 33,  91], 13], PushBox.Blanka.JUMP]],
      ["hurt-air-10",                 [[[ 916, 1568,   88,   55], [ 39,  91], 13], PushBox.Blanka.JUMP]],
      ["hurt-air-11",                 [[[1834, 1735,  127,   68], [ 59,  93], 13], PushBox.Blanka.JUMP]],
      ["hurt-air-12",                 [[[1227,  914,  122,  100], [ 35, 105], 13], PushBox.Blanka.JUMP]],
      ["hurt-air-13",                 [[[1371,  886,   88,  128], [ 43, 123], 13], PushBox.Blanka.IDLE]],
      ["hurt-air-14",                 [[[1481,  915,  138,   99], [ 94,  94], 13], PushBox.Blanka.IDLE]],
      ["hurt-air-15",                 [[[1641,  944,  103,   70], [ 59,  72], 13], PushBox.Blanka.IDLE]],

      ["sweep-fall-1",                [[[ 704, 1874,   87,   88], [ 44, 120], 13], PushBox.Blanka.JUMP, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["sweep-fall-2",                [[[ 813, 1878,  101,   84], [ 66,  92], 13], PushBox.Blanka.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["sweep-fall-3",                [[[ 936, 1881,  110,   81], [ 77,  65], 14], PushBox.Blanka.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["sweep-fall-4",                [[[1068, 1907,  161,   55], [ 83,  64], 14], PushBox.Blanka.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["sweep-fall-5",                [[[1251, 1923,  177,   39], [ 97,  30], 14], PushBox.Blanka.CROUCH, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],

      ["sweep-grounded-1",            [[[1251, 1923,  177,   39], [ 97,  30], 14], PushBox.Blanka.CROUCH, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],

      ["knockdown-1",                 [[[2177, 1538,   96,   85], [ 40,  81], 14], PushBox.Blanka.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["knockdown-2",                 [[[2295, 1544,  100,   79], [ 48,  75], 14], PushBox.Blanka.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["knockdown-3",                 [[[1834, 1735,  127,   68], [ 59,  93], 13]]],
      ["knockdown-4",                 [[[ 461, 2030,   96,   85], [ 40,  88], 13]]],

      ["getup-1",                     [[[1576, 1896,  141,   66], [ 96,  63], 14], PushBox.Blanka.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["getup-2",                     [[[1739, 1863,  104,   99], [ 57,  96], 14], PushBox.Blanka.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["getup-3",                     [[[1865, 1856,   92,  106], [ 50, 103], 14], PushBox.Blanka.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["getup-4",                     [[[1979, 1872,  125,   90], [ 79,  90], 14], PushBox.Blanka.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["getup-5",                     [[[ 148,   47,   97,   95], [ 36,  91], 14], PushBox.Blanka.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],

      ["ko-airborne-1",               [[[2177, 1538,   96,   85], [ 40,  81], 14]]],
      ["ko-airborne-2",               [[[1930, 2049,  118,   66], [ 54,  93], 13]]],

      ["ko-impact-1",                 [[[2219, 2063,  163,   52], [ 85,  49], 14]]],

      ["ko-bounce-1",                 [[[1834, 1735,  127,   68], [ 59,  93], 14]]],

      ["ko-grounded-1",               [[[1251, 1923,  177,   39], [ 97,  30], 14]]],

      ["winner-pose-1",               [[[ 377, 2358,   80,  113], [ 36, 109], 14]]],
      ["winner-pose-2",               [[[ 479, 2341,   94,  130], [ 63, 126], 14]]],
      ["winner-pose-3",               [[[ 595, 2320,   87,  151], [ 56, 147], 14]]],
      ["winner-pose-4",               [[[1546, 2385,   93,   86], [ 37, 118], 13]]],
      ["winner-pose-5",               [[[ 916, 1568,   88,   55], [ 39, 115], 13]]],
      ["winner-pose-6",               [[[ 429,  775,   76,   59], [ 34, 115], 13]]],
      ["winner-pose-7",               [[[ 340,  766,   67,   68], [ 31, 108], 13]]],
      ["winner-pose-8",               [[[1958, 2385,   93,   86], [ 56, 110], 13]]],
      ["winner-pose-9",               [[[ 214,  764,  104,   70], [ 59,  77], 13]]],

      ["loser-pose-1",                [[[1437,  401,   80,   87], [ 43,  84], 14]]],

      ["burned-1",                    [[[ 398, 2548,  119,   69], [ 57,  79], 0]]],
      ["burned-2",                    [[[ 539, 2546,  121,   71], [ 57,  80], 0]]],
      ["burned-3",                    [[[ 682, 2546,  119,   71], [ 57,  80], 0]]],
      ["burned-shadow",               [[[1199, 2558,  118,   59], [ 57,  69], 0]]],
      ["burned-blue-1",               [[[1715, 2548,  119,   69], [ 57,  79], 0]]],
      ["burned-blue-2",               [[[1856, 2546,  121,   71], [ 57,  80], 0]]],
      ["burned-blue-3",               [[[1999, 2546,  119,   71], [ 57,  80], 0]]],

      ["thrown-fall",                 [[[1834, 1735,  127,   68], [ 59,  93], 13], PushBox.Blanka.JUMP]],
      ["thrown-1",                    [[[ 834, 1369,   91,  101], [ 42,  97], 13]]],
      ["thrown-2",                    [[[1613, 1522,   88,  101], [ 53,  96], 13]]],
      ["thrown-3",                    [[[1723, 1525,  101,   98], [ 71,  94], 13]]],
      ["thrown-4",                    [[[1846, 1537,  120,   86], [ 89,  82], 13]]],
      ["thrown-5",                    [[[2177, 1538,   96,   85], [ 40,  81], 13]]],
      ["thrown-6",                    [[[2295, 1544,  100,   79], [ 48,  75], 13]]],
      ["thrown-7",                    [[[2417, 1551,  106,   72], [ 58,  68], 13]]],
      ["thrown-8",                    [[[1988, 1537,   85,   86], [ 44,  82], 13]]],
      ["thrown-9",                    [[[1834, 1735,  127,   68], [ 59,  93], 13]]],
      ["thrown-10",                   [[[2219, 2063,  163,   52], [ 85,  49], 13]]],
      ["thrown-11",                   [[[ 266, 2167,   91,  101], [ 42,  88], 13]]],
      ["thrown-12",                   [[[ 379, 2167,   88,  101], [ 53,  89], 13]]],
      ["thrown-13",                   [[[ 489, 2170,  101,   98], [ 71,  88], 13]]],
      ["thrown-14",                   [[[ 612, 2182,  120,   86], [ 89,  88], 13]]],
      ["thrown-15",                   [[[ 754, 2178,   96,   90], [ 38,  88], 13]]],
      ["thrown-16",                   [[[ 461, 2030,   96,   85], [ 40,  88], 13]]],
      ["thrown-17",                   [[[ 990, 2189,  100,   79], [ 48,  88], 13]]],
      ["thrown-18",                   [[[1420, 2196,  106,   72], [ 58,  88], 13]]],
      ["thrown-19",                   [[[1548, 2182,   85,   86], [ 44,  88], 13]]],
      ["thrown-20",                   [[[1655, 2202,  118,   66], [ 54,  37], 13]]],
      ["thrown-21",                   [[[1795, 2200,  127,   68], [ 59,  -1], 13]]],
      ["thrown-22",                   [[[1944, 2216,  163,   52], [ 85,  39], 13]]],
      ["thrown-23",                   [[[2129, 2229,  177,   39], [ 97,  45], 13]]],
      ["thrown-24",                   [[[2328, 2170,   78,   98], [ 40,  88], 13]]],
      ["thrown-grounded-1",           [[[1251, 1923,  177,   39], [ 97,  30], 13], PushBox.Blanka.CROUCH, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],

      ["throw-1",                     [[[ 929,  954,   91,   60], [ 15,  98], 14]]],
      ["throw-2",                     [[[1042,  961,  163,   53], [ 50, 101], 14]]],
      ["throw-3",                     [[[1227,  914,  122,  100], [ 35, 105], 14]]],
      ["throw-4",                     [[[1371,  886,   88,  128], [ 43, 123], 14]]],
      ["throw-5",                     [[[1481,  915,  138,   99], [ 94,  94], 14]]],
      ["throw-6",                     [[[1641,  944,  103,   70], [ 59,  72], 14]]],

      ["electric-thunder-1",          [[[ 159, 1548,   93,   75], [ 43,  71], 0], PushBox.Blanka.CROUCH, [[  14,  -34,   44,   30], [ -25,  -52,   54,   30], [ -25,  -25,   54,   26]], [ -43,  -66,   96,   66]]],
      ["electric-thunder-2",          [[[ 274, 1551,   86,   72], [ 36,  68], 0], PushBox.Blanka.CROUCH, [[  14,  -34,   44,   30], [ -25,  -52,   54,   30], [ -25,  -25,   54,   26]], [ -43,  -66,   96,   66]]],
      ["electric-thunder-3",          [[[ 382, 1536,  136,   87], [ 59,  82], 0], PushBox.Blanka.CROUCH, [[  14,  -34,   44,   30], [ -25,  -52,   54,   30], [ -25,  -25,   54,   26]], [ -43,  -66,   96,   66]]],
      ["electric-thunder-4",          [[[ 540, 1560,   85,   63], [ 36,  59], 0], PushBox.Blanka.CROUCH, [[  14,  -34,   44,   30], [ -25,  -52,   54,   30], [ -25,  -25,   54,   26]], [ -43,  -66,   96,   66]]],

      ["bite-1",                      [[[ 578,  228,   93,   87], [ 36,  83], 0]]],
      ["bite-2",                      [[[1571, 1366,   88,  104], [ 17, 111], 0]]],
      ["bite-3",                      [[[1681, 1375,   82,   95], [  4, 102], 0]]],
      ["bite-4",                      [[[1785, 1399,   78,   71], [  8,  89], 0]]],
      ["bite-5",                      [[[1885, 1384,   93,   86], [ 19, 105], 0]]],

      ["bite-end-1",                  [[[1681, 1375,   82,   95], [  4, 102], 14]]],
      ["bite-end-2",                  [[[1571, 1366,   88,  104], [ 17, 111], 14]]],

      ["rolling-attack-1",            [[[ 340,  766,   67,   68], [ 31, 100], 13], [  -2,  -88,    2,  168], [[   0,    0,    0,    0], [ -19,  -90,   52,   52], [   0,    0,    0,    0]], [ -25,  -97,   62,   62]]],
      ["rolling-attack-2",            [[[ 429,  775,   76,   59], [ 34,  95], 13], [  -2,  -88,    2,  168], [[   0,    0,    0,    0], [ -19,  -90,   52,   52], [   0,    0,    0,    0]], [ -25,  -97,   62,   62]]],
      ["rolling-attack-3",            [[[ 916, 1568,   88,   55], [ 39,  91], 13], [  -2,  -88,    2,  168], [[   0,    0,    0,    0], [ -19,  -90,   52,   52], [   0,    0,    0,    0]], [ -25,  -97,   62,   62]]],
      ["rolling-attack-4",            [[[1026, 1567,   82,   56], [ 35,  95], 13], [  -2,  -88,    2,  168], [[   0,    0,    0,    0], [ -19,  -90,   52,   52], [   0,    0,    0,    0]], [ -25,  -97,   62,   62]]],
      ["rolling-attack-5",            [[[1130, 1555,   67,   68], [ 26,  95], 13], [  -2,  -88,    2,  168], [[   0,    0,    0,    0], [ -19,  -90,   52,   52], [   0,    0,    0,    0]], [ -25,  -97,   62,   62]]],
      ["rolling-attack-6",            [[[1219, 1564,   76,   59], [ 34,  92], 13], [  -2,  -88,    2,  168], [[   0,    0,    0,    0], [ -19,  -90,   52,   52], [   0,    0,    0,    0]], [ -25,  -97,   62,   62]]],
      ["rolling-attack-7",            [[[1317, 1568,   88,   55], [ 41,  87], 13], [  -2,  -88,    2,  168], [[   0,    0,    0,    0], [ -19,  -90,   52,   52], [   0,    0,    0,    0]], [ -25,  -97,   62,   62]]],
      ["rolling-attack-8",            [[[1427, 1567,   82,   56], [ 39,  89], 13], [  -2,  -88,    2,  168], [[   0,    0,    0,    0], [ -19,  -90,   52,   52], [   0,    0,    0,    0]], [ -25,  -97,   62,   62]]],

      ["electric-thunder-5",          [[[ 159, 1548,   93,   75], [ 43,  71], 0], PushBox.Blanka.CROUCH, [[  14,  -34,   44,   30], [ -25,  -52,   54,   30], [ -25,  -25,   54,   26]], [ -52,  -79,  114,   80]]],
      ["electric-thunder-6",          [[[ 274, 1551,   86,   72], [ 36,  68], 0], PushBox.Blanka.CROUCH, [[  14,  -34,   44,   30], [ -25,  -52,   54,   30], [ -25,  -25,   54,   26]], [ -52,  -79,  114,   80]]],
      ["electric-thunder-7",          [[[ 382, 1536,  136,   87], [ 59,  82], 0], PushBox.Blanka.CROUCH, [[  14,  -34,   44,   30], [ -25,  -52,   54,   30], [ -25,  -25,   54,   26]], [ -52,  -79,  114,   80]]],
      ["electric-thunder-8",          [[[ 540, 1560,   85,   63], [ 36,  59], 0], PushBox.Blanka.CROUCH, [[  14,  -34,   44,   30], [ -25,  -52,   54,   30], [ -25,  -25,   54,   26]], [ -52,  -79,  114,   80]]],
    ]);

    this.animations = {
      [FighterState.IDLE]: [
        ["idle-1",  8], ["idle-2",  8], ["idle-3",  8],
        ["idle-2",  8],
      ],

      [FighterState.WALK_FORWARD]: [
        ["forwards-1",  5], ["forwards-2",  5], ["forwards-3",  5],
        ["forwards-4",  5], ["forwards-5",  5], ["forwards-6",  5],
        ["forwards-7",  5], ["forwards-8",  5],
      ],

      [FighterState.WALK_BACKWARD]: [
        ["backwards-1",  5], ["backwards-2",  5], ["backwards-3",  5],
        ["backwards-4",  5], ["backwards-5",  5], ["backwards-6",  5],
        ["backwards-7",  5], ["backwards-8",  5],
      ],

      [FighterState.JUMP_START]: [
        ["jump-start-1",  1], ["jump-start-2",  1], ["jump-start-3",  1],
        ["jump-start-2",  2],
        ["jump-start-2", FrameDelay.TRANSITION],
      ],

      [FighterState.JUMP_START_FORWARD]: [
        ["jump-start-1",  1], ["jump-start-2",  1], ["jump-start-3",  1],
        ["jump-start-2",  1],
        ["jump-start-2", FrameDelay.TRANSITION],
      ],

      [FighterState.JUMP_UP]: [
        ["jump-up-1", 10], ["jump-up-2",  4], ["jump-up-3",  4],
        ["jump-up-4",  6], ["jump-up-3",  4], ["jump-up-2",  4],
        ["jump-up-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_FORWARD]: [
        ["jump-forward-1",  4], ["jump-forward-2",  4], ["jump-up-3",       4],
        ["jump-up-4",       4], ["jump-forward-3",  4], ["jump-forward-4",  4],
        ["jump-forward-5",  4], ["jump-forward-4",  4], ["jump-forward-3",  4],
        ["jump-up-4",       4], ["jump-up-3",       4], ["jump-forward-2",  4],
        ["jump-forward-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_BACKWARD]: [
        ["jump-backward-1", 10], ["jump-backward-2",  4], ["jump-up-3",        4],
        ["jump-up-4",        6], ["jump-up-3",        4], ["jump-backward-2",  4],
        ["jump-backward-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_LAND]: [
        ["crouch-1",  2], ["crouch-1",  5],
        ["crouch-1", FrameDelay.TRANSITION],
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
        ["idle-turn-3",  2], ["idle-turn-2",  2], ["idle-turn-1",  2],
        ["idle-1",      FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_TURN]: [
        ["crouch-turn-3",  2], ["crouch-turn-2",  2], ["crouch-turn-1",  2],
        ["crouch-3",      FrameDelay.TRANSITION],
      ],

      [FighterState.LIGHT_PUNCH]: [
        ["idle-1",  2], ["light-punch-1",  2], ["light-punch-2",  3],
        ["light-punch-3",  4], ["light-punch-4",  3], ["light-punch-1",  3],
        ["idle-1", FrameDelay.TRANSITION],
      ],

      [FighterState.LIGHT_PUNCH_CLOSE]: [
        ["idle-1",  2], ["light-punch-close-5",  2], ["light-punch-close-2",  2],
        ["light-punch-close-3",  4], ["light-punch-close-4",  2], ["light-punch-close-5",  2],
        ["idle-1", FrameDelay.TRANSITION],
      ],

      [FighterState.MEDIUM_PUNCH]: [
        ["idle-1",  3], ["medium-punch-1",  2], ["medium-punch-2",  2],
        ["medium-punch-3",  3], ["medium-punch-4",  3],
        ["idle-1", FrameDelay.TRANSITION],
      ],

      [FighterState.MEDIUM_PUNCH_CLOSE]: [
        ["light-punch-close-1",  2], ["medium-punch-close-1",  4], ["light-punch-close-1",  2],
        ["idle-1", FrameDelay.TRANSITION],
      ],

      [FighterState.HEAVY_PUNCH]: [
        ["idle-1",  2], ["heavy-punch-1",  3], ["heavy-punch-2",  4],
        ["heavy-punch-3",  6], ["heavy-punch-4", 10], ["heavy-punch-1",  7],
        ["idle-1", FrameDelay.TRANSITION],
      ],

      [FighterState.HEAVY_PUNCH_CLOSE]: [
        ["heavy-punch-close-1",  5], ["heavy-punch-close-2",  5], ["heavy-punch-close-3",  5],
        ["heavy-punch-close-4",  2], ["heavy-punch-close-5",  2], ["heavy-punch-close-6",  2],
        ["heavy-punch-close-7",  6], ["heavy-punch-close-8",  3], ["heavy-punch-close-3",  5],
        ["heavy-punch-close-4",  2], ["heavy-punch-close-5",  2], ["heavy-punch-close-6",  2],
        ["heavy-punch-close-9",  6], ["heavy-punch-close-8",  3], ["heavy-punch-close-1",  5],
        ["heavy-punch-close-10",  5], ["heavy-punch-close-1",  5],
        ["idle-1", FrameDelay.TRANSITION],
      ],

      [FighterState.LIGHT_KICK]: [
        ["idle-1",  2], ["light-kick-1",  2], ["light-kick-2",  2],
        ["light-kick-3",  4], ["light-kick-2",  3], ["light-kick-1",  3],
        ["idle-1", FrameDelay.TRANSITION],
      ],

      [FighterState.LIGHT_KICK_CLOSE]: [
        ["light-kick-close-1",  3], ["light-kick-close-2",  3], ["light-kick-close-3",  3],
        ["light-kick-close-4",  2], ["light-kick-close-5",  2], ["light-kick-close-6",  4],
        ["light-kick-close-5",  3], ["light-kick-close-4",  3], ["light-kick-close-3",  3],
        ["heavy-punch-close-1",  3],
        ["idle-1", FrameDelay.TRANSITION],
      ],

      [FighterState.MEDIUM_KICK]: [
        ["idle-1",  2], ["medium-kick-1",  2], ["medium-kick-2",  2],
        ["medium-kick-3",  4], ["medium-kick-2",  3], ["medium-kick-1",  3],
        ["idle-1", FrameDelay.TRANSITION],
      ],

      [FighterState.MEDIUM_KICK_CLOSE]: [
        ["light-kick-close-1",  3], ["light-kick-close-2",  3], ["light-kick-close-3",  3],
        ["light-kick-close-4",  2], ["medium-kick-close-1",  2], ["medium-kick-close-2",  4],
        ["light-kick-close-5",  3], ["light-kick-close-4",  3], ["light-kick-close-3",  3],
        ["heavy-punch-close-1",  3],
        ["idle-1", FrameDelay.TRANSITION],
      ],

      [FighterState.HEAVY_KICK]: [
        ["idle-1",  3], ["heavy-kick-1",  3], ["heavy-kick-2",  6],
        ["heavy-kick-3",  5], ["heavy-kick-4",  5], ["heavy-kick-5",  5],
        ["heavy-kick-6",  5], ["heavy-punch-close-1",  5],
        ["idle-1", FrameDelay.TRANSITION],
      ],

      [FighterState.HEAVY_KICK_CLOSE]: [
        ["idle-1",  2], ["heavy-kick-close-1",  2], ["heavy-kick-close-2",  3],
        ["heavy-kick-close-3",  4], ["heavy-kick-close-2", 10], ["heavy-kick-close-1",  7],
        ["idle-1", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_LIGHT_PUNCH]: [
        ["crouch-light-punch-1",  2], ["crouch-light-punch-2",  2], ["crouch-light-punch-3",  4],
        ["crouch-light-punch-4",  3], ["crouch-light-punch-3",  3], ["crouch-light-punch-2",  3],
        ["crouch-light-punch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_MEDIUM_PUNCH]: [
        ["crouch-medium-punch-1",  3], ["crouch-medium-punch-2",  3], ["crouch-medium-punch-3",  3],
        ["crouch-medium-punch-4",  7], ["crouch-medium-punch-5",  3], ["crouch-medium-punch-2",  3],
        ["crouch-medium-punch-1",  3],
        ["crouch-light-punch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_HEAVY_PUNCH]: [
        ["crouch-heavy-punch-1",  3], ["crouch-heavy-punch-2",  4], ["crouch-heavy-punch-3",  6],
        ["crouch-heavy-punch-2", 10], ["crouch-heavy-punch-1",  7],
        ["crouch-light-punch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_LIGHT_KICK]: [
        ["crouch-light-kick-1",  2], ["crouch-light-kick-2",  2], ["crouch-light-kick-3",  4],
        ["crouch-light-kick-2",  3], ["crouch-light-kick-1",  3],
        ["crouch-light-punch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_MEDIUM_KICK]: [
        ["crouch-light-kick-1",  2], ["crouch-light-kick-2",  2], ["crouch-medium-kick-1",  4],
        ["crouch-light-kick-2",  3], ["crouch-light-kick-1",  3],
        ["crouch-light-punch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_HEAVY_KICK]: [
        ["heavy-punch-close-10",  2], ["heavy-kick-close-1",  2], ["heavy-kick-close-2",  3],
        ["crouch-heavy-kick-1",  4], ["heavy-kick-close-2", 10], ["heavy-kick-close-1",  7],
        ["heavy-punch-close-10", FrameDelay.TRANSITION],
      ],

      [FighterState.JUMP_UP_LIGHT_PUNCH]: [
        ["jump-up-light-punch-1",  2], ["jump-up-light-punch-2",  3], ["jump-up-light-punch-3", 20],
        ["jump-up-light-punch-2",  3], ["jump-up-light-punch-1",  3],
        ["jump-up-light-punch-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_UP_MEDIUM_PUNCH]: [
        ["jump-up-light-punch-1",  2], ["jump-up-light-punch-2",  3], ["jump-up-medium-punch-1", 12],
        ["jump-up-light-punch-2",  3], ["jump-up-light-punch-1",  3],
        ["jump-up-light-punch-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_UP_HEAVY_PUNCH]: [
        ["jump-up-heavy-punch-1",  2], ["jump-up-heavy-punch-2",  3], ["jump-up-heavy-punch-3",  6],
        ["jump-up-heavy-punch-2",  3], ["jump-up-heavy-punch-4",  3],
        ["jump-backward-2", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_DIAGONAL_LIGHT_PUNCH]: [
        ["jump-up-light-punch-1",  2], ["jump-up-light-punch-2",  3], ["jump-up-light-punch-3", 20],
        ["jump-up-light-punch-2",  3], ["jump-up-light-punch-1",  3],
        ["jump-up-light-punch-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_DIAGONAL_MEDIUM_PUNCH]: [
        ["jump-up-light-punch-1",  2], ["jump-up-light-punch-2",  3], ["jump-up-medium-punch-1", 12],
        ["jump-up-light-punch-2",  3], ["jump-up-light-punch-1",  3],
        ["jump-up-light-punch-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_DIAGONAL_HEAVY_PUNCH]: [
        ["jump-roll-heavy-punch-1",  2], ["jump-roll-heavy-punch-2",  3], ["jump-roll-heavy-punch-3",  6],
        ["jump-roll-heavy-punch-4",  3],
        ["jump-roll-heavy-punch-4", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_UP_LIGHT_KICK]: [
        ["jump-up-light-kick-1",  2], ["jump-up-light-kick-2",  3], ["jump-up-light-kick-3", 20],
        ["jump-up-light-kick-2",  3],
        ["jump-up-light-kick-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_UP_MEDIUM_KICK]: [
        ["jump-up-medium-kick-1",  2], ["jump-up-medium-kick-2",  3], ["jump-up-medium-kick-3", 12],
        ["jump-up-light-kick-2",  3],
        ["jump-up-light-kick-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_UP_HEAVY_KICK]: [
        ["jump-up-heavy-kick-1",  2], ["jump-up-heavy-kick-2",  3], ["jump-up-heavy-kick-3",  6],
        ["jump-up-heavy-kick-2",  3],
        ["jump-up-heavy-kick-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_DIAGONAL_LIGHT_KICK]: [
        ["jump-up-light-kick-1",  2], ["jump-up-light-kick-2",  3], ["jump-roll-light-kick-1", 20],
        ["jump-up-light-kick-2",  3],
        ["jump-up-light-kick-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_DIAGONAL_MEDIUM_KICK]: [
        ["jump-up-medium-kick-1",  2], ["jump-up-medium-kick-2",  3], ["jump-roll-medium-kick-1", 12],
        ["jump-up-light-kick-2",  3],
        ["jump-up-light-kick-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_DIAGONAL_HEAVY_KICK]: [
        ["jump-up-heavy-kick-1",  2], ["jump-up-heavy-kick-2",  3], ["jump-roll-heavy-kick-1",  6],
        ["jump-up-heavy-kick-2",  3],
        ["jump-up-heavy-kick-1", FrameDelay.FREEZE],
      ],

      [FighterState.BLOCK_STAND]: [
        ["block-stand-1",  3],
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
        ["block-crouch-1",  3],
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
        ["hit-crouch-4", FIGHTER_HURT_DELAY], ["hit-crouch-4",  8], ["hit-crouch-5",  4],
        ["hit-crouch-6", FrameDelay.FREEZE],
      ],

      [FighterState.SWEEP_FALL]: [
        ["sweep-fall-1",  6], ["sweep-fall-2",  6], ["sweep-fall-3",  8],
        ["sweep-fall-4",  6],
        ["sweep-fall-5", FrameDelay.FREEZE],
      ],

      [FighterState.SWEEP_GROUNDED]: [
        ["sweep-grounded-1", FrameDelay.FREEZE],
      ],

      [FighterState.GETUP]: [
        ["getup-1",  6], ["getup-2",  6], ["getup-3",  6],
        ["getup-4",  6],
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
        ["hit-stomach-3",  4], ["hit-stomach-5",  9],
        ["hit-stomach-5", FrameDelay.TRANSITION],
      ],

      [FighterState.HURT_AIR]: [
        ["hurt-air-1",  3 + FIGHTER_HURT_DELAY], ["hurt-air-2",  14], ["hurt-air-3",   2],
        ["hurt-air-4",   2], ["hurt-air-5",   2], ["hurt-air-6",   2],
        ["hurt-air-7",   2], ["hurt-air-8",   2], ["hurt-air-9",   2],
        ["hurt-air-10",  2], ["hurt-air-11",  4], ["hurt-air-12",  4],
        ["hurt-air-13",  4], ["hurt-air-14",  4],
        ["hurt-air-15", FrameDelay.FREEZE],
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
        ["winner-pose-1",  7], ["winner-pose-1",  1, "blanka-scream"], ["winner-pose-2",  8],
        ["winner-pose-3", 11], ["winner-pose-2",  8], ["winner-pose-3", 11],
        ["winner-pose-2",  8], ["winner-pose-1",  7], ["winner-pose-1",  1, "blanka-scream"],
        ["winner-pose-2",  8], ["winner-pose-3", 11], ["winner-pose-2",  8],
        ["winner-pose-3", 11], ["winner-pose-2",  8], ["winner-pose-1",  7],
        ["winner-pose-1",  1, "blanka-scream"], ["winner-pose-2",  8], ["winner-pose-3", 11],
        ["winner-pose-2",  8],
        ["winner-pose-3", FrameDelay.FREEZE],
      ],

      [FighterState.WINNER_POSE_2]: [
        ["crouch-3",  5], ["jump-land-2",  5], ["jump-land-1",  5],
        ["jump-land-2",  5], ["jump-land-1",  5], ["jump-up-1",  5],
        ["winner-pose-4",  3], ["winner-pose-5",  3], ["winner-pose-6",  3],
        ["winner-pose-7",  3], ["winner-pose-8",  3], ["winner-pose-9",  3],
        ["jump-land-1",  5], ["jump-land-2",  5], ["crouch-3",  5],
        ["jump-land-2",  5], ["jump-land-1",  5], ["idle-1",  5],
      ],

      [FighterState.LOSER_POSE]: [
        ["loser-pose-1", FrameDelay.FREEZE],
      ],

      [FighterState.DRAW_POSE]: [
        ["loser-pose-1", FrameDelay.FREEZE],
      ],

      [FighterState.BLOCK_STAND_RELEASE]: [
        ["block-stand-1",  3], ["block-stand-1",  3],
        ["block-stand-1", FrameDelay.TRANSITION],
      ],

      [FighterState.BLOCK_CROUCH_RELEASE]: [
        ["block-crouch-1",  3], ["block-crouch-1",  3],
        ["block-crouch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.STUN]: [
        ["stun-1", 16], ["stun-2", 16], ["stun-3", 16],
        ["stun-4", 16], ["stun-5", 16], ["stun-4", 16],
        ["stun-3", 16], ["stun-2", 16],
      ],

      ...BurnAnimations,

      [FighterState.THROWN_FALL]: [
        ["thrown-fall", FrameDelay.FREEZE], ["thrown-16", FrameDelay.FREEZE],
        ["ko-impact-1",  4], ["ko-impact-1", FrameDelay.TRANSITION],
        ["ko-bounce-1", FrameDelay.FREEZE], ["ko-grounded-1", FrameDelay.FREEZE],
      ],

      [FighterState.THROWN]: [
        ["thrown-1",  8], ["thrown-2",  8], ["thrown-3",  8],
        ["thrown-4",  8], ["hit-stomach-4",  8], ["thrown-5",  8],
        ["thrown-6",  8], ["thrown-7",  8], ["thrown-8",  8],
        ["ko-airborne-2",  8], ["thrown-9",  8], ["thrown-10",  8],
        ["thrown-grounded-1",  8], ["thrown-11",  8], ["thrown-12",  8],
        ["thrown-13",  8], ["thrown-14",  8], ["thrown-15",  8],
        ["thrown-16",  8], ["thrown-17",  8], ["thrown-18",  8],
        ["thrown-19",  8], ["thrown-20",  8], ["thrown-21",  8],
        ["thrown-22",  8], ["thrown-23",  8], ["thrown-24",  2],
        ["thrown-24", FrameDelay.TRANSITION],
      ],

      [FighterState.KNOCKDOWN]: [
        ["knockdown-1",  4],
        ["knockdown-2", FrameDelay.FREEZE],
      ],

      [FighterState.KNOCKDOWN_1]: [
        ["knockdown-3",  8],
        ["knockdown-3", FrameDelay.TRANSITION],
      ],

      [FighterState.KNOCKDOWN_2]: [
        ["knockdown-1",  4], ["knockdown-2",  8],
        ["knockdown-2", FrameDelay.TRANSITION],
      ],

      [FighterState.KNOCKDOWN_3]: [
        ["hit-face-1",  4], ["hit-face-2",  8],
        ["hit-face-2", FrameDelay.TRANSITION],
      ],

      [FighterState.KNOCKDOWN_4]: [
        ["knockdown-4",  8],
        ["knockdown-4", FrameDelay.TRANSITION],
      ],

      [FighterState.JUMP_LAND_RECOVERY]: [
        ["jump-land-1",  4], ["jump-land-2",  4], ["jump-land-1",  4],
        ["idle-1",  8],
        ["idle-1", FrameDelay.TRANSITION],
      ],

      [FighterState.STAND]: [
        ["idle-1",  8],
        ["idle-1", FrameDelay.TRANSITION],
      ],

      [FighterState.THROW]: [
        ["idle-1",  3], ["throw-1",  3], ["throw-2",  6],
        ["throw-3",  5], ["throw-4",  5], ["throw-5",  5],
        ["throw-6",  5], ["jump-land-1",  5], ["idle-1",  5],
      ],

      [FighterState.ROCK_CRUSH]: [
        ["rock-crush-1",  4], ["rock-crush-2",  4], ["rock-crush-3",  4],
        ["rock-crush-4",  3], ["rock-crush-5",  2], ["rock-crush-6",  5],
        ["rock-crush-7",  4], ["rock-crush-2",  3],
        ["rock-crush-1", FrameDelay.TRANSITION],
      ],

      [FighterState.ELECTRIC_THUNDER_LIGHT]: [
        ["idle-1",  8, 'blanka-electricity'], ["electric-thunder-1",  4, 'blanka-electricity'], ["electric-thunder-2",  4],
        ["electric-thunder-1",  4, 'blanka-electricity'], ["electric-thunder-2",  4], ["electric-thunder-1",  4, 'blanka-electricity'],
        ["electric-thunder-2",  4], ["electric-thunder-3",  4, 'blanka-electricity'], ["electric-thunder-4",  4],
        ["electric-thunder-3",  4, 'blanka-electricity'], ["electric-thunder-4",  4], ["electric-thunder-3",  4, 'blanka-electricity'],
        ["electric-thunder-4",  4],
      ],

      [FighterState.ELECTRIC_THUNDER_MEDIUM]: [
        ["idle-1",  8, 'blanka-electricity'], ["electric-thunder-5",  2, 'blanka-electricity'], ["electric-thunder-6",  2],
        ["electric-thunder-5",  2], ["electric-thunder-6",  2], ["electric-thunder-5",  2, 'blanka-electricity'],
        ["electric-thunder-6",  2], ["electric-thunder-7",  2], ["electric-thunder-8",  2],
        ["electric-thunder-7",  2, 'blanka-electricity'], ["electric-thunder-8",  2], ["electric-thunder-7",  2],
        ["electric-thunder-8",  2],
      ],

      [FighterState.ELECTRIC_THUNDER_HEAVY]: [
        ["idle-1",  8, 'blanka-electricity'], ["electric-thunder-5",  1, 'blanka-electricity'], ["electric-thunder-6",  1],
        ["electric-thunder-5",  1], ["electric-thunder-6",  1], ["electric-thunder-5",  1],
        ["electric-thunder-6",  1], ["electric-thunder-7",  1], ["electric-thunder-8",  1],
        ["electric-thunder-7",  1, 'blanka-electricity'], ["electric-thunder-8",  1], ["electric-thunder-7",  1],
        ["electric-thunder-8",  1],
      ],

      [FighterState.BITE]: [
        ["bite-1",  8], ["bite-2",  8], ["bite-3",  8],
        ["bite-4",  1], ["bite-4",  7, "heavy-attack"], ["bite-5",  8],
      ],

      [FighterState.BITE_END]: [
        ["bite-end-1",  8], ["bite-end-2",  8], ["jump-land-1",  8],
        ["idle-1",  1],
        ["idle-1", FrameDelay.TRANSITION, "land"],
      ],

      [FighterState.ROLLING_ATTACK_LIGHT]: [
        ["rolling-attack-1",  1], ["rolling-attack-1",  2, 'medium-attack'], ["rolling-attack-2",  3],
        ["rolling-attack-3",  3], ["rolling-attack-4",  3], ["rolling-attack-5",  3],
        ["rolling-attack-6",  3], ["rolling-attack-7",  3], ["rolling-attack-8",  3],
      ],

      [FighterState.ROLLING_ATTACK_MEDIUM]: [
        ["rolling-attack-1",  1], ["rolling-attack-1",  1, 'medium-attack'], ["rolling-attack-2",  2],
        ["rolling-attack-3",  2], ["rolling-attack-4",  2], ["rolling-attack-5",  2],
        ["rolling-attack-6",  2], ["rolling-attack-7",  2], ["rolling-attack-8",  2],
      ],

      [FighterState.ROLLING_ATTACK_HEAVY]: [
        ["rolling-attack-1",  1], ["rolling-attack-2",  1, 'medium-attack'], ["rolling-attack-3",  1],
        ["rolling-attack-4",  1], ["rolling-attack-5",  1], ["rolling-attack-6",  1],
        ["rolling-attack-7",  1], ["rolling-attack-8",  1],
      ],
    };

    this.states[FighterState.LIGHT_PUNCH].closeAttack  = { range: 40, animation: FighterState.LIGHT_PUNCH_CLOSE };
    this.states[FighterState.MEDIUM_PUNCH].closeAttack = { range: 40, animation: FighterState.MEDIUM_PUNCH_CLOSE };
    this.states[FighterState.HEAVY_PUNCH].closeAttack  = { range: 40, animation: FighterState.HEAVY_PUNCH_CLOSE };
    this.states[FighterState.LIGHT_KICK].closeAttack   = { range: 43, animation: FighterState.LIGHT_KICK_CLOSE };
    this.states[FighterState.MEDIUM_KICK].closeAttack  = { range: 46, animation: FighterState.MEDIUM_KICK_CLOSE };
    this.states[FighterState.HEAVY_KICK].closeAttack   = { range: 50, animation: FighterState.HEAVY_KICK_CLOSE };

    this.states[FighterState.MEDIUM_PUNCH].directionalAttack = {
      isPressed: this.isHorizontalAttack.bind(this, 96),
      animation: FighterState.ROCK_CRUSH,
    };

    this.secondHitFrames = {
      [FighterState.MEDIUM_KICK_CLOSE]: 5,
      [FighterState.ROCK_CRUSH]:        4,
    };

    this.animationHitSounds = {
      [FighterState.LIGHT_KICK]:       this.hitStrengthSounds[FighterAttackStrength.LIGHT][FighterAttackType.PUNCH],
      [FighterState.MEDIUM_KICK]:      this.hitStrengthSounds[FighterAttackStrength.MEDIUM][FighterAttackType.PUNCH],
      [FighterState.HEAVY_KICK_CLOSE]: this.hitStrengthSounds[FighterAttackStrength.HEAVY][FighterAttackType.PUNCH],
    };

    this.addSpecialMove(SpecialMove.ROLLING_ATTACK, {
      motion: SpecialMoveMotion.CHARGE_BACK, attackType: FighterAttackType.PUNCH, charge: 70,
      update: this.handleRushState,
      damage: [28, 28, 28], score: 500,
      rush: { start: 1, stop: 51, recovery: 0, bounce: true },
    });

    this.addSpecialMove(SpecialMove.ELECTRIC_THUNDER, {
      motion: SpecialMoveMotion.RAPID, attackType: FighterAttackType.PUNCH, presses: 10,
      update: this.handleRapidAttackState,
      damage: [30, 38, 37], score: 500, duration: [42, 24, 18], loop: 1,
      effect: FighterState.ELECTROCUTED, hitSound: document.querySelector('audio#blanka-electricity-hit'),
    });

    this.throwMoves = {
      [FighterState.BITE]: {
        blood: [32, -85],
        box: ThrowBox.GROUND_LONG, fixed: true, pullIn: true, release: 130, damage: 26, score: 400,
        loop: 3, counter: 9, escape: 29, hitFrames: [4], end: FighterState.BITE_END,
        poses: {
          Chunli:  [[0, 59, 0, -1], [0, 59, 0, -1], [0, 59, 0, -1], [5, 44, -3, -1], [5, 44, -3, -1], [4, 44, -3, -1]],
          Dhalsim: [[0, 59, 0, -1], [0, 65, 11, -1], [0, 67, 7, -1], [0, 51, 17, -1], [0, 51, 17, -1], [1, 51, 17, -1]],
          EHonda:  [[0, 67, 0, -1], [0, 54, 10, -1], [0, 56, 8, -1], [1, 23, -3, -1], [1, 23, -3, -1], [2, 23, -3, -1]],
          Guile:   [[0, 64, 0, -1], [0, 64, 0, -1], [0, 64, 0, -1], [5, 64, 0, -1], [5, 64, 0, -1], [4, 64, 0, -1]],
          Ken:     [[4, 49, 0, -1], [4, 49, 0, -1], [4, 49, 0, -1], [5, 49, 0, -1], [5, 49, 0, -1], [4, 49, 0, -1]],
          Ryu:     [[4, 49, 0, -1], [4, 49, 0, -1], [4, 49, 0, -1], [5, 49, 0, -1], [5, 49, 0, -1], [4, 49, 0, -1]],
          Zangief: [[4, 70, 0, -1], [4, 70, 0, -1], [4, 70, 0, -1], [6, 72, 15, -1], [6, 72, 15, -1], [5, 72, 18, -1]],
        },
      },
    };

    this.states[FighterState.HEAVY_PUNCH].throw = FighterState.BITE;

    this.initialVelocity = {
      x: {
        [FighterState.WALK_FORWARD]:   135,
        [FighterState.WALK_BACKWARD]: -112.5,
        [FighterState.JUMP_FORWARD]:    896 / 256 * FPS,
        [FighterState.JUMP_BACKWARD]:  -920 / 256 * FPS,
      },
      jump: {
        [FighterState.JUMP_UP]:       -2848 / 256 * FPS,
        [FighterState.JUMP_FORWARD]:  -2816 / 256 * FPS,
        [FighterState.JUMP_BACKWARD]: -2880 / 256 * FPS,
      },
    };

    this.gravity          = 144 / 256 * FPS * FPS;
    this.jumpAcceleration =   5 / 256 * FPS * FPS;
  }

  handleJumpStartInit(time) {
    super.handleJumpStartInit(time);
    if (this.jumpState === FighterState.JUMP_FORWARD) this.currentAnimation = FighterState.JUMP_START_FORWARD;
  }
}
