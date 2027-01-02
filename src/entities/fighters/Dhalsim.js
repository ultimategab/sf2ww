import { FIGHTER_HURT_DELAY, FighterAttackReaction, FighterAttackStrength, FighterAttackType, FighterState, FrameDelay, BurnAnimations, HurtBox, PushBox, ThrowBox, SpecialMove, SpecialMoveMotion } from '../../constants/fighter.js';
import { Fighter } from './Fighter.js';
import * as control from '../../engine/InputHandler.js';
import { FPS, FRAME_TIME } from '../../constants/game.js';

export class Dhalsim extends Fighter {
  constructor(playerId, onAttackHit) {
    super(playerId, onAttackHit);
    this.image = document.querySelector('img[alt=\'dhalsim\']');

    this.frames = new Map([
      ["idle-1",                      [[[ 119,   53,   73,  100], [ 28,  97], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.IDLE]],
      ["idle-2",                      [[[ 214,   53,   68,  100], [ 28,  97], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.IDLE]],
      ["idle-3",                      [[[ 304,   57,   68,   96], [ 28,  93], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.IDLE]],
      ["idle-4",                      [[[ 394,   62,   73,   91], [ 28,  88], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.IDLE]],
      ["idle-5",                      [[[ 489,   63,   77,   90], [ 28,  87], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.IDLE]],
      ["idle-6",                      [[[ 588,   59,   75,   94], [ 28,  91], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.IDLE]],

      ["forwards-1",                  [[[ 947,   58,   87,   95], [ 45,  92], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.IDLE]],
      ["forwards-2",                  [[[ 846,   55,   79,   98], [ 38,  95], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.IDLE]],
      ["forwards-3",                  [[[ 119,   53,   73,  100], [ 28,  97], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.IDLE]],
      ["forwards-4",                  [[[1151,   52,   69,  101], [ 21,  98], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.IDLE]],
      ["forwards-5",                  [[[1242,   53,   66,  100], [ 25,  97], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.IDLE]],
      ["forwards-6",                  [[[1330,   55,   69,   98], [ 29,  95], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.IDLE]],
      ["forwards-7",                  [[[1421,   56,   76,   97], [ 38,  94], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.IDLE]],

      ["backwards-1",                 [[[1774,   54,   87,   99], [ 45,  96], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.BACKWARD]],
      ["backwards-2",                 [[[1680,   51,   72,  102], [ 38,  99], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.BACKWARD]],
      ["backwards-3",                 [[[1883,   49,   65,  104], [ 30, 101], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.BACKWARD]],
      ["backwards-4",                 [[[1970,   48,   69,  105], [ 31, 102], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.BACKWARD]],
      ["backwards-5",                 [[[2061,   49,   66,  104], [ 35, 101], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.BACKWARD]],
      ["backwards-6",                 [[[2149,   51,   74,  102], [ 41,  99], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.BACKWARD]],
      ["backwards-7",                 [[[2245,   52,   84,  101], [ 46,  98], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.BACKWARD]],

      ["jump-up-1",                   [[[2097,  205,   58,  123], [ 26, 125], 27], [ -22, -106,   44,   52], [[ -16, -120,   24,   20], [ -17, -108,   46,   32], [ -17,  -78,   46,   20]]]],
      ["jump-up-2",                   [[[2177,  239,   58,   89], [ 21, 112], 27], PushBox.Dhalsim.JUMP, HurtBox.Dhalsim.JUMP]],
      ["jump-up-3",                   [[[2257,  258,   59,   70], [ 24, 112], 27], PushBox.Dhalsim.JUMP, HurtBox.Dhalsim.JUMP]],
      ["jump-up-4",                   [[[2097,  205,   58,  123], [ 26, 125], 27], [ -22, -106,   44,   52], HurtBox.Dhalsim.JUMP]],

      ["jump-roll-1",                 [[[ 201,  380,   57,  115], [ 21, 113], 27], [ -22, -106,   44,   52], HurtBox.Dhalsim.JUMP]],
      ["jump-roll-2",                 [[[ 280,  405,   67,   90], [ 25, 101], 27], PushBox.Dhalsim.JUMP, [[  16, -104,   24,   20], [ -17, -108,   46,   32], [ -17,  -78,   46,   20]]]],
      ["jump-roll-3",                 [[[ 369,  427,   60,   68], [ 19, 115], 27], PushBox.Dhalsim.JUMP, [[ -14,  -65,   24,   20], [ -13,  -92,   50,   32], [ -13, -108,   50,   20]]]],
      ["jump-roll-4",                 [[[ 451,  404,   95,   91], [ 30, 106], 27], PushBox.Dhalsim.JUMP, [[ -32,  -87,   22,   20], [ -17, -108,   46,   32], [ -17,  -78,   46,   20]]]],

      ["jump-backward-1",             [[[ 280,  405,   67,   90], [ 25, 101], 27], PushBox.Dhalsim.JUMP, HurtBox.Dhalsim.JUMP]],

      ["jump-land-1",                 [[[ 670,  240,   64,   88], [ 26,  85], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.IDLE]],

      ["crouch-1",                    [[[ 670,  240,   64,   88], [ 26,  85], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.IDLE]],
      ["crouch-2",                    [[[ 756,  252,   57,   76], [ 26,  73], 29], PushBox.Dhalsim.BEND, HurtBox.Dhalsim.CROUCH]],
      ["crouch-3",                    [[[ 835,  264,   60,   64], [ 23,  61], 29], PushBox.Dhalsim.CROUCH, HurtBox.Dhalsim.CROUCH]],

      ["idle-turn-1",                 [[[ 305,  233,   73,   95], [ 26,  92], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.IDLE]],
      ["idle-turn-2",                 [[[ 217,  233,   66,   95], [ 28,  92], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.IDLE]],
      ["idle-turn-3",                 [[[ 133,  233,   62,   95], [ 36,  92], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.IDLE]],

      ["crouch-turn-1",               [[[1675,  261,   57,   67], [ 27,  64], 29], PushBox.Dhalsim.CROUCH, HurtBox.Dhalsim.CROUCH]],
      ["crouch-turn-2",               [[[1594,  257,   59,   71], [ 33,  68], 29], PushBox.Dhalsim.CROUCH, HurtBox.Dhalsim.CROUCH]],
      ["crouch-turn-3",               [[[1514,  257,   58,   71], [ 34,  68], 29], PushBox.Dhalsim.CROUCH, HurtBox.Dhalsim.CROUCH]],

      ["light-punch-1",               [[[1980,  408,   91,   87], [ 28,  84], 29], PushBox.Dhalsim.IDLE, [[  23,  -87,   22,   20], [  -4,  -72,   50,   38], [  -4,  -48,   50,   50]]]],
      ["light-punch-2",               [[[2093,  411,   84,   84], [ 26,  81], 29], PushBox.Dhalsim.IDLE, [[  23,  -87,   22,   20], [  -4,  -72,   50,   38], [  -4,  -48,   50,   50]]]],
      ["light-punch-3",               [[[2199,  414,  136,   81], [ 23,  78], 29], PushBox.Dhalsim.IDLE, [[  23,  -87,   22,   20], [  -4,  -72,   50,   38], [  -4,  -48,   50,   50]], [  28,  -78,   68,   18]]],

      ["light-punch-close-1",         [[[  91,  570,   74,  111], [ 31, 108], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.IDLE]],
      ["light-punch-close-2",         [[[ 187,  570,   66,  111], [ 28, 108], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.IDLE, [   8,  -98,   44,   24]]],
      ["light-punch-close-3",         [[[ 275,  603,  107,   78], [ 26,  75], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.IDLE, [   9,  -86,   70,   12]]],
      ["light-punch-close-4",         [[[ 187,  570,   66,  111], [ 28, 108], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.IDLE]],

      ["medium-punch-1",              [[[ 537,  581,   75,  100], [ 47,  97], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.IDLE]],
      ["medium-punch-2",              [[[ 634,  615,   88,   66], [ 23,  63], 29], PushBox.Dhalsim.IDLE, [[  44,  -65,   24,   20], [  12,  -45,   42,   46], [ -12,  -45,   30,   46]]]],
      ["medium-punch-3",              [[[ 744,  634,  151,   47], [ 23,  44], 29], PushBox.Dhalsim.IDLE, [[  50,  -54,   28,   22], [  12,  -45,   42,   46], [ -12,  -45,   30,   46]], [  86,  -54,   52,   28]]],
      ["medium-punch-4",              [[[ 917,  634,  215,   47], [ 23,  44], 29], PushBox.Dhalsim.IDLE, [[  54,  -50,  110,   22], [  12,  -45,   42,   46], [ -12,  -45,   30,   46]], [ 139,  -54,   52,   28]]],
      ["medium-punch-5",              [[[1936,  634,  151,   47], [ 23,  44], 29], PushBox.Dhalsim.IDLE, [[  50,  -54,   28,   22], [  12,  -45,   42,   46], [ -12,  -45,   30,   46]]]],
      ["medium-punch-6",              [[[ 744,  634,  151,   47], [ 23,  44], 29], PushBox.Dhalsim.IDLE, [[  50,  -54,   28,   22], [  12,  -45,   42,   46], [ -12,  -45,   30,   46]]]],

      ["medium-punch-close-1",        [[[1287,  596,   81,   85], [ 23,  82], 29], PushBox.Dhalsim.IDLE, [[  23,  -87,   22,   20], [  -4,  -72,   50,   38], [  -4,  -48,   50,   50]]]],
      ["medium-punch-close-2",        [[[1390,  589,   81,   92], [ 23,  89], 29], PushBox.Dhalsim.IDLE, [[  23,  -87,   22,   20], [  -4,  -72,   50,   38], [  -4,  -48,   50,   50]], [  30,  -65,   34,   30]]],
      ["medium-punch-close-3",        [[[1493,  547,   81,  134], [ 23, 131], 29], PushBox.Dhalsim.IDLE, [[  23,  -87,   22,   20], [  -4,  -72,   50,   38], [  -4,  -48,   50,   50]], [  39,  -71,   32,   30]]],
      ["medium-punch-close-4",        [[[1390,  589,   81,   92], [ 23,  89], 29], PushBox.Dhalsim.IDLE, [[  23,  -87,   22,   20], [  -4,  -72,   50,   38], [  -4,  -48,   50,   50]]]],

      ["heavy-punch-1",               [[[1936,  634,  151,   47], [ 23,  44], 29], PushBox.Dhalsim.IDLE, [[  50,  -54,   28,   22], [  12,  -45,   42,   46], [ -12,  -45,   30,   46]], [  84,  -54,   52,   28]]],
      ["heavy-punch-2",               [[[2109,  634,  247,   47], [ 23,  44], 29], PushBox.Dhalsim.IDLE, [[  52,  -46,  124,   32], [  12,  -45,   42,   46], [ -12,  -45,   30,   46]], [ 119,  -54,   82,   28]]],
      ["heavy-punch-3",               [[[ 634,  615,   88,   66], [ 23,  63], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.IDLE]],

      ["heavy-punch-close-1",         [[[ 102,  754,   73,   95], [ 30,  92], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.IDLE]],
      ["heavy-punch-close-2",         [[[ 197,  752,   54,   97], [ 21,  94], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.IDLE]],
      ["heavy-punch-close-3",         [[[ 273,  760,   81,   89], [ 21,  86], 29], PushBox.Dhalsim.IDLE, [[  38,  -74,   22,   24], [ -17,  -74,   46,   38], [ -17,  -36,   46,   38]], [  18,  -76,   48,   34]]],
      ["heavy-punch-close-4",         [[[ 376,  756,   86,   93], [ 21,  90], 29], PushBox.Dhalsim.IDLE, [[  38,  -74,   22,   24], [ -17,  -74,   46,   38], [ -17,  -36,   46,   38]], [  19,  -73,   70,   34]]],
      ["heavy-punch-close-5",         [[[ 273,  760,   81,   89], [ 21,  86], 29], PushBox.Dhalsim.IDLE, [[  38,  -74,   22,   24], [ -17,  -74,   46,   38], [ -17,  -36,   46,   38]]]],

      ["light-kick-1",                [[[ 628,  756,   59,   93], [ 15,  91], 29], PushBox.Dhalsim.IDLE, [[  23,  -87,   22,   20], [  -4,  -72,   50,   38], [  -4,  -48,   50,   50]]]],
      ["light-kick-2",                [[[ 709,  746,  115,  103], [  2, 101], 29], PushBox.Dhalsim.IDLE, [[  23,  -87,   22,   20], [  -4,  -72,   50,   38], [  -4,  -48,   50,   50]]]],
      ["light-kick-3",                [[[ 846,  746,  163,  103], [  2, 101], 29], PushBox.Dhalsim.IDLE, [[  13,  -94,   82,   24], [  -4,  -72,   50,   72], [  24,  -91,  104,   32]], [  92,  -99,   70,   26]]],
      ["light-kick-4",                [[[ 709,  746,  115,  103], [  2, 101], 29], PushBox.Dhalsim.IDLE, [[   8,  -99,  134,   28], [  -4,  -72,   50,   38], [  -4,  -48,   50,   50]]]],
      ["light-kick-5",                [[[ 628,  756,   59,   93], [ 15,  91], 29], PushBox.Dhalsim.IDLE, [[  13,  -94,   82,   24], [  -4,  -72,   50,   38], [  -4,  -48,   50,   50]]]],

      ["light-kick-close-1",          [[[1256,  755,  144,   94], [ 31,  92], 29], PushBox.Dhalsim.IDLE, [[  23,  -87,   22,   20], [  -4,  -72,   50,   38], [  -4,  -48,   50,   50]], [  34,  -97,   80,   28]]],

      ["medium-kick-1",               [[[1647,  749,  132,  100], [ 15,  98], 29], PushBox.Dhalsim.IDLE, [[  23,  -87,   22,   20], [  -4,  -72,   50,   38], [  -4,  -48,   50,   50]]]],
      ["medium-kick-2",               [[[1801,  733,  191,  116], [ 15, 114], 29], PushBox.Dhalsim.IDLE, [[  18,  -93,   88,   26], [  -4,  -72,   50,   72], [  24,  -91,  104,   32]], [ 107, -106,   70,   26]]],
      ["medium-kick-3",               [[[1647,  749,  132,  100], [ 15,  98], 29], PushBox.Dhalsim.IDLE, [[  12,  -99,  144,   30], [  -4,  -72,   50,   38], [  -4,  -48,   50,   50]]]],
      ["medium-kick-4",               [[[ 628,  756,   59,   93], [ 15,  91], 29], PushBox.Dhalsim.IDLE, [[  18,  -93,   88,   26], [  -4,  -72,   50,   38], [  -4,  -48,   50,   50]]]],

      ["medium-kick-close-1",         [[[2239,  746,  104,  103], [-10, 101], 29], PushBox.Dhalsim.IDLE, [[  23,  -87,   22,   20], [  -4,  -72,   50,   38], [  -4,  -48,   50,   50]], [  30,  -94,   84,   26]]],

      ["heavy-kick-1",                [[[  82,  912,   74,   97], [ 18,  95], 29], PushBox.Dhalsim.IDLE, [[  23,  -87,   22,   20], [  -4,  -72,   50,   38], [  -4,  -48,   50,   50]]]],
      ["heavy-kick-2",                [[[ 178,  902,   55,  107], [ -2, 105], 29], PushBox.Dhalsim.IDLE, [[  23,  -87,   22,   20], [  -4,  -72,   50,   38], [  -4,  -48,   50,   50]]]],
      ["heavy-kick-3",                [[[ 255,  904,   52,  105], [-11, 103], 29], PushBox.Dhalsim.IDLE, [[  23,  -87,   22,   20], [  -4,  -72,   50,   38], [  -4,  -48,   50,   50]]]],
      ["heavy-kick-4",                [[[2239,  746,  104,  103], [-10, 101], 29], PushBox.Dhalsim.IDLE, [[  23,  -87,   22,   20], [  -4,  -72,   50,   38], [  -4,  -48,   50,   50]]]],
      ["heavy-kick-5",                [[[ 455,  901,  185,  108], [-10, 106], 29], PushBox.Dhalsim.IDLE, [[  19,  -95,   90,   30], [  -4,  -72,   50,   72], [  24,  -91,  104,   32]], [ 120, -110,   72,   34]]],
      ["heavy-kick-6",                [[[2239,  746,  104,  103], [-10, 101], 29], PushBox.Dhalsim.IDLE, [[  24, -101,  154,   30], [  -4,  -72,   50,   38], [  -4,  -48,   50,   50]]]],
      ["heavy-kick-7",                [[[ 662,  917,   67,   92], [-10,  90], 29], PushBox.Dhalsim.IDLE, [[  19,  -95,   90,   30], [  -4,  -72,   50,   38], [  -4,  -48,   50,   50]]]],

      ["heavy-kick-close-1",          [[[1056,  908,   68,  101], [ 19,  98], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.IDLE]],
      ["heavy-kick-close-2",          [[[1146,  914,   56,   95], [  4,  98], 29], PushBox.Dhalsim.IDLE, [[  23,  -87,   22,   20], [  -4,  -72,   50,   38], [  -4,  -48,   50,   50]]]],
      ["heavy-kick-close-3",          [[[1224,  902,   77,  107], [ 11, 109], 29], PushBox.Dhalsim.IDLE, [[  23,  -87,   22,   20], [  -4,  -72,   50,   38], [  -4,  -48,   50,   50]], [  13,  -77,   74,   40]]],

      ["crouch-light-punch-1",        [[[1447,  934,   83,   75], [ 46,  72], 29], PushBox.Dhalsim.CROUCH, HurtBox.Dhalsim.CROUCH]],
      ["crouch-light-punch-2",        [[[1552,  958,   80,   51], [ 23,  48], 29], PushBox.Dhalsim.CROUCH, [[  44,  -65,   24,   20], [  12,  -45,   42,   46], [ -12,  -45,   30,   46]]]],
      ["crouch-light-punch-3",        [[[1654,  974,  135,   35], [ 23,  32], 29], PushBox.Dhalsim.CROUCH, [[  50,  -54,   28,   22], [  12,  -45,   42,   46], [ -12,  -45,   30,   46]]]],
      ["crouch-light-punch-4",        [[[1811,  974,  199,   35], [ 23,  32], 29], PushBox.Dhalsim.CROUCH, [[  52,  -29,   98,   30], [  12,  -45,   42,   46], [ -12,  -45,   30,   46]], [ 117,  -27,   60,   24]]],

      ["crouch-light-punch-close-1",  [[[ 594, 1089,   67,   61], [ 23,  58], 29], PushBox.Dhalsim.CROUCH, HurtBox.Dhalsim.CROUCH]],
      ["crouch-light-punch-close-2",  [[[2245,  947,  120,   62], [ 23,  59], 29], PushBox.Dhalsim.CROUCH, HurtBox.Dhalsim.CROUCH, [  31,  -60,   66,   24]]],
      ["crouch-light-punch-close-3",  [[[2156,  946,   67,   63], [ 23,  60], 29], PushBox.Dhalsim.CROUCH, HurtBox.Dhalsim.CROUCH]],

      ["crouch-medium-punch-1",       [[[1811,  974,  199,   35], [ 23,  32], 29], PushBox.Dhalsim.CROUCH, [[  52,  -29,   98,   30], [  12,  -45,   42,   46], [ -12,  -45,   30,   46]], [  91,  -27,   96,   24]]],

      ["crouch-medium-punch-close-1", [[[2245,  947,  120,   62], [ 23,  59], 29], PushBox.Dhalsim.CROUCH, HurtBox.Dhalsim.CROUCH, [  27,  -60,   82,   24]]],

      ["crouch-heavy-punch-1",        [[[1811,  974,  199,   35], [ 23,  32], 29], PushBox.Dhalsim.CROUCH, [[  52,  -29,   98,   30], [  12,  -45,   42,   46], [ -12,  -45,   30,   46]], [  74,  -49,  112,   50]]],

      ["crouch-light-kick-1",         [[[ 189, 1088,   62,   62], [ 24,  59], 29], PushBox.Dhalsim.CROUCH, [[  -6, -100,   24,   22], [ -17,  -49,   46,   26], [   0,    0,    0,    0]]]],
      ["crouch-light-kick-2",         [[[ 273, 1112,  150,   38], [ 72,  35], 29], PushBox.Dhalsim.CROUCH, [[ -55,  -39,   22,   22], [ -60,  -35,   60,   38], [  -1,  -35,   68,   38]], [ -14,  -28,   90,   26]]],
      ["crouch-light-kick-3",         [[[ 189, 1088,   62,   62], [ 24,  59], 29], PushBox.Dhalsim.CROUCH, HurtBox.Dhalsim.CROUCH]],

      ["crouch-light-kick-close-1",   [[[1056, 1088,  115,   62], [ 29,  59], 29], PushBox.Dhalsim.CROUCH, HurtBox.Dhalsim.CROUCH, [   8,  -26,   90,   26]]],
      ["crouch-light-kick-close-2",   [[[ 683, 1093,  118,   57], [ 23,  54], 29], PushBox.Dhalsim.CROUCH, HurtBox.Dhalsim.CROUCH, [   8,  -26,   90,   26]]],

      ["crouch-heavy-kick-1",         [[[ 273, 1112,  150,   38], [ 72,  35], 29], PushBox.Dhalsim.CROUCH, [[ -55,  -39,   22,   22], [ -60,  -35,   60,   38], [  -1,  -35,   68,   38]], [ -14,  -28,   90,   26], FighterAttackReaction.SWEEP]],

      ["jump-up-light-punch-1",       [[[1342, 1061,   59,   89], [ 23, 116], 27], PushBox.Dhalsim.JUMP, HurtBox.Dhalsim.JUMP]],
      ["jump-up-light-punch-2",       [[[1423, 1078,  105,   72], [ 24, 112], 27], PushBox.Dhalsim.JUMP, HurtBox.Dhalsim.JUMP]],
      ["jump-up-light-punch-3",       [[[1550, 1070,  168,   80], [ 24, 112], 27], PushBox.Dhalsim.JUMP, [[  64,  -77,   48,   24], [  25,  -93,   48,   24], [ -17, -108,   46,   50]], [  92,  -58,   54,   26]]],

      ["jump-up-heavy-punch-1",       [[[1550, 1070,  168,   80], [ 24, 112], 27], PushBox.Dhalsim.JUMP, [[  64,  -77,   48,   24], [  25,  -93,   48,   24], [ -17, -108,   46,   50]], [  92,  -58,   54,   26], FighterAttackReaction.JUMP]],

      ["jump-up-light-kick-1",        [[[1889, 1064,   68,   86], [ 21, 112], 27], PushBox.Dhalsim.JUMP, HurtBox.Dhalsim.JUMP]],
      ["jump-up-light-kick-2",        [[[1979, 1077,  135,   73], [ 29, 111], 27], PushBox.Dhalsim.JUMP, HurtBox.Dhalsim.JUMP]],
      ["jump-up-light-kick-3",        [[[2136, 1075,  204,   75], [ 29, 111], 27], PushBox.Dhalsim.JUMP, [[  84,  -65,   66,   24], [  27,  -78,   66,   24], [ -17, -108,   46,   50]], [ 110,  -73,   66,   38]]],

      ["jump-up-heavy-kick-1",        [[[  82,  912,   74,   97], [ 45, 111], 27], PushBox.Dhalsim.JUMP, [[ -16, -120,   24,   20], [ -17, -108,   46,   32], [ -17,  -78,   46,   20]]]],
      ["jump-up-heavy-kick-2",        [[[ 178,  902,   55,  107], [ 23, 121], 27], PushBox.Dhalsim.JUMP, [[ -16, -120,   24,   20], [ -17, -108,   46,   32], [ -17,  -78,   46,   20]]]],
      ["jump-up-heavy-kick-3",        [[[ 255,  904,   52,  105], [ 20, 119], 27], PushBox.Dhalsim.JUMP, [[ -16, -120,   24,   20], [ -17, -108,   46,   32], [ -17,  -78,   46,   20]]]],
      ["jump-up-heavy-kick-4",        [[[2239,  746,  104,  103], [ 25, 118], 27], PushBox.Dhalsim.JUMP, [[ -16, -120,   24,   20], [ -17, -108,   46,   32], [ -17,  -78,   46,   20]]]],
      ["jump-up-heavy-kick-5",        [[[ 455,  901,  185,  108], [ 25, 123], 27], PushBox.Dhalsim.JUMP, [[  89, -111,   54,   24], [  25,  -98,   66,   24], [ -17, -108,   46,   50]], [  89, -121,   72,   46], FighterAttackReaction.JUMP]],
      ["jump-up-heavy-kick-6",        [[[ 662,  917,   67,   92], [ 27, 111], 27], PushBox.Dhalsim.JUMP, [[ -16, -120,   24,   20], [ -17, -108,   46,   32], [ -17,  -78,   46,   20]]]],
      ["jump-up-heavy-kick-7",        [[[2097,  205,   58,  123], [ 26, 125], 27], PushBox.Dhalsim.JUMP, [[ -16, -120,   24,   20], [ -17, -108,   46,   32], [ -17,  -78,   46,   20]]]],

      ["drill-kick-1",                [[[ 451,  404,   95,   91], [ 30, 106], 27], PushBox.Dhalsim.JUMP, [[ -32,  -87,   22,   20], [ -13,  -92,   50,   32], [ -13, -108,   50,   20]]]],
      ["drill-kick-2",                [[[ 992, 1257,  126,   68], [ 58,  88], 27], PushBox.Dhalsim.JUMP, [[ -60,  -95,   24,   24], [ -41,  -82,   58,   36], [ -16,  -57,   54,   22]], [  -2,  -52,   64,   40]]],
      ["drill-kick-3",                [[[1140, 1243,  121,   82], [ 59,  90], 27], PushBox.Dhalsim.JUMP, [[ -60,  -95,   24,   24], [ -41,  -82,   58,   36], [ -16,  -57,   54,   22]], [  -2,  -52,   64,   40]]],
      ["drill-kick-4",                [[[1283, 1249,  121,   76], [ 60,  89], 27], PushBox.Dhalsim.JUMP, [[ -60,  -95,   24,   24], [ -41,  -82,   58,   36], [ -16,  -57,   54,   22]], [  -2,  -52,   64,   40]]],
      ["drill-kick-5",                [[[1426, 1243,  123,   82], [ 60,  90], 27], PushBox.Dhalsim.JUMP, [[ -60,  -95,   24,   24], [ -41,  -82,   58,   36], [ -16,  -57,   54,   22]], [  -2,  -52,   64,   40]]],

      ["drill-head-butt-1",           [[[ 280,  405,   67,   90], [ 25, 101], 27], PushBox.Dhalsim.JUMP, [[ -14,  -65,   24,   20], [ -13,  -92,   50,   32], [ -13, -108,   50,   20]]]],
      ["drill-head-butt-2",           [[[1744, 1297,  150,   28], [ 74,  77], 27], PushBox.Dhalsim.JUMP, [[  53,  -75,   24,   22], [  -1,  -86,   62,   44], [ -51,  -86,   50,   44]], [  19,  -83,   58,   38]]],
      ["drill-head-butt-3",           [[[1916, 1283,  149,   42], [ 73,  85], 27], PushBox.Dhalsim.JUMP, [[  53,  -75,   24,   22], [  -1,  -86,   62,   44], [ -51,  -86,   50,   44]], [  19,  -83,   58,   38]]],
      ["drill-head-butt-4",           [[[2087, 1297,  150,   28], [ 74,  78], 27], PushBox.Dhalsim.JUMP, [[  53,  -75,   24,   22], [  -1,  -86,   62,   44], [ -51,  -86,   50,   44]], [  19,  -83,   58,   38]]],
      ["drill-head-butt-5",           [[[2259, 1283,  149,   42], [ 73,  85], 27], PushBox.Dhalsim.JUMP, [[  53,  -75,   24,   22], [  -1,  -86,   62,   44], [ -51,  -86,   50,   44]], [  19,  -83,   58,   38]]],

      ["block-stand-1",               [[[1335,  396,   56,   99], [ 28,  96], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.IDLE]],
      ["block-stand-2",               [[[1413,  400,   62,   95], [ 34,  92], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.IDLE]],
      ["block-stand-3",               [[[1413,  400,   62,   95], [ 34,  92], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.IDLE]],

      ["block-crouch-1",              [[[1654,  428,   64,   67], [ 25,  64], 29], PushBox.Dhalsim.BEND, HurtBox.Dhalsim.CROUCH]],
      ["block-crouch-2",              [[[1740,  427,   61,   68], [ 30,  65], 29], PushBox.Dhalsim.BEND, HurtBox.Dhalsim.CROUCH]],
      ["block-crouch-3",              [[[1740,  427,   61,   68], [ 30,  65], 29], PushBox.Dhalsim.BEND, HurtBox.Dhalsim.CROUCH]],

      ["hit-face-1",                  [[[ 102,  754,   73,   95], [ 30,  92], 29], PushBox.Dhalsim.IDLE, [[ -15,  -95,   26,   22], [ -17,  -74,   46,   38], [ -17,  -36,   46,   38]]]],
      ["hit-face-2",                  [[[ 162, 1670,   70,   94], [ 31,  91], 29], PushBox.Dhalsim.IDLE, [[ -26,  -95,   26,   22], [ -17,  -74,   46,   38], [ -17,  -36,   46,   38]]]],
      ["hit-face-3",                  [[[ 254, 1667,   73,   97], [ 47,  94], 29], PushBox.Dhalsim.IDLE, [[ -46,  -94,   36,   24], [ -17,  -74,   46,   38], [ -17,  -36,   46,   38]]]],
      ["hit-face-4",                  [[[ 349, 1667,   87,   97], [ 63,  94], 29], PushBox.Dhalsim.IDLE, [[ -61,  -93,   44,   24], [ -17,  -74,   46,   38], [ -17,  -36,   46,   38]]]],

      ["hit-stomach-1",               [[[ 567, 1672,   68,   92], [ 29,  89], 29], PushBox.Dhalsim.IDLE, [[  -6,  -87,   26,   20], [ -17,  -74,   46,   38], [ -17,  -36,   46,   38]]]],
      ["hit-stomach-2",               [[[ 657, 1675,   81,   89], [ 42,  89], 29], PushBox.Dhalsim.IDLE, [[  -6,  -87,   26,   20], [ -17,  -74,   46,   38], [ -17,  -36,   46,   38]]]],
      ["hit-stomach-3",               [[[ 760, 1677,   72,   87], [ 44,  96], 29], PushBox.Dhalsim.IDLE, [[  -6,  -87,   26,   20], [ -17,  -74,   46,   38], [ -17,  -36,   46,   38]]]],
      ["hit-stomach-4",               [[[ 854, 1684,   77,   80], [ 45,  95], 29], PushBox.Dhalsim.IDLE, [[  -6,  -87,   26,   20], [ -17,  -74,   46,   38], [ -17,  -36,   46,   38]]]],

      ["hit-crouch-1",                [[[1062, 1692,   59,   72], [ 25,  69], 29], PushBox.Dhalsim.BEND, HurtBox.Dhalsim.CROUCH]],
      ["hit-crouch-2",                [[[1062, 1692,   59,   72], [ 25,  69], 29], PushBox.Dhalsim.BEND, HurtBox.Dhalsim.CROUCH]],
      ["hit-crouch-3",                [[[1143, 1694,   62,   70], [ 31,  67], 29], PushBox.Dhalsim.BEND, HurtBox.Dhalsim.CROUCH]],
      ["hit-crouch-4",                [[[1062, 1692,   59,   72], [ 25,  69], 29], PushBox.Dhalsim.BEND, HurtBox.Dhalsim.CROUCH]],
      ["hit-crouch-5",                [[[1143, 1694,   62,   70], [ 31,  67], 29], PushBox.Dhalsim.BEND, HurtBox.Dhalsim.CROUCH]],

      ["stun-1",                      [[[1513, 1678,   73,   86], [ 25,  83], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.IDLE]],
      ["stun-2",                      [[[1423, 1674,   68,   90], [ 26,  87], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.IDLE]],
      ["stun-3",                      [[[1336, 1670,   65,   94], [ 28,  91], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.IDLE]],

      ["hurt-air-1",                  [[[1410, 1441,  126,   53], [ 94,  63], 27], PushBox.Dhalsim.CROUCH]],

      ["sweep-fall-1",                [[[2048, 1679,   95,   85], [ 46,  88], 27], PushBox.Dhalsim.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["sweep-fall-2",                [[[2165, 1721,   97,   43], [ 62,  97], 27], PushBox.Dhalsim.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["sweep-fall-3",                [[[2284, 1707,  100,   57], [ 60,  59], 29], PushBox.Dhalsim.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],

      ["sweep-grounded-1",            [[[ 143, 1885,   97,   32], [ 54,  28], 29], PushBox.Dhalsim.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],

      ["knockdown-1",                 [[[ 567, 1672,   68,   92], [ 29,  89], 29], PushBox.Dhalsim.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["knockdown-2",                 [[[ 349, 1667,   87,   97], [ 63,  94], 29], PushBox.Dhalsim.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["knockdown-3",                 [[[1410, 1441,  126,   53], [ 94,  63], 27], PushBox.Dhalsim.BEND, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["knockdown-4",                 [[[2229, 1837,   77,   80], [ 45,  73], 27]]],

      ["getup-1",                     [[[ 447, 1885,  132,   32], [104,  28], 29], PushBox.Dhalsim.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["getup-2",                     [[[ 601, 1870,  123,   47], [ 95,  44], 29], PushBox.Dhalsim.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["getup-3",                     [[[ 746, 1846,  117,   71], [ 89,  68], 29], PushBox.Dhalsim.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["getup-4",                     [[[ 885, 1816,   85,  101], [ 57,  99], 29], PushBox.Dhalsim.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["getup-5",                     [[[ 119,   53,   73,  100], [ 28,  97], 29], PushBox.Dhalsim.IDLE, [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],

      ["ko-airborne-1",               [[[1410, 1441,  126,   53], [ 94,  63], 27]]],
      ["ko-airborne-2",               [[[1410, 1441,  126,   53], [ 94,  63], 27]]],

      ["ko-impact-1",                 [[[1410, 1441,  126,   53], [ 94,  63], 29]]],

      ["ko-bounce-1",                 [[[1209, 2005,  124,   61], [ 92,  59], 27]]],

      ["ko-grounded-1",               [[[ 447, 1885,  132,   32], [104,  28], 29]]],

      ["winner-pose-1",               [[[ 809, 2133,  102,  108], [ 51, 106], 29]]],
      ["winner-pose-2",               [[[ 933, 2135,  103,  106], [ 51, 104], 29]]],
      ["winner-pose-3",               [[[1058, 2135,  103,  106], [ 51, 104], 29]]],
      ["winner-pose-4",               [[[1183, 2149,  121,   92], [ 56,  90], 29]]],
      ["winner-pose-5",               [[[1326, 2149,  121,   92], [ 56,  90], 29]]],
      ["winner-pose-6",               [[[1469, 2158,  133,   83], [ 67,  81], 29]]],
      ["winner-pose-7",               [[[1624, 2158,  133,   83], [ 67,  81], 29]]],
      ["winner-pose-8",               [[[2309, 2166,   74,   75], [ 25, 114], 27]]],

      ["loser-pose-1",                [[[1390,  589,   81,   92], [ 23,  89], 29]]],

      ["electrocuted-1",              [[[ 254, 1667,   73,   97], [ 47,  94], 0]]],
      ["electrocuted-2",              [[[1812, 1654,  105,  110], [ 61, 107], 0]]],

      ["burned-1",                    [[[ 251, 2324,  119,   69], [ 57,  79], 0]]],
      ["burned-2",                    [[[ 392, 2322,  121,   71], [ 57,  80], 0]]],
      ["burned-3",                    [[[ 535, 2322,  119,   71], [ 57,  80], 0]]],
      ["burned-shadow",               [[[ 905, 2334,  118,   59], [ 57,  69], 0]]],
      ["burned-blue-1",               [[[1274, 2324,  119,   69], [ 57,  79], 0]]],
      ["burned-blue-2",               [[[1415, 2322,  121,   71], [ 57,  80], 0]]],
      ["burned-blue-3",               [[[1558, 2322,  119,   71], [ 57,  80], 0]]],

      ["thrown-fall",                 [[[1410, 1441,  126,   53], [ 94,  63], 27], PushBox.Dhalsim.CROUCH]],
      ["thrown-fall-2",               [[[1410, 1441,  126,   53], [ 94,  63], 27], [ -22,  -59,   44,   26]]],
      ["thrown-1",                    [[[1209, 2005,  124,   61], [ 92,  59], 29]]],
      ["thrown-2",                    [[[1672, 1971,   73,   95], [ 30,  91], 29]]],
      ["thrown-3",                    [[[1767, 1972,   70,   94], [ 31,  91], 29]]],
      ["thrown-4",                    [[[1859, 1969,   73,   97], [ 47,  91], 29]]],
      ["thrown-5",                    [[[1954, 1969,   87,   97], [ 63,  91], 29]]],
      ["thrown-6",                    [[[2063, 1974,   68,   92], [ 29,  91], 29]]],
      ["thrown-7",                    [[[2153, 1977,   81,   89], [ 42,  88], 29]]],
      ["thrown-8",                    [[[2256, 1979,   72,   87], [ 44,  79], 29]]],
      ["thrown-9",                    [[[2229, 1837,   77,   80], [ 45,  73], 29]]],
      ["thrown-10",                   [[[ 165, 2188,  126,   53], [ 94,  78], 29]]],
      ["thrown-11",                   [[[ 313, 2180,  124,   61], [ 92,  90], 29]]],
      ["thrown-12",                   [[[ 459, 2209,  132,   32], [104,  92], 29]]],
      ["thrown-13",                   [[[ 613, 2146,   66,   95], [ 28,  91], 29]]],

      ["yoga-fire-1",                 [[[1830, 1397,   73,   97], [ 47,  94], 29], PushBox.Dhalsim.IDLE, [[ -45,  -97,   26,   20], [ -50,  -82,   50,   44], [ -17,  -36,   46,   38]]]],
      ["yoga-fire-2",                 [[[1925, 1397,   87,   97], [ 63,  94], 29], PushBox.Dhalsim.IDLE, [[ -45,  -97,   26,   20], [ -50,  -82,   50,   44], [ -17,  -36,   46,   38]]]],
      ["yoga-fire-3",                 [[[2034, 1399,   59,   95], [ 21,  92], 29], PushBox.Dhalsim.IDLE, [[  15,  -95,   26,   20], [ -17,  -74,   46,   38], [ -17,  -36,   46,   38]]]],
      ["yoga-fire-4",                 [[[2115, 1405,   82,   89], [ 21,  86], 29], PushBox.Dhalsim.IDLE, [[  39,  -78,   26,   20], [  -6,  -83,   46,   42], [ -17,  -36,   46,   38]]]],
      ["yoga-fire-5",                 [[[2219, 1401,   95,   93], [ 21,  90], 29], PushBox.Dhalsim.IDLE, [[  51,  -66,   26,   20], [  -6,  -83,   46,   42], [ -17,  -36,   46,   38]]]],

      ["yoga-flame-1",                [[[1830, 1397,   73,   97], [ 47,  94], 29], PushBox.Dhalsim.IDLE, [[ -45,  -97,   26,   20], [ -17,  -74,   46,   38], [ -17,  -36,   46,   38]]]],
      ["yoga-flame-2",                [[[1925, 1397,   87,   97], [ 63,  94], 29], PushBox.Dhalsim.IDLE, [[ -45,  -97,   26,   20], [ -17,  -74,   46,   38], [ -17,  -36,   46,   38]]]],
      ["yoga-flame-3",                [[[2034, 1399,   59,   95], [ 21,  92], 29], PushBox.Dhalsim.IDLE, [[  15,  -95,   26,   20], [ -17,  -74,   46,   38], [ -17,  -36,   46,   38]]]],
      ["yoga-flame-4",                [[[2115, 1405,   82,   89], [ 21,  86], 29], PushBox.Dhalsim.IDLE, [[  39,  -78,   26,   20], [  -6,  -83,   46,   42], [ -17,  -36,   46,   38]]]],
      ["yoga-flame-5",                [[[2219, 1401,   95,   93], [ 21,  90], 29], PushBox.Dhalsim.IDLE, [[  51,  -66,   26,   20], [  -6,  -83,   46,   42], [ -17,  -36,   46,   38]]]],

      ["grab-1",                      [[[ 135, 1405,  117,   89], [ 23,  86], 29]]],
      ["grab-2",                      [[[ 274, 1377,   78,  117], [ 31, 114], 29]]],
      ["grab-3",                      [[[ 374, 1379,   72,  115], [ 27, 112], 29]]],
      ["grab-4",                      [[[ 468, 1379,   71,  115], [ 27, 112], 29]]],

      ["throw-1",                     [[[ 135, 1405,  117,   89], [ 23,  86], 29]]],
      ["throw-2",                     [[[ 877, 1406,   82,   88], [ 23,  85], 29]]],
      ["throw-3",                     [[[ 981, 1400,   73,   94], [ 37,  92], 29]]],
      ["throw-4",                     [[[1076, 1429,  135,   65], [102,  63], 29]]],

      ["projectile-empty-1",          [[[   0,    0,    1,    1], [  0,   0]], [ -26,  -33,   48,   32], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]], [  -7,  -28,    8,   22]]],

      ["yoga-fire-projectile-1",      [[[ 270, 1582,   44,   20], [ 20,  26]], [ -26,  -33,   48,   32], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]], [  -7,  -28,    8,   22]]],
      ["yoga-fire-projectile-2",      [[[ 336, 1582,   43,   20], [ 21,  26]], [ -26,  -33,   48,   32], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]], [  -7,  -28,    8,   22]]],
      ["yoga-fire-projectile-3",      [[[ 401, 1582,   44,   20], [ 23,  26]], [ -26,  -33,   48,   32], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]], [  -7,  -28,    8,   22]]],
      ["yoga-fire-projectile-4",      [[[ 467, 1583,   40,   19], [ 16,  25]], [ -26,  -33,   48,   32], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]], [  -7,  -28,    8,   22]]],
      ["yoga-fire-projectile-5",      [[[ 529, 1582,   44,   20], [ 20,  26]], [ -26,  -33,   48,   32], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]], [  -7,  -28,    8,   22]]],
      ["yoga-fire-projectile-6",      [[[ 595, 1582,   43,   20], [ 21,  26]], [ -26,  -33,   48,   32], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]], [  -7,  -28,    8,   22]]],
      ["yoga-fire-projectile-7",      [[[ 660, 1582,   44,   20], [ 23,  26]], [ -26,  -33,   48,   32], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]], [  -7,  -28,    8,   22]]],
      ["yoga-fire-projectile-8",      [[[ 726, 1583,   40,   19], [ 16,  25]], [ -26,  -33,   48,   32], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]], [  -7,  -28,    8,   22]]],

      ["yoga-flame-projectile-1",     [[[1100, 1585,   32,   17], [  0,  29]], [   0,    0,    0,    0], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["yoga-flame-projectile-2",     [[[1154, 1582,   43,   20], [  0,  30]], [   0,    0,    0,    0], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["yoga-flame-projectile-3",     [[[1219, 1575,   51,   27], [  0,  34]], [   1,  -37,   56,   32], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]], [   7,  -31,   44,   20]]],
      ["yoga-flame-projectile-4",     [[[1292, 1572,   64,   30], [  0,  38]], [   1,  -37,   56,   32], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]], [   7,  -31,   44,   20]]],
      ["yoga-flame-projectile-5",     [[[1378, 1567,   70,   35], [  0,  46]], [  -6,  -56,   80,   48], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]], [  28,  -45,   52,   36]]],
      ["yoga-flame-projectile-6",     [[[1470, 1557,   75,   45], [  0,  55]], [  -6,  -56,   80,   48], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]], [  28,  -45,   52,   36]]],
      ["yoga-flame-projectile-7",     [[[1567, 1551,   80,   51], [  0,  58]], [  -6,  -56,   80,   48], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]], [  28,  -45,   52,   36]]],
      ["yoga-flame-projectile-8",     [[[1669, 1550,   78,   52], [ -1,  59]], [  -6,  -56,   80,   48], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]], [  28,  -45,   52,   36]]],
      ["yoga-flame-projectile-9",     [[[1769, 1546,   79,   56], [ -1,  63]], [  -6,  -56,   80,   48], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]], [  28,  -45,   52,   36]]],
      ["yoga-flame-projectile-10",    [[[1870, 1552,   71,   50], [ -5,  57]], [   0,    0,    0,    0], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["yoga-flame-projectile-11",    [[[1963, 1558,   59,   44], [-11,  55]], [   0,    0,    0,    0], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["yoga-flame-projectile-12",    [[[2044, 1558,   43,   44], [-20,  58]], [   0,    0,    0,    0], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["yoga-flame-projectile-13",    [[[2109, 1578,   27,   24], [-30,  40]], [   0,    0,    0,    0], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["yoga-flame-projectile-14",    [[[2158, 1575,   20,   27], [-34,  45]], [   0,    0,    0,    0], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],

      ["yoga-fire-6",                 [[[ 102,  754,   73,   95], [ 30,  92], 29], PushBox.Dhalsim.IDLE, HurtBox.Dhalsim.IDLE]],
      ["yoga-flame-projectile-15",    [[[   0,    0,    1,    1], [  0,   0]], [   0,    0,    0,    0], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]]]],
      ["yoga-flame-projectile-16",    [[[   0,    0,    1,    1], [  0,   0]], [   1,  -37,   56,   32], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]], [   7,  -31,   44,   20]]],
      ["yoga-flame-projectile-17",    [[[   0,    0,    1,    1], [  0,   0]], [  -6,  -56,   80,   48], [[   0,    0,    0,    0], [   0,    0,    0,    0], [   0,    0,    0,    0]], [  28,  -45,   52,   36]]],
    ]);

    this.animations = {
      [FighterState.IDLE]: [
        ["idle-1",  8], ["idle-2",  8], ["idle-3",  8],
        ["idle-4",  8], ["idle-5",  8], ["idle-6",  8],
      ],

      [FighterState.WALK_FORWARD]: [
        ["forwards-2",  4], ["forwards-1",  4], ["forwards-2",  4],
        ["forwards-3",  4], ["forwards-4",  4], ["forwards-5",  4],
        ["forwards-6",  4], ["forwards-7",  4], ["forwards-6",  4],
        ["forwards-5",  4], ["forwards-4",  4], ["forwards-3",  4],
      ],

      [FighterState.WALK_BACKWARD]: [
        ["backwards-2",  4], ["backwards-1",  4], ["backwards-2",  4],
        ["backwards-3",  4], ["backwards-4",  4], ["backwards-5",  4],
        ["backwards-6",  4], ["backwards-7",  4], ["backwards-6",  4],
        ["backwards-5",  4], ["backwards-4",  4], ["backwards-3",  4],
      ],

      [FighterState.JUMP_START]: [
        ["crouch-1",  2],
        ["crouch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.JUMP_UP]: [
        ["jump-up-1", 15], ["jump-up-2",  8], ["jump-up-3",  8],
        ["jump-up-2", 15],
        ["jump-up-4", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_FORWARD]: [
        ["jump-roll-1", 15], ["jump-roll-2",  8], ["jump-roll-3",  8],
        ["jump-roll-4",  8],
        ["jump-roll-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_BACKWARD]: [
        ["jump-roll-1",     15], ["jump-roll-4",      8], ["jump-roll-3",      8],
        ["jump-backward-1",  8],
        ["jump-roll-1",     FrameDelay.FREEZE],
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
        ["idle-turn-3",  3], ["idle-turn-2",  3], ["idle-turn-1",  3],
        ["idle-1",      FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_TURN]: [
        ["crouch-turn-3",  3], ["crouch-turn-2",  3], ["crouch-turn-1",  3],
        ["crouch-3",      FrameDelay.TRANSITION],
      ],

      [FighterState.LIGHT_PUNCH]: [
        ["idle-1",  1], ["light-punch-1",  2], ["light-punch-2",  3],
        ["light-punch-3",  6], ["light-punch-2",  4],
        ["light-punch-2", FrameDelay.TRANSITION],
      ],

      [FighterState.LIGHT_PUNCH_CLOSE]: [
        ["idle-1",  1], ["light-punch-close-1",  2], ["light-punch-close-2",  3],
        ["light-punch-close-3",  6], ["light-punch-close-4",  4],
        ["light-punch-close-4", FrameDelay.TRANSITION],
      ],

      [FighterState.MEDIUM_PUNCH]: [
        ["idle-1",  1], ["medium-punch-1",  3], ["medium-punch-2",  4],
        ["medium-punch-3",  4], ["medium-punch-4",  6], ["medium-punch-6",  4],
        ["medium-punch-2",  4],
        ["medium-punch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.MEDIUM_PUNCH_CLOSE]: [
        ["idle-1",  1], ["medium-punch-close-1",  2], ["medium-punch-close-2",  3],
        ["medium-punch-close-3",  6], ["medium-punch-close-4",  4],
        ["medium-punch-close-1", FrameDelay.TRANSITION],
      ],

      [FighterState.HEAVY_PUNCH]: [
        ["idle-1",  1], ["medium-punch-1",  3], ["medium-punch-2",  4],
        ["heavy-punch-1",  4], ["heavy-punch-2",  6], ["medium-punch-5", 10],
        ["medium-punch-2",  8],
        ["heavy-punch-3", FrameDelay.TRANSITION],
      ],

      [FighterState.HEAVY_PUNCH_CLOSE]: [
        ["idle-1",  1], ["heavy-punch-close-1",  2], ["heavy-punch-close-2",  3],
        ["heavy-punch-close-3",  3], ["heavy-punch-close-4",  8], ["heavy-punch-close-5", 10],
        ["heavy-punch-close-2",  6],
        ["heavy-punch-close-2", FrameDelay.TRANSITION],
      ],

      [FighterState.LIGHT_KICK]: [
        ["idle-1",  1], ["light-kick-1",  2], ["light-kick-2",  3],
        ["light-kick-3",  8], ["light-kick-4",  4], ["light-kick-5",  4],
        ["light-kick-1", FrameDelay.TRANSITION],
      ],

      [FighterState.LIGHT_KICK_CLOSE]: [
        ["idle-1",  1], ["light-kick-1",  3], ["light-kick-close-1",  8],
        ["light-kick-1",  4],
        ["light-kick-1", FrameDelay.TRANSITION],
      ],

      [FighterState.MEDIUM_KICK]: [
        ["idle-1",  1], ["light-kick-1",  2], ["medium-kick-1",  3],
        ["medium-kick-2",  8], ["medium-kick-3",  4], ["medium-kick-4",  4],
        ["light-kick-1", FrameDelay.TRANSITION],
      ],

      [FighterState.MEDIUM_KICK_CLOSE]: [
        ["idle-1",  1], ["light-kick-1",  3], ["medium-kick-close-1",  8],
        ["light-kick-1",  4],
        ["light-kick-1", FrameDelay.TRANSITION],
      ],

      [FighterState.HEAVY_KICK]: [
        ["idle-1",  1], ["heavy-kick-1",  1], ["heavy-kick-2",  2],
        ["heavy-kick-3",  3], ["heavy-kick-4",  4], ["heavy-kick-5",  6],
        ["heavy-kick-6", 10], ["heavy-kick-7",  8],
        ["idle-1", FrameDelay.TRANSITION],
      ],

      [FighterState.HEAVY_KICK_CLOSE]: [
        ["idle-1",  1], ["crouch-1",  3], ["heavy-kick-close-1",  3],
        ["heavy-kick-close-2",  2], ["heavy-kick-close-3",  8], ["heavy-kick-close-2",  3],
        ["heavy-kick-close-1",  4],
        ["crouch-1", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_LIGHT_PUNCH]: [
        ["crouch-3",  1], ["crouch-light-punch-1",  2], ["crouch-light-punch-2",  3],
        ["crouch-light-punch-3",  3], ["crouch-light-punch-4",  6], ["crouch-light-punch-3",  4],
        ["crouch-light-punch-2",  4],
        ["crouch-light-punch-2", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_LIGHT_PUNCH_CLOSE]: [
        ["crouch-3",  1], ["crouch-light-punch-close-3",  3], ["crouch-light-punch-close-2",  6],
        ["crouch-light-punch-close-3",  4],
        ["crouch-light-punch-close-3", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_MEDIUM_PUNCH]: [
        ["crouch-3",  1], ["crouch-light-punch-1",  2], ["crouch-light-punch-2",  3],
        ["crouch-light-punch-3",  3], ["crouch-medium-punch-1",  6], ["crouch-light-punch-3",  4],
        ["crouch-light-punch-2",  4],
        ["crouch-light-punch-2", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_MEDIUM_PUNCH_CLOSE]: [
        ["crouch-3",  1], ["crouch-light-punch-close-3",  7], ["crouch-medium-punch-close-1",  8],
        ["crouch-light-punch-close-3",  6],
        ["crouch-light-punch-close-3", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_HEAVY_PUNCH]: [
        ["crouch-3",  1], ["crouch-light-punch-1",  3], ["crouch-light-punch-2",  4],
        ["crouch-light-punch-3",  4], ["crouch-heavy-punch-1",  6], ["crouch-light-punch-3", 10],
        ["crouch-light-punch-2",  8],
        ["crouch-light-punch-2", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_LIGHT_KICK]: [
        ["crouch-3",  1], ["crouch-3",  4], ["crouch-light-kick-1",  4],
        ["crouch-light-kick-2", 14], ["crouch-light-kick-3",  4],
        ["crouch-light-kick-3", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_LIGHT_KICK_CLOSE]: [
        ["crouch-3",  1], ["crouch-light-punch-close-1",  3], ["crouch-light-kick-close-2",  8],
        ["crouch-light-punch-close-1",  4],
        ["crouch-light-punch-close-1", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_MEDIUM_KICK]: [
        ["crouch-3",  1], ["crouch-3",  4], ["crouch-light-kick-3",  4],
        ["crouch-light-kick-2", 16], ["crouch-light-kick-3",  4],
        ["crouch-light-kick-3", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_MEDIUM_KICK_CLOSE]: [
        ["crouch-3",  1], ["crouch-light-kick-3",  3], ["crouch-light-kick-close-1",  8],
        ["crouch-light-kick-3",  4],
        ["crouch-light-kick-3", FrameDelay.TRANSITION],
      ],

      [FighterState.CROUCH_HEAVY_KICK]: [
        ["crouch-3",  1], ["crouch-3",  4], ["crouch-light-kick-3",  4],
        ["crouch-heavy-kick-1", 18], ["crouch-light-kick-3", 20],
        ["crouch-light-kick-3", FrameDelay.TRANSITION],
      ],

      [FighterState.JUMP_UP_LIGHT_PUNCH]: [
        ["jump-up-light-punch-1",  3], ["jump-up-light-punch-2",  4], ["jump-up-light-punch-3",  4],
        ["jump-up-light-punch-2",  4],
        ["jump-up-light-punch-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_UP_MEDIUM_PUNCH]: [
        ["jump-up-light-punch-1",  3], ["jump-up-light-punch-2",  4], ["jump-up-light-punch-3",  4],
        ["jump-up-light-punch-2",  4],
        ["jump-up-light-punch-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_UP_HEAVY_PUNCH]: [
        ["jump-up-light-punch-1",  3], ["jump-up-light-punch-2",  4], ["jump-up-heavy-punch-1",  4],
        ["jump-up-light-punch-2",  4],
        ["jump-up-light-punch-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_DIAGONAL_LIGHT_PUNCH]: [
        ["jump-up-light-punch-1",  3], ["jump-up-light-punch-2",  4], ["jump-up-light-punch-3",  4],
        ["jump-up-light-punch-2",  4],
        ["jump-up-light-punch-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_DIAGONAL_MEDIUM_PUNCH]: [
        ["jump-up-light-punch-1",  3], ["jump-up-light-punch-2",  4], ["jump-up-light-punch-3",  4],
        ["jump-up-light-punch-2",  4],
        ["jump-up-light-punch-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_DIAGONAL_HEAVY_PUNCH]: [
        ["jump-up-light-punch-1",  3], ["jump-up-light-punch-2",  4], ["jump-up-heavy-punch-1",  4],
        ["jump-up-light-punch-2",  4],
        ["jump-up-light-punch-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_UP_LIGHT_KICK]: [
        ["jump-up-light-kick-1",  4], ["jump-up-light-kick-2",  6], ["jump-up-light-kick-3",  6],
        ["jump-up-light-kick-2",  4],
        ["jump-up-light-kick-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_UP_MEDIUM_KICK]: [
        ["jump-up-light-kick-1",  4], ["jump-up-light-kick-2",  6], ["jump-up-light-kick-3",  6],
        ["jump-up-light-kick-2",  4],
        ["jump-up-light-kick-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_UP_HEAVY_KICK]: [
        ["jump-up-heavy-kick-1",  1], ["jump-up-heavy-kick-2",  2], ["jump-up-heavy-kick-3",  3],
        ["jump-up-heavy-kick-4",  4], ["jump-up-heavy-kick-5",  6], ["jump-up-heavy-kick-4",  4],
        ["jump-up-heavy-kick-6",  3],
        ["jump-up-heavy-kick-7", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_DIAGONAL_LIGHT_KICK]: [
        ["jump-up-light-kick-1",  4], ["jump-up-light-kick-2",  6], ["jump-up-light-kick-3",  6],
        ["jump-up-light-kick-2",  4],
        ["jump-up-light-kick-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_DIAGONAL_MEDIUM_KICK]: [
        ["jump-up-light-kick-1",  4], ["jump-up-light-kick-2",  6], ["jump-up-light-kick-3",  6],
        ["jump-up-light-kick-2",  4],
        ["jump-up-light-kick-1", FrameDelay.FREEZE],
      ],

      [FighterState.JUMP_DIAGONAL_HEAVY_KICK]: [
        ["jump-up-heavy-kick-1",  1], ["jump-up-heavy-kick-2",  2], ["jump-up-heavy-kick-3",  3],
        ["jump-up-heavy-kick-4",  4], ["jump-up-heavy-kick-5",  6], ["jump-up-heavy-kick-4",  4],
        ["jump-up-heavy-kick-6",  3],
        ["jump-up-heavy-kick-7", FrameDelay.FREEZE],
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
        ["sweep-fall-1",  8], ["sweep-fall-2",  8],
        ["sweep-fall-3", FrameDelay.FREEZE],
      ],

      [FighterState.SWEEP_GROUNDED]: [
        ["sweep-grounded-1", FrameDelay.FREEZE],
      ],

      [FighterState.GETUP]: [
        ["getup-1",  7], ["getup-2",  6], ["getup-3",  5],
        ["getup-4",  4],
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
        ["hit-stomach-1", FIGHTER_HURT_DELAY], ["hit-stomach-1", 11],
        ["hit-stomach-1", FrameDelay.TRANSITION],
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
        ["hurt-air-1", FrameDelay.FREEZE],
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
        ["winner-pose-1",  8], ["winner-pose-2",  8], ["winner-pose-3",  8],
        ["winner-pose-4",  8], ["winner-pose-5",  8], ["winner-pose-6",  7],
        ["winner-pose-6",  1], ["winner-pose-7",  8], ["winner-pose-4",  8],
        ["winner-pose-5",  8], ["winner-pose-2",  8], ["winner-pose-3",  8],
      ],

      [FighterState.WINNER_POSE_2]: [
        ["idle-1",  8], ["crouch-1",  8], ["jump-up-1",  8],
        ["jump-up-2",  8], ["jump-up-3",  8],
        ["winner-pose-8", FrameDelay.FREEZE],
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
        ["block-crouch-2",  8], ["block-crouch-2",  8], ["block-crouch-2",  8],
        ["block-crouch-2", FrameDelay.TRANSITION],
      ],

      [FighterState.STUN]: [
        ["stun-3", 24], ["stun-2", 20], ["stun-1", 28],
        ["stun-2", 22],
      ],

      [FighterState.ELECTROCUTED]: [
        ["electrocuted-1",  5], ["electrocuted-2",  5],
      ],

      ...BurnAnimations,

      [FighterState.THROWN_FALL]: [
        ["thrown-fall", FrameDelay.FREEZE], ["knockdown-4", FrameDelay.FREEZE],
        ["ko-impact-1",  4], ["ko-impact-1", FrameDelay.TRANSITION],
        ["ko-bounce-1", FrameDelay.FREEZE], ["ko-grounded-1", FrameDelay.FREEZE],
        ["thrown-fall-2", FrameDelay.FREEZE],
      ],

      [FighterState.THROWN]: [
        ["hit-face-1",  8], ["hit-face-2",  8], ["hit-face-3",  8],
        ["hit-face-4",  8], ["hit-stomach-1",  8], ["hit-stomach-2",  8],
        ["hit-stomach-3",  8], ["hit-stomach-4",  8], ["ko-impact-1",  8],
        ["thrown-1",  8], ["getup-1",  8], ["thrown-2",  8],
        ["thrown-3",  8], ["thrown-4",  8], ["thrown-5",  8],
        ["thrown-6",  8], ["thrown-7",  8], ["thrown-8",  8],
        ["thrown-9",  8], ["thrown-10",  8], ["thrown-11",  8],
        ["thrown-12",  8], ["thrown-13",  8],
        ["thrown-13", FrameDelay.TRANSITION],
      ],

      [FighterState.KNOCKDOWN]: [
        ["knockdown-1",  4], ["knockdown-2",  4],
        ["knockdown-3", FrameDelay.FREEZE],
      ],

      [FighterState.KNOCKDOWN_1]: [
        ["knockdown-3",  8],
        ["knockdown-3", FrameDelay.TRANSITION],
      ],

      [FighterState.KNOCKDOWN_2]: [
        ["knockdown-1",  4], ["knockdown-2",  4], ["knockdown-3",  8],
        ["knockdown-3", FrameDelay.TRANSITION],
      ],

      [FighterState.KNOCKDOWN_3]: [
        ["hit-face-2",  4], ["knockdown-3",  8],
        ["knockdown-3", FrameDelay.TRANSITION],
      ],

      [FighterState.KNOCKDOWN_4]: [
        ["knockdown-4",  8],
        ["knockdown-4", FrameDelay.TRANSITION],
      ],

      [FighterState.KNOCKDOWN_AIR]: [
        ["knockdown-3",  8],
        ["knockdown-3", FrameDelay.TRANSITION],
      ],

      [FighterState.DRILL_HEAD_BUTT]: [
        ["drill-head-butt-1",  5], ["drill-head-butt-2",  4],
        ["drill-head-butt-3",  4], ["drill-head-butt-4",  4],
        ["drill-head-butt-5",  4],
      ],

      [FighterState.DRILL_KICK]: [
        ["drill-kick-1",  5], ["drill-kick-2",  4], ["drill-kick-3",  4],
        ["drill-kick-4",  4], ["drill-kick-5",  4],
      ],

      [FighterState.YOGA_FIRE_LIGHT]: [
        ["yoga-fire-6",  2, 'dhalsim-yoga'], ["yoga-fire-1",  2], ["yoga-fire-2",  7],
        ["yoga-fire-3",  3], ["yoga-fire-4",  3], ["yoga-fire-5",  6],
        ["yoga-fire-4",  3, 'dhalsim-fire'], ["yoga-fire-4", 26],
        ["yoga-fire-4", FrameDelay.TRANSITION],
      ],

      [FighterState.YOGA_FIRE_MEDIUM]: [
        ["yoga-fire-6",  2, 'dhalsim-yoga'], ["yoga-fire-1",  2], ["yoga-fire-2",  7],
        ["yoga-fire-3",  3], ["yoga-fire-4",  3], ["yoga-fire-5",  6],
        ["yoga-fire-4",  3, 'dhalsim-fire'], ["yoga-fire-4", 26],
        ["yoga-fire-4", FrameDelay.TRANSITION],
      ],

      [FighterState.YOGA_FIRE_HEAVY]: [
        ["yoga-fire-6",  2, 'dhalsim-yoga'], ["yoga-fire-1",  2], ["yoga-fire-2",  7],
        ["yoga-fire-3",  3], ["yoga-fire-4",  3], ["yoga-fire-5",  6],
        ["yoga-fire-4",  3, 'dhalsim-fire'], ["yoga-fire-4", 26],
        ["yoga-fire-4", FrameDelay.TRANSITION],
      ],

      [FighterState.YOGA_FLAME_LIGHT]: [
        ["yoga-fire-6",  2, 'dhalsim-yoga'], ["yoga-flame-1",  2], ["yoga-flame-2",  4],
        ["yoga-fire-1",  2], ["yoga-fire-2",  4], ["yoga-flame-3",  3, 'dhalsim-flame'],
        ["yoga-flame-4",  3], ["yoga-flame-5",  6], ["yoga-flame-5", 49, 'dhalsim-flame'],
        ["yoga-flame-5", FrameDelay.TRANSITION],
      ],

      [FighterState.YOGA_FLAME_MEDIUM]: [
        ["yoga-fire-6",  2, 'dhalsim-yoga'], ["yoga-flame-1",  2], ["yoga-flame-2",  4],
        ["yoga-fire-1",  2], ["yoga-fire-2",  4], ["yoga-flame-3",  3, 'dhalsim-flame'],
        ["yoga-flame-4",  3], ["yoga-flame-5",  6], ["yoga-flame-5", 65, 'dhalsim-flame'],
        ["yoga-flame-5", FrameDelay.TRANSITION],
      ],

      [FighterState.YOGA_FLAME_HEAVY]: [
        ["yoga-fire-6",  2, 'dhalsim-yoga'], ["yoga-flame-1",  2], ["yoga-flame-2",  4],
        ["yoga-fire-1",  2], ["yoga-fire-2",  4], ["yoga-flame-3",  3, 'dhalsim-flame'],
        ["yoga-flame-4",  3], ["yoga-flame-5",  6], ["yoga-flame-5", 81, 'dhalsim-flame'],
        ["yoga-flame-5", FrameDelay.TRANSITION],
      ],

      [FighterState.GRAB]: [
        ["grab-1",  8], ["grab-2",  4], ["grab-3",  4],
        ["grab-4",  1], ["grab-4", 11, "medium-punch-hit"], ["grab-3", 12],
      ],

      [FighterState.THROW]: [
        ["throw-1", 15], ["throw-2", 10], ["throw-3",  6],
        ["throw-4",  6], ["throw-4", 30], ["throw-4",  1],
        ["throw-4", FrameDelay.TRANSITION],
      ],

      [FighterState.YOGA_FIRE_PROJECTILE]: [
        ["projectile-empty-1",  1], ["yoga-fire-projectile-1",  3], ["projectile-empty-1",  1],
        ["yoga-fire-projectile-2",  3], ["projectile-empty-1",  1], ["yoga-fire-projectile-3",  3],
        ["projectile-empty-1",  1], ["yoga-fire-projectile-4",  3], ["projectile-empty-1",  1],
        ["yoga-fire-projectile-5",  3], ["projectile-empty-1",  1], ["yoga-fire-projectile-6",  3],
        ["projectile-empty-1",  1], ["yoga-fire-projectile-7",  3], ["projectile-empty-1",  1],
        ["yoga-fire-projectile-8",  3],
      ],

      [FighterState.YOGA_FLAME_PROJECTILE_LIGHT]: [
        ["yoga-flame-projectile-15",  1], ["yoga-flame-projectile-1",  3], ["yoga-flame-projectile-15",  1],
        ["yoga-flame-projectile-2",  3], ["yoga-flame-projectile-15",  1], ["yoga-flame-projectile-3",  3],
        ["yoga-flame-projectile-16",  1], ["yoga-flame-projectile-4",  3], ["yoga-flame-projectile-16",  1],
        ["yoga-flame-projectile-5",  3], ["yoga-flame-projectile-17",  1], ["yoga-flame-projectile-6",  3],
        ["yoga-flame-projectile-17",  1], ["yoga-flame-projectile-7",  3], ["yoga-flame-projectile-17",  1],
        ["yoga-flame-projectile-8",  3], ["yoga-flame-projectile-17",  1], ["yoga-flame-projectile-9",  3],
        ["yoga-flame-projectile-17",  1], ["yoga-flame-projectile-7",  3], ["yoga-flame-projectile-17",  1],
        ["yoga-flame-projectile-10",  3], ["yoga-flame-projectile-15",  1], ["yoga-flame-projectile-11",  3],
        ["yoga-flame-projectile-15",  1], ["yoga-flame-projectile-12",  3], ["yoga-flame-projectile-15",  1],
        ["yoga-flame-projectile-13",  3], ["yoga-flame-projectile-15",  1], ["yoga-flame-projectile-14",  3],
      ],

      [FighterState.YOGA_FLAME_PROJECTILE_MEDIUM]: [
        ["yoga-flame-projectile-15",  1], ["yoga-flame-projectile-1",  3], ["yoga-flame-projectile-15",  1],
        ["yoga-flame-projectile-2",  3], ["yoga-flame-projectile-15",  1], ["yoga-flame-projectile-3",  3],
        ["yoga-flame-projectile-16",  1], ["yoga-flame-projectile-4",  3], ["yoga-flame-projectile-16",  1],
        ["yoga-flame-projectile-5",  3], ["yoga-flame-projectile-17",  1], ["yoga-flame-projectile-6",  3],
        ["yoga-flame-projectile-17",  1], ["yoga-flame-projectile-7",  3], ["yoga-flame-projectile-17",  1],
        ["yoga-flame-projectile-8",  3], ["yoga-flame-projectile-17",  1], ["yoga-flame-projectile-9",  3],
        ["yoga-flame-projectile-17",  1], ["yoga-flame-projectile-7",  3], ["yoga-flame-projectile-17",  1],
        ["yoga-flame-projectile-8",  3], ["yoga-flame-projectile-17",  1], ["yoga-flame-projectile-9",  3],
        ["yoga-flame-projectile-17",  1], ["yoga-flame-projectile-7",  3], ["yoga-flame-projectile-17",  1],
        ["yoga-flame-projectile-8",  3], ["yoga-flame-projectile-17",  1], ["yoga-flame-projectile-10",  3],
        ["yoga-flame-projectile-15",  1], ["yoga-flame-projectile-11",  3], ["yoga-flame-projectile-15",  1],
        ["yoga-flame-projectile-12",  3], ["yoga-flame-projectile-15",  1], ["yoga-flame-projectile-13",  3],
        ["yoga-flame-projectile-15",  1], ["yoga-flame-projectile-14",  3],
      ],

      [FighterState.YOGA_FLAME_PROJECTILE_HEAVY]: [
        ["yoga-flame-projectile-15",  1], ["yoga-flame-projectile-1",  3], ["yoga-flame-projectile-15",  1],
        ["yoga-flame-projectile-2",  3], ["yoga-flame-projectile-15",  1], ["yoga-flame-projectile-3",  3],
        ["yoga-flame-projectile-16",  1], ["yoga-flame-projectile-4",  3], ["yoga-flame-projectile-16",  1],
        ["yoga-flame-projectile-5",  3], ["yoga-flame-projectile-17",  1], ["yoga-flame-projectile-6",  3],
        ["yoga-flame-projectile-17",  1], ["yoga-flame-projectile-7",  3], ["yoga-flame-projectile-17",  1],
        ["yoga-flame-projectile-8",  3], ["yoga-flame-projectile-17",  1], ["yoga-flame-projectile-9",  3],
        ["yoga-flame-projectile-17",  1], ["yoga-flame-projectile-7",  3], ["yoga-flame-projectile-17",  1],
        ["yoga-flame-projectile-8",  3], ["yoga-flame-projectile-17",  1], ["yoga-flame-projectile-9",  3],
        ["yoga-flame-projectile-17",  1], ["yoga-flame-projectile-7",  3], ["yoga-flame-projectile-17",  1],
        ["yoga-flame-projectile-8",  3], ["yoga-flame-projectile-17",  1], ["yoga-flame-projectile-9",  3],
        ["yoga-flame-projectile-17",  1], ["yoga-flame-projectile-7",  3], ["yoga-flame-projectile-17",  1],
        ["yoga-flame-projectile-8",  3], ["yoga-flame-projectile-17",  1], ["yoga-flame-projectile-9",  3],
        ["yoga-flame-projectile-15",  1], ["yoga-flame-projectile-10",  3], ["yoga-flame-projectile-15",  1],
        ["yoga-flame-projectile-11",  3], ["yoga-flame-projectile-15",  1], ["yoga-flame-projectile-12",  3],
        ["yoga-flame-projectile-15",  1], ["yoga-flame-projectile-13",  3], ["yoga-flame-projectile-15",  1],
        ["yoga-flame-projectile-14",  3],
      ],
    };

    this.holdAttackFrame = true;

    this.states[FighterState.LIGHT_PUNCH].closeAttack         = { range: 51, animation: FighterState.LIGHT_PUNCH_CLOSE };
    this.states[FighterState.MEDIUM_PUNCH].closeAttack        = { range: 48, animation: FighterState.MEDIUM_PUNCH_CLOSE };
    this.states[FighterState.HEAVY_PUNCH].closeAttack         = { range: 60, animation: FighterState.HEAVY_PUNCH_CLOSE };
    this.states[FighterState.LIGHT_KICK].closeAttack          = { range: 51, animation: FighterState.LIGHT_KICK_CLOSE };
    this.states[FighterState.MEDIUM_KICK].closeAttack         = { range: 56, animation: FighterState.MEDIUM_KICK_CLOSE, hurtStrength: FighterAttackStrength.LIGHT };
    this.states[FighterState.HEAVY_KICK].closeAttack          = { range: 66, animation: FighterState.HEAVY_KICK_CLOSE };
    this.states[FighterState.CROUCH_LIGHT_PUNCH].closeAttack  = { range: 47, animation: FighterState.CROUCH_LIGHT_PUNCH_CLOSE };
    this.states[FighterState.CROUCH_MEDIUM_PUNCH].closeAttack = { range: 47, animation: FighterState.CROUCH_MEDIUM_PUNCH_CLOSE };
    this.states[FighterState.CROUCH_LIGHT_KICK].closeAttack   = { range: 50, animation: FighterState.CROUCH_LIGHT_KICK_CLOSE };
    this.states[FighterState.CROUCH_MEDIUM_KICK].closeAttack  = { range: 60, animation: FighterState.CROUCH_MEDIUM_KICK_CLOSE };

    this.states[FighterState.JUMP_UP_HEAVY_PUNCH].directionalAttack = {
      isPressed: this.canDive.bind(this),
      animation: FighterState.DRILL_HEAD_BUTT,
    };

    this.states[FighterState.JUMP_UP_HEAVY_KICK].directionalAttack = {
      isPressed: this.canDive.bind(this),
      animation: FighterState.DRILL_KICK,
    };

    this.states[FighterState.JUMP_DIAGONAL_HEAVY_PUNCH].directionalAttack = this.states[FighterState.JUMP_UP_HEAVY_PUNCH].directionalAttack;
    this.states[FighterState.JUMP_DIAGONAL_HEAVY_KICK].directionalAttack = this.states[FighterState.JUMP_UP_HEAVY_KICK].directionalAttack;

    this.jumpAttackLoopFrames = {
      [FighterState.JUMP_UP_HEAVY_PUNCH]:       1,
      [FighterState.JUMP_UP_HEAVY_KICK]:        1,
      [FighterState.JUMP_DIAGONAL_HEAVY_PUNCH]: 1,
      [FighterState.JUMP_DIAGONAL_HEAVY_KICK]:  1,
    };

    this.secondHitFrames = {
      [FighterState.HEAVY_PUNCH_CLOSE]: 4,
    };

    this.winnerFloatSteps = [
      0, 49, 97, 142, 180, 212, 236, 250, 256, 250, 236, 212, 180, 142, 97, 49,
      0, -49, -97, -142, -180, -212, -236, -250, -256, -250, -236, -212, -180, -142, -97, -49,
    ];

    this.animationHitSounds = {
      [FighterState.LIGHT_KICK]:                this.hitStrengthSounds[FighterAttackStrength.MEDIUM][FighterAttackType.KICK],
      [FighterState.MEDIUM_KICK_CLOSE]:         this.hitStrengthSounds[FighterAttackStrength.LIGHT][FighterAttackType.KICK],
      [FighterState.CROUCH_LIGHT_PUNCH_CLOSE]:  this.hitStrengthSounds[FighterAttackStrength.MEDIUM][FighterAttackType.PUNCH],
      [FighterState.JUMP_UP_LIGHT_KICK]:        this.hitStrengthSounds[FighterAttackStrength.LIGHT][FighterAttackType.PUNCH],
      [FighterState.JUMP_UP_MEDIUM_KICK]:       this.hitStrengthSounds[FighterAttackStrength.MEDIUM][FighterAttackType.PUNCH],
      [FighterState.JUMP_UP_HEAVY_KICK]:        this.hitStrengthSounds[FighterAttackStrength.HEAVY][FighterAttackType.PUNCH],
      [FighterState.JUMP_DIAGONAL_LIGHT_KICK]:  this.hitStrengthSounds[FighterAttackStrength.LIGHT][FighterAttackType.PUNCH],
      [FighterState.JUMP_DIAGONAL_MEDIUM_KICK]: this.hitStrengthSounds[FighterAttackStrength.MEDIUM][FighterAttackType.PUNCH],
      [FighterState.JUMP_DIAGONAL_HEAVY_KICK]:  this.hitStrengthSounds[FighterAttackStrength.HEAVY][FighterAttackType.PUNCH],
    };

    this.addSpecialMove(SpecialMove.YOGA_FLAME, {
      motion: SpecialMoveMotion.HALF_CIRCLE_FORWARD, attackType: FighterAttackType.PUNCH, cancelFrames: 1,
      update: this.handleProjectileState,
      damage: [27, 27, 15], score: 1000, effect: FighterState.BURNED, hitSound: document.querySelector('audio#dhalsim-fire-hit'),
      projectile: {
        animations: [FighterState.YOGA_FLAME_PROJECTILE_LIGHT, FighterState.YOGA_FLAME_PROJECTILE_MEDIUM, FighterState.YOGA_FLAME_PROJECTILE_HEAVY],
        frame: 15, x: -72, y: -30, offsets: { 1: [38, -59], 2: [60, -42], 5: [73, -29] },
        closing: { frames: 9, hitDelay: 22, blockDelay: 19 },
      },
    });

    this.addSpecialMove(SpecialMove.YOGA_FIRE, {
      motion: SpecialMoveMotion.QUARTER_CIRCLE_FORWARD, attackType: FighterAttackType.PUNCH, cancelFrames: 1,
      update: this.handleProjectileState,
      damage: [22, 22, 21], score: 500, effect: FighterState.BURNED, hitSound: document.querySelector('audio#dhalsim-fire-hit'),
      projectile: { animation: FighterState.YOGA_FIRE_PROJECTILE, frame: 12, x: 56, y: -40, loop: 0 },
    });

    this.throwMoves = {
      [FighterState.GRAB]: {
        splash: [32, -86],
        box: ThrowBox.GROUND_LONG, fixed: true, release: 180, damage: 30, score: 500,
        loop: 1, counter: 12, escape: 46, hitFrames: [4],
        poses: {
          Blanka:  [[2, 38, 0, -1], [4, 50, 0, -1], [4, 50, -1, -1], [7, 50, -1, -1], [7, 50, -1, -1], [4, 50, -1, -1]],
          Chunli:  [[3, 38, 0, -1], [4, 32, 0, -1], [4, 31, 0, -1], [6, 19, 0, -1], [6, 19, 0, -1], [4, 29, 0, -1]],
          EHonda:  [[2, 39, 0, -1], [3, 46, 0, -1], [3, 46, 0, -1], [5, 46, 0, -1], [5, 46, 0, -1], [3, 46, 0, -1]],
          Guile:   [[0, 74, 0, -1], [4, 51, 0, -1], [4, 50, 0, -1], [7, 50, 0, -1], [7, 50, 0, -1], [5, 50, 0, -1]],
          Ken:     [[1, 54, 0, -1], [4, 38, 0, -1], [4, 37, 0, -1], [6, 36, 0, -1], [6, 36, 0, -1], [5, 37, 0, -1]],
          Ryu:     [[1, 54, 0, -1], [4, 38, 0, -1], [4, 37, 0, -1], [6, 36, 0, -1], [6, 36, 0, -1], [5, 37, 0, -1]],
          Zangief: [[1, 72, 0, -1], [5, 58, 0, -1], [5, 57, 0, -1], [6, 57, 0, -1], [6, 57, 0, -1], [5, 57, 0, -1]],
        },
      },

      [FighterState.THROW]: {
        box: ThrowBox.GROUND_LONG, reverse: true, release: 38, damage: 34, score: 500,
        velocity: { x: 3.5, y: -3.5 }, gravity: 72 / 256 * FPS * FPS,
        poses: {
          Blanka:  [[2, -38, 0, 1], [4, -58, -25, 1], [23, -12, -122, -1], [14, 64, -64, -1], [10, 127, -64, 1]],
          Chunli:  [[3, -38, 0, 1], [4, -40, -18, 1], [23, -27, -19, -1], [16, 48, -48, -1], [9, 127, -96, 1]],
          EHonda:  [[2, -39, 0, 1], [19, -90, -62, -1], [21, -12, -75, -1], [8, 127, -63, 1], [7, 127, -80, 1]],
          Guile:   [[0, -74, 0, 1], [5, -53, -17, 1], [14, -20, -66, -1], [12, 103, -62, -1], [9, 127, -80, 1]],
          Ken:     [[1, -54, 0, 1], [5, -42, -17, 1], [24, -13, -73, -1], [20, 72, -32, -1], [9, 127, -62, 1]],
          Ryu:     [[1, -54, 0, 1], [5, -42, -17, 1], [24, -13, -73, -1], [20, 72, -32, -1], [9, 127, -62, 1]],
          Zangief: [[1, -72, 0, 1], [6, -62, -13, 1], [18, -7, -62, -1], [21, 104, -54, -1], [11, 127, -56, 1]],
        },
      },
    };

    this.states[FighterState.MEDIUM_PUNCH].throw = FighterState.GRAB;
    this.states[FighterState.HEAVY_PUNCH].throw  = FighterState.THROW;

    this.initialVelocity = {
      x: {
        [FighterState.WALK_FORWARD]:   120,
        [FighterState.WALK_BACKWARD]:  -82.5,
        [FighterState.JUMP_FORWARD]:    576 / 256 * FPS,
        [FighterState.JUMP_BACKWARD]:  -608 / 256 * FPS,
      },
      jump: {
        [FighterState.JUMP_UP]:       -1536 / 256 * FPS,
        [FighterState.JUMP_FORWARD]:  -1536 / 256 * FPS,
        [FighterState.JUMP_BACKWARD]: -1568 / 256 * FPS,
      },
    };

    this.gravity          =  48 / 256 * FPS * FPS;
    this.jumpAcceleration =   5 / 256 * FPS * FPS;
  }

  handleCrouchAttackInit(time) {
    super.handleCrouchAttackInit(time);
    this.crouchSlideStarted = false;
    this.slideStartTime = time.previous + 11 * FRAME_TIME;
  }

  handleCrouchAttackState(time) {
    if ([
      FighterState.CROUCH_LIGHT_KICK,
      FighterState.CROUCH_MEDIUM_KICK,
      FighterState.CROUCH_HEAVY_KICK,
    ].includes(this.currentAnimation)) {
      const delay = this.attackStruck ? (FIGHTER_HURT_DELAY - 1) * FRAME_TIME : 0;
      if (this.animationFrame === 3 && !this.crouchSlideStarted && Math.round(time.previous) >= Math.round(this.slideStartTime + delay)) {
        this.velocity.x = {
          [FighterAttackStrength.LIGHT]:  10 * FPS,
          [FighterAttackStrength.MEDIUM]: 12 * FPS,
          [FighterAttackStrength.HEAVY]:  14 * FPS,
        }[this.states[this.currentState].attackStrength];
        this.crouchSlideStarted = true;
      } else if (this.crouchSlideStarted) {
        this.velocity.x = Math.max(0, this.velocity.x - FPS * FPS * time.secondsPassed);
      }

      if (this.isAnimationCompleted()) super.handleCrouchAttackState(time);
      return;
    }

    super.handleCrouchAttackState(time);
  }

  canDive() {
    const velocity = Math.round(this.velocity.y * 256 / FPS);
    return velocity > -256 && velocity <= 256 && control.isDown(this.playerId);
  }

  handleJumpAttackInit(time) {
    super.handleJumpAttackInit(time);

    this.diving = this.currentAnimation === FighterState.DRILL_HEAD_BUTT || this.currentAnimation === FighterState.DRILL_KICK;
    if (!this.diving) return;

    this.velocity = this.states[this.currentState].attackType === FighterAttackType.PUNCH
      ? { x: 1181 / 256 * FPS, y: 427 / 256 * FPS }
      : { x: 1063 / 256 * FPS, y: 621 / 256 * FPS };
  }

  handleJumpInit(time) {
    super.handleJumpInit(time);
    this.diving = false;
  }

  updateJumpVelocity(time) {
    if (!this.diving) super.updateJumpVelocity(time);
  }

  handleWinnerPoseInit(time) {
    super.handleWinnerPoseInit(time);
    this.winnerFloatFrame = 0;
    this.previousWinnerFrame = -1;
  }

  handleWinnerPoseState(time) {
    super.handleWinnerPoseState(time);
    if (this.winnerPose === 0) {
      if (this.animationFrame === 8 && this.previousWinnerFrame !== 8) this.direction *= -1;
      this.previousWinnerFrame = this.animationFrame;
    } else if (this.animationFrame === 5) {
      this.position.y -= this.winnerFloatSteps[this.winnerFloatFrame] / 256;
      this.winnerFloatFrame = (this.winnerFloatFrame + 1) % this.winnerFloatSteps.length;
    }
  }
}
