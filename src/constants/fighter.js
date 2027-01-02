export const FIGHTER_PUSH_FRICTION = 66;
export const FIGHTER_START_DISTANCE = 88;

export const FIGHTER_HURT_DELAY = 7 + 8;

export const FrameDelay = {
  FREEZE:      0,
  TRANSITION: -1,
};

export const FighterDirection = {
  LEFT:  -1,
  RIGHT:  1,
};

export const FighterId = {
  BLANKA:  'BLANKA',
  CHUNLI:  'CHUNLI',
  DHALSIM: 'DHALSIM',
  EHONDA:  'EHONDA',
  GUILE:   'GUILE',
  KEN:     'KEN',
  RYU:     'RYU',
  ZANGIEF: 'ZANGIEF',
};

export const FighterAttackType = {
  PUNCH: 'PUNCH',
  KICK:  'KICK',
};

export const FighterAttackReaction = {
  NORMAL:    0,
  SWEEP:     1,
  JUMP:      2,
  KNOCKDOWN: 4,
};

export const FighterAttackStrength = {
  LIGHT:  'LIGHT',
  MEDIUM: 'MEDIUM',
  HEAVY:  'HEAVY',
};

export const FighterHurtBox = {
  HEAD: 'HEAD',
  BODY: 'BODY',
  FEET: 'FEET',
};

export const FighterHurtBy = {
  FIGHTER:    'FIGHTER',
  PROJECTILE: 'PROJECTILE',
};

export const FighterAttackBaseData = {
  [FighterAttackStrength.LIGHT]: {
    score:  100,
    damage:  12,
    pushback: [4, 4, 4, 4, 3, 3, 3, 2, 1, 1, 1],
  },
  [FighterAttackStrength.MEDIUM]: {
    score:  300,
    damage:  20,
    pushback: [6, 6, 6, 5, 5, 5, 4, 4, 3, 3, 2, 1, 1, 1, 1, 1],
  },
  [FighterAttackStrength.HEAVY]: {
    score:  500,
    damage:  28,
    pushback: [8, 8, 8, 7, 7, 7, 6, 5, 5, 4, 3, 2, 1, 1, 1, 1, 1, 1, 1, 1],
  },
};

export const FighterState = {
  IDLE:             'IDLE',
  WALK_FORWARD:     'WALK_FORWARD',
  WALK_BACKWARD:    'WALK_BACKWARD',
  JUMP_START:       'JUMP_START',
  JUMP_UP:          'JUMP_UP',
  JUMP_FORWARD:     'JUMP_FORWARD',
  JUMP_BACKWARD:    'JUMP_BACKWARD',
  JUMP_LAND:        'JUMP_LAND',
  CROUCH:           'CROUCH',
  CROUCH_DOWN:      'CROUCH_DOWN',
  CROUCH_UP:        'CROUCH_UP',
  IDLE_TURN:        'IDLE_TURN',
  CROUCH_TURN:      'CROUCH_TURN',

  LIGHT_PUNCH:      'LIGHT_PUNCH',
  MEDIUM_PUNCH:     'MEDIUM_PUNCH',
  HEAVY_PUNCH:      'HEAVY_PUNCH',
  LIGHT_KICK:       'LIGHT_KICK',
  MEDIUM_KICK:      'MEDIUM_KICK',
  HEAVY_KICK:       'HEAVY_KICK',

  LIGHT_PUNCH_CLOSE:  'LIGHT_PUNCH_CLOSE',
  MEDIUM_PUNCH_CLOSE: 'MEDIUM_PUNCH_CLOSE',
  HEAVY_PUNCH_CLOSE:  'HEAVY_PUNCH_CLOSE',
  LIGHT_KICK_CLOSE:   'LIGHT_KICK_CLOSE',
  MEDIUM_KICK_CLOSE:  'MEDIUM_KICK_CLOSE',
  HEAVY_KICK_CLOSE:   'HEAVY_KICK_CLOSE',

  CROUCH_LIGHT_PUNCH:  'CROUCH_LIGHT_PUNCH',
  CROUCH_MEDIUM_PUNCH: 'CROUCH_MEDIUM_PUNCH',
  CROUCH_HEAVY_PUNCH:  'CROUCH_HEAVY_PUNCH',
  CROUCH_LIGHT_KICK:   'CROUCH_LIGHT_KICK',
  CROUCH_MEDIUM_KICK:  'CROUCH_MEDIUM_KICK',
  CROUCH_HEAVY_KICK:   'CROUCH_HEAVY_KICK',

  CROUCH_LIGHT_PUNCH_CLOSE:  'CROUCH_LIGHT_PUNCH_CLOSE',
  CROUCH_MEDIUM_PUNCH_CLOSE: 'CROUCH_MEDIUM_PUNCH_CLOSE',
  CROUCH_LIGHT_KICK_CLOSE:   'CROUCH_LIGHT_KICK_CLOSE',
  CROUCH_MEDIUM_KICK_CLOSE:  'CROUCH_MEDIUM_KICK_CLOSE',

  JUMP_UP_LIGHT_PUNCH:  'JUMP_UP_LIGHT_PUNCH',
  JUMP_UP_MEDIUM_PUNCH: 'JUMP_UP_MEDIUM_PUNCH',
  JUMP_UP_HEAVY_PUNCH:  'JUMP_UP_HEAVY_PUNCH',
  JUMP_UP_LIGHT_KICK:   'JUMP_UP_LIGHT_KICK',
  JUMP_UP_MEDIUM_KICK:  'JUMP_UP_MEDIUM_KICK',
  JUMP_UP_HEAVY_KICK:   'JUMP_UP_HEAVY_KICK',

  JUMP_DIAGONAL_LIGHT_PUNCH:  'JUMP_DIAGONAL_LIGHT_PUNCH',
  JUMP_DIAGONAL_MEDIUM_PUNCH: 'JUMP_DIAGONAL_MEDIUM_PUNCH',
  JUMP_DIAGONAL_HEAVY_PUNCH:  'JUMP_DIAGONAL_HEAVY_PUNCH',
  JUMP_DIAGONAL_LIGHT_KICK:   'JUMP_DIAGONAL_LIGHT_KICK',
  JUMP_DIAGONAL_MEDIUM_KICK:  'JUMP_DIAGONAL_MEDIUM_KICK',
  JUMP_DIAGONAL_HEAVY_KICK:   'JUMP_DIAGONAL_HEAVY_KICK',

  BLOCK_STAND:        'BLOCK_STAND',
  BLOCK_CROUCH:       'BLOCK_CROUCH',
  BLOCK_STAND_LIGHT:  'BLOCK_STAND_LIGHT',
  BLOCK_STAND_MEDIUM: 'BLOCK_STAND_MEDIUM',
  BLOCK_STAND_HEAVY:  'BLOCK_STAND_HEAVY',
  BLOCK_CROUCH_LIGHT:  'BLOCK_CROUCH_LIGHT',
  BLOCK_CROUCH_MEDIUM: 'BLOCK_CROUCH_MEDIUM',
  BLOCK_CROUCH_HEAVY:  'BLOCK_CROUCH_HEAVY',

  HURT_HEAD_LIGHT:    'HURT_HEAD_LIGHT',
  HURT_HEAD_MEDIUM:   'HURT_HEAD_MEDIUM',
  HURT_HEAD_HEAVY:    'HURT_HEAD_HEAVY',
  HURT_BODY_LIGHT:    'HURT_BODY_LIGHT',
  HURT_BODY_MEDIUM:   'HURT_BODY_MEDIUM',
  HURT_BODY_HEAVY:    'HURT_BODY_HEAVY',
  HURT_CROUCH_LIGHT:  'HURT_CROUCH_LIGHT',
  HURT_CROUCH_MEDIUM: 'HURT_CROUCH_MEDIUM',
  HURT_CROUCH_HEAVY:  'HURT_CROUCH_HEAVY',
  HURT_AIR:           'HURT_AIR',

  SWEEP_FALL:       'SWEEP_FALL',
  SWEEP_GROUNDED:   'SWEEP_GROUNDED',

  KO_AIRBORNE:      'KO_AIRBORNE',
  KO_IMPACT:        'KO_IMPACT',
  KO_BOUNCE:        'KO_BOUNCE',
  KO_GROUNDED:      'KO_GROUNDED',
  GETUP:            'GETUP',
  WINNER_POSE:      'WINNER_POSE',
  LOSER_POSE:       'LOSER_POSE',
  WINNER_POSE_2:    'WINNER_POSE_2',
  DRAW_POSE:        'DRAW_POSE',

  BLOCK_STAND_RELEASE:   'BLOCK_STAND_RELEASE',
  BLOCK_CROUCH_RELEASE:  'BLOCK_CROUCH_RELEASE',
  STUN:                  'STUN',
  ELECTROCUTED:          'ELECTROCUTED',
  BURNED:                'BURNED',
  BURNED_BLUE:           'BURNED_BLUE',
  THROWN:                'THROWN',
  THROWN_FALL:           'THROWN_FALL',

  KNOCKDOWN:        'KNOCKDOWN',
  KNOCKDOWN_1:      'KNOCKDOWN_1',
  KNOCKDOWN_2:      'KNOCKDOWN_2',
  KNOCKDOWN_3:      'KNOCKDOWN_3',
  KNOCKDOWN_4:      'KNOCKDOWN_4',

  CROUCH_STEP_END:     'CROUCH_STEP_END',
  STAND:               'STAND',
  CROUCH_STEP:         'CROUCH_STEP',
  JUMP_START_FORWARD:  'JUMP_START_FORWARD',
  JUMP_LAND_RECOVERY:  'JUMP_LAND_RECOVERY',
  TURN_END:            'TURN_END',
  JUMP_DESCENT:        'JUMP_DESCENT',
  WALL_JUMP:           'WALL_JUMP',
  STAND_UP:            'STAND_UP',
  KNOCKDOWN_AIR:       'KNOCKDOWN_AIR',

  KICK_GRAB:            'KICK_GRAB',
  HEAD_CRUSH:           'HEAD_CRUSH',
  CROUCH_HEAVY_THROW:   'CROUCH_HEAVY_THROW',
  SHOULDER_THROW:       'SHOULDER_THROW',
  ROLLING_THROW:        'ROLLING_THROW',
  THROW:                'THROW',
  GRAB:                 'GRAB',
  BITE:                 'BITE',
  BITE_END:             'BITE_END',
  SUPLEX:               'SUPLEX',
  AIR_THROW_PUNCH:      'AIR_THROW_PUNCH',
  AIR_THROW_KICK:       'AIR_THROW_KICK',
  AIR_THROW_LAND:       'AIR_THROW_LAND',
  ROLLING_THROW_LONG:   'ROLLING_THROW_LONG',
  AIR_THROW:            'AIR_THROW',
  PILEDRIVER:           'PILEDRIVER',
  CROUCH_THROW:         'CROUCH_THROW',
  POWER_SLAM:           'POWER_SLAM',
  BACK_BREAKER:         'BACK_BREAKER',
  SPINNING_PILEDRIVER:  'SPINNING_PILEDRIVER',
  CROUCH_GRAB:          'CROUCH_GRAB',

  HADOKEN_LIGHT:       'HADOKEN_LIGHT',
  HADOKEN_MEDIUM:      'HADOKEN_MEDIUM',
  HADOKEN_HEAVY:       'HADOKEN_HEAVY',
  SHORYUKEN_LIGHT:     'SHORYUKEN_LIGHT',
  SHORYUKEN_MEDIUM:    'SHORYUKEN_MEDIUM',
  SHORYUKEN_HEAVY:     'SHORYUKEN_HEAVY',
  TATSUMAKI_START:     'TATSUMAKI_START',
  TATSUMAKI_LIGHT:     'TATSUMAKI_LIGHT',
  TATSUMAKI_MEDIUM:    'TATSUMAKI_MEDIUM',
  TATSUMAKI_HEAVY:     'TATSUMAKI_HEAVY',
  TATSUMAKI_END:       'TATSUMAKI_END',
  HADOKEN_PROJECTILE:  'HADOKEN_PROJECTILE',

  KNEE_BASH:                 'KNEE_BASH',
  HUNDRED_HAND_SLAP_LIGHT:   'HUNDRED_HAND_SLAP_LIGHT',
  HUNDRED_HAND_SLAP_MEDIUM:  'HUNDRED_HAND_SLAP_MEDIUM',
  HUNDRED_HAND_SLAP_HEAVY:   'HUNDRED_HAND_SLAP_HEAVY',
  HUNDRED_HAND_SLAP_END:     'HUNDRED_HAND_SLAP_END',
  SUMO_HEADBUTT_LIGHT:       'SUMO_HEADBUTT_LIGHT',
  SUMO_HEADBUTT_MEDIUM:      'SUMO_HEADBUTT_MEDIUM',
  SUMO_HEADBUTT_HEAVY:       'SUMO_HEADBUTT_HEAVY',

  ROCK_CRUSH:               'ROCK_CRUSH',
  ELECTRIC_THUNDER_LIGHT:   'ELECTRIC_THUNDER_LIGHT',
  ELECTRIC_THUNDER_MEDIUM:  'ELECTRIC_THUNDER_MEDIUM',
  ELECTRIC_THUNDER_HEAVY:   'ELECTRIC_THUNDER_HEAVY',
  ROLLING_ATTACK_LIGHT:     'ROLLING_ATTACK_LIGHT',
  ROLLING_ATTACK_MEDIUM:    'ROLLING_ATTACK_MEDIUM',
  ROLLING_ATTACK_HEAVY:     'ROLLING_ATTACK_HEAVY',

  LIGHT_PUNCH_STEP:       'LIGHT_PUNCH_STEP',
  KNEE_BAZOOKA:           'KNEE_BAZOOKA',
  REVERSE_SPIN_KICK:      'REVERSE_SPIN_KICK',
  SONIC_BOOM_LIGHT:       'SONIC_BOOM_LIGHT',
  SONIC_BOOM_MEDIUM:      'SONIC_BOOM_MEDIUM',
  SONIC_BOOM_HEAVY:       'SONIC_BOOM_HEAVY',
  FLASH_KICK_LIGHT:       'FLASH_KICK_LIGHT',
  FLASH_KICK_MEDIUM:      'FLASH_KICK_MEDIUM',
  FLASH_KICK_HEAVY:       'FLASH_KICK_HEAVY',
  SONIC_BOOM_PROJECTILE:  'SONIC_BOOM_PROJECTILE',

  FORWARD_KICK:               'FORWARD_KICK',
  FLIP_KICK:                  'FLIP_KICK',
  HEAD_STOMP:                 'HEAD_STOMP',
  HEAD_STOMP_UP:              'HEAD_STOMP_UP',
  HEAD_STOMP_DIAGONAL:        'HEAD_STOMP_DIAGONAL',
  SPINNING_BIRD_KICK_START:   'SPINNING_BIRD_KICK_START',
  SPINNING_BIRD_KICK_LIGHT:   'SPINNING_BIRD_KICK_LIGHT',
  SPINNING_BIRD_KICK_MEDIUM:  'SPINNING_BIRD_KICK_MEDIUM',
  SPINNING_BIRD_KICK_HEAVY:   'SPINNING_BIRD_KICK_HEAVY',
  SPINNING_BIRD_KICK_END:     'SPINNING_BIRD_KICK_END',
  LIGHTNING_KICK_LIGHT:       'LIGHTNING_KICK_LIGHT',
  LIGHTNING_KICK_MEDIUM:      'LIGHTNING_KICK_MEDIUM',
  LIGHTNING_KICK_HEAVY:       'LIGHTNING_KICK_HEAVY',
  LIGHTNING_KICK_END:         'LIGHTNING_KICK_END',

  HEAD_BUTT:                     'HEAD_BUTT',
  FLYING_BODY_ATTACK:            'FLYING_BODY_ATTACK',
  DOUBLE_LARIAT:                 'DOUBLE_LARIAT',

  DRILL_HEAD_BUTT:               'DRILL_HEAD_BUTT',
  DRILL_KICK:                    'DRILL_KICK',
  YOGA_FIRE_LIGHT:               'YOGA_FIRE_LIGHT',
  YOGA_FIRE_MEDIUM:              'YOGA_FIRE_MEDIUM',
  YOGA_FIRE_HEAVY:               'YOGA_FIRE_HEAVY',
  YOGA_FLAME_LIGHT:              'YOGA_FLAME_LIGHT',
  YOGA_FLAME_MEDIUM:             'YOGA_FLAME_MEDIUM',
  YOGA_FLAME_HEAVY:              'YOGA_FLAME_HEAVY',
  YOGA_FIRE_PROJECTILE:          'YOGA_FIRE_PROJECTILE',
  YOGA_FLAME_PROJECTILE_LIGHT:   'YOGA_FLAME_PROJECTILE_LIGHT',
  YOGA_FLAME_PROJECTILE_MEDIUM:  'YOGA_FLAME_PROJECTILE_MEDIUM',
  YOGA_FLAME_PROJECTILE_HEAVY:   'YOGA_FLAME_PROJECTILE_HEAVY',
};

export const SpecialMoveMotion = {
  QUARTER_CIRCLE_FORWARD: [2, 3, 6],
  QUARTER_CIRCLE_BACK:    [2, 1, 4],
  HALF_CIRCLE_FORWARD:    [4, 1, 2, 3, 6],
  DRAGON_PUNCH:           [6, 2, 3],
  CHARGE_BACK:            [4, 6],
  CHARGE_DOWN:            [2, 8],
  ROTATION:      'ROTATION',
  RAPID:         'RAPID',
  THREE_PUNCHES: 'THREE_PUNCHES',
};

export const SpecialMove = {
  HADOKEN:             [FighterState.HADOKEN_LIGHT, FighterState.HADOKEN_MEDIUM, FighterState.HADOKEN_HEAVY],
  SHORYUKEN:           [FighterState.SHORYUKEN_LIGHT, FighterState.SHORYUKEN_MEDIUM, FighterState.SHORYUKEN_HEAVY],
  TATSUMAKI:           [FighterState.TATSUMAKI_LIGHT, FighterState.TATSUMAKI_MEDIUM, FighterState.TATSUMAKI_HEAVY],
  SUMO_HEADBUTT:       [FighterState.SUMO_HEADBUTT_LIGHT, FighterState.SUMO_HEADBUTT_MEDIUM, FighterState.SUMO_HEADBUTT_HEAVY],
  HUNDRED_HAND_SLAP:   [FighterState.HUNDRED_HAND_SLAP_LIGHT, FighterState.HUNDRED_HAND_SLAP_MEDIUM, FighterState.HUNDRED_HAND_SLAP_HEAVY],
  SPINNING_BIRD_KICK:  [FighterState.SPINNING_BIRD_KICK_LIGHT, FighterState.SPINNING_BIRD_KICK_MEDIUM, FighterState.SPINNING_BIRD_KICK_HEAVY],
  LIGHTNING_KICK:      [FighterState.LIGHTNING_KICK_LIGHT, FighterState.LIGHTNING_KICK_MEDIUM, FighterState.LIGHTNING_KICK_HEAVY],
  SONIC_BOOM:          [FighterState.SONIC_BOOM_LIGHT, FighterState.SONIC_BOOM_MEDIUM, FighterState.SONIC_BOOM_HEAVY],
  FLASH_KICK:          [FighterState.FLASH_KICK_LIGHT, FighterState.FLASH_KICK_MEDIUM, FighterState.FLASH_KICK_HEAVY],
  ELECTRIC_THUNDER:    [FighterState.ELECTRIC_THUNDER_LIGHT, FighterState.ELECTRIC_THUNDER_MEDIUM, FighterState.ELECTRIC_THUNDER_HEAVY],
  ROLLING_ATTACK:      [FighterState.ROLLING_ATTACK_LIGHT, FighterState.ROLLING_ATTACK_MEDIUM, FighterState.ROLLING_ATTACK_HEAVY],
  DOUBLE_LARIAT:       [FighterState.DOUBLE_LARIAT],
  YOGA_FIRE:           [FighterState.YOGA_FIRE_LIGHT, FighterState.YOGA_FIRE_MEDIUM, FighterState.YOGA_FIRE_HEAVY],
  YOGA_FLAME:          [FighterState.YOGA_FLAME_LIGHT, FighterState.YOGA_FLAME_MEDIUM, FighterState.YOGA_FLAME_HEAVY],
};

export const SpecialMoveStates = Object.values(SpecialMove).flat();

export const BurnAnimations = {
  [FighterState.BURNED]: [
    ["burned-1",  1], ["burned-shadow",  1], ["burned-1",  1], ["burned-shadow",  1],
    ["burned-2",  1], ["burned-shadow",  1], ["burned-2",  1], ["burned-shadow",  1],
    ["burned-3",  1], ["burned-shadow",  1], ["burned-3",  1], ["burned-shadow",  1],
  ],
  [FighterState.BURNED_BLUE]: [
    ["burned-blue-1",  1], ["burned-shadow",  1], ["burned-blue-1",  1], ["burned-shadow",  1],
    ["burned-blue-2",  1], ["burned-shadow",  1], ["burned-blue-2",  1], ["burned-shadow",  1],
    ["burned-blue-3",  1], ["burned-shadow",  1], ["burned-blue-3",  1], ["burned-shadow",  1],
  ],
};

export const FighterKnockoutWidth = {
  Blanka:  53,
  Chunli:  36,
  Dhalsim: 40,
  EHonda:  56,
  Guile:   40, 
  Ryu:     40,
  Ken:     40, 
  Zangief: 46, 
};

export const ThrowSplashOffsets = [
  [-2, -2], [-2, 0], [0, 0], [2, 2],
];

export const BloodSplashOffsets = [
  [-2, -2], [0, -2], [2, -2],
  [-2,  0], [0,  0], [2,  0],
  [-2,  2], [0,  2], [2,  2],
];

export const GrabHit = { damage: 4, score: 100, delay: 12 };

export const GrabDamage = {
   4: [ 1,  1,  1,  2,  3,  4],
  22: [ 2,  4,  6,  9, 13, 18],
  26: [ 2,  4,  7, 11, 15, 21],
  28: [ 2,  5,  7, 12, 16, 22],
  30: [ 2,  5,  8, 12, 18, 24],
  38: [10, 15, 19, 24, 29, 34],
  46: [12, 18, 23, 29, 35, 41],
  50: [13, 19, 25, 32, 38, 44],
};

export const ThrowBox = {
  GROUND:       [  0,  -69,  48, 32],
  GROUND_LONG:  [  0,  -69,  64, 32],
  ZANGIEF:      [  0,  -69,  74, 32],
  SPINNING:     [  0,  -69, 111, 32],
  AIR:          [ -7,  -92,  74, 72],
  AIR_LONG:     [-23, -102, 106, 92],
};

export const ThrowableBox = {
  Blanka:  [-41, -53, 82, 53],
  Chunli:  [-25, -53, 50, 53],
  Dhalsim: [-33, -53, 66, 53],
  EHonda:  [-46, -53, 92, 53],
  Guile:   [-34, -53, 68, 53],
  Ken:     [-29, -53, 58, 53],
  Ryu:     [-29, -53, 58, 53],
  Zangief: [-45, -53, 90, 53],
};

export const PushBox = {
  Blanka: {
    IDLE:   [-24,  -75, 48, 76],
    JUMP:   [-24,  -97, 48, 50],
    CROUCH: [-24,  -49, 48, 50],
  },
  Chunli: {
    IDLE:   [-18,  -69, 36, 70],
    JUMP:   [-18,  -89, 36, 38],
    CROUCH: [-18,  -49, 36, 50],
  },
  Dhalsim: {
    IDLE:   [-22,  -77, 44, 78],
    JUMP:   [-22, -105, 44, 44],
    BEND:   [-22,  -61, 44, 62],
    CROUCH: [-22,  -49, 44, 50],
  },
  EHonda: {
    IDLE:   [-30,  -69, 60, 70],
    JUMP:   [-31,  -96, 62, 60],
    CROUCH: [-30,  -51, 60, 52],
  },
  Guile: {
    IDLE:   [-18,  -77, 36, 78],
    JUMP:   [-18,  -88, 36, 50],
    CROUCH: [-18,  -49, 36, 50],
  },
  Ken: {
    IDLE:   [-16,  -79, 32, 78],
    JUMP:   [-16,  -90, 32, 66],
    BEND:   [-16,  -57, 32, 58],
    CROUCH: [-16,  -49, 32, 50],
  },
  Ryu: {
    IDLE:   [-16,  -79, 32, 78],
    JUMP:   [-16,  -90, 32, 66],
    BEND:   [-16,  -57, 32, 58],
    CROUCH: [-16,  -49, 32, 50],
  },
  Zangief: {
    IDLE:   [-26,  -81, 52, 82],
    JUMP:   [-22, -100, 44, 56],
    CROUCH: [-26,  -55, 52, 56],
  },
};

export const HurtBox = {
  Blanka: {
    IDLE:     [[   4,  -88,   30,   26], [ -24,  -72,   54,   40], [ -24,  -35,   54,   36]],
    BACKWARD: [[   2,  -81,   28,   24], [ -24,  -72,   54,   40], [ -24,  -35,   54,   36]],
    FORWARD:  [[  31,  -68,   28,   24], [ -24,  -72,   54,   40], [ -24,  -35,   54,   36]],
    JUMP:     [[   6, -110,   28,   24], [ -20, -102,   48,   36], [ -20,  -68,   48,   26]],
    BEND:     [[  17,  -52,   28,   24], [ -25,  -52,   54,   30], [ -25,  -25,   54,   26]],
  },
  Chunli: {
    IDLE:     [[ -20,  -87,   30,   20], [ -31,  -73,   34,   40], [ -33,  -31,   44,   32]],
    FORWARD:  [[   1,  -86,   30,   20], [ -31,  -73,   34,   40], [ -33,  -31,   44,   32]],
    JUMP:     [[  -7, -102,   30,   20], [ -19,  -90,   30,   26], [ -22,  -67,   36,   18]],
    BEND:     [[  -7,  -59,   30,   20], [ -17,  -51,   34,   24], [ -17,  -26,   42,   24]],
  },
  Dhalsim: {
    IDLE:     [[   0,  -89,   24,   20], [ -17,  -74,   46,   38], [ -17,  -36,   46,   38]],
    BACKWARD: [[  -6, -100,   24,   22], [ -17,  -74,   46,   38], [ -17,  -36,   46,   38]],
    JUMP:     [[  -1, -115,   24,   20], [ -17, -108,   46,   32], [ -17,  -78,   46,   20]],
    CROUCH:   [[   8,  -64,   24,   20], [ -17,  -49,   46,   26], [ -17,  -28,   46,   30]],
  },
  EHonda: {
    IDLE:     [[  -5,  -85,   30,   26], [ -32,  -68,   62,   40], [ -44,  -28,   76,   28]],
    JUMP:     [[  -9, -119,   30,   26], [ -40, -101,   58,   30], [ -44,  -74,   62,   22]],
    CROUCH:   [[   6,  -61,   30,   22], [ -30,  -54,   62,   30], [ -43,  -24,   80,   24]],
  },
  Guile: {
    IDLE:     [[   2,  -90,   26,   20], [ -14,  -74,   36,   34], [ -14,  -41,   36,   42]],
    BACKWARD: [[ -10,  -95,   22,   20], [ -14,  -74,   36,   34], [ -14,  -41,   36,   42]],
    JUMP:     [[   7,  -94,   26,   20], [  -9,  -78,   42,   24], [  -9,  -57,   42,   14]],
    CROUCH:   [[  -1,  -59,   26,   20], [ -15,  -45,   40,   22], [ -15,  -23,   40,   24]],
  },
  Ken: {
    IDLE:     [[  -8,  -87,   24,   16], [ -26,  -73,   40,   42], [ -26,  -30,   40,   32]],
    BACKWARD: [[ -19,  -87,   24,   16], [ -26,  -73,   40,   42], [ -26,  -30,   40,   32]],
    FORWARD:  [[  -3,  -87,   24,   16], [ -26,  -73,   40,   42], [ -26,  -30,   40,   32]],
    JUMP:     [[ -13, -105,   28,   18], [ -26,  -89,   40,   42], [ -22,  -65,   38,   18]],
    BEND:     [[  -2,  -67,   24,   18], [ -16,  -52,   44,   24], [ -16,  -23,   44,   24]],
    CROUCH:   [[   2,  -60,   24,   18], [ -16,  -45,   44,   24], [ -16,  -23,   44,   24]],
    PUNCH:    [[  10,  -93,   24,   18], [  -7,  -76,   40,   44], [  -7,  -33,   40,   34]],
  },
  Ryu: {
    IDLE:     [[  -8,  -87,   24,   16], [ -26,  -73,   40,   42], [ -26,  -30,   40,   32]],
    BACKWARD: [[ -19,  -87,   24,   16], [ -26,  -73,   40,   42], [ -26,  -30,   40,   32]],
    FORWARD:  [[  -3,  -87,   24,   16], [ -26,  -73,   40,   42], [ -26,  -30,   40,   32]],
    JUMP:     [[ -13, -105,   28,   18], [ -26,  -89,   40,   42], [ -22,  -65,   38,   18]],
    BEND:     [[  -2,  -67,   24,   18], [ -16,  -52,   44,   24], [ -16,  -23,   44,   24]],
    CROUCH:   [[   2,  -60,   24,   18], [ -16,  -45,   44,   24], [ -16,  -23,   44,   24]],
    PUNCH:    [[  10,  -93,   24,   18], [  -7,  -76,   40,   44], [  -7,  -33,   40,   34]],
  },
  Zangief: {
    IDLE:     [[  -1, -104,   32,   24], [ -25,  -92,   42,   50], [ -27,  -39,   50,   40]],
    BACKWARD: [[ -28, -109,   32,   24], [ -25,  -92,   42,   50], [ -27,  -39,   50,   40]],
    JUMP:     [[  15, -110,   32,   24], [   3, -102,   40,   32], [   3,  -72,   40,   16]],
    CROUCH:   [[   2,  -65,   32,   24], [ -14,  -60,   50,   32], [ -14,  -31,   50,   32]],
  },
};

export const GroundDustFrames = {
  NORMAL: [
    [[  9, 189, 22, 18], [11, 25]],
    [[ 40, 188, 24, 20], [12, 26]],
    [[ 75, 187, 26, 22], [13, 27]],
    [[112, 186, 28, 24], [14, 28]],
    [[151, 185, 31, 26], [15, 29]],
  ],
  [FighterState.BURNED]: [
    [[  9, 223, 22, 18], [11, 18]],
    [[ 40, 222, 24, 20], [12, 20]],
    [[ 75, 221, 26, 22], [13, 22]],
    [[112, 220, 28, 24], [14, 24]],
    [[151, 219, 31, 26], [16, 26]],
  ],
  [FighterState.BURNED_BLUE]: [
    [[  9, 257, 22, 18], [11, 18]],
    [[ 40, 256, 24, 20], [12, 20]],
    [[ 75, 255, 26, 22], [13, 22]],
    [[112, 254, 28, 24], [14, 24]],
    [[151, 253, 31, 26], [16, 26]],
  ],
};

export const StunStarFrames = {
  YELLOW: [
    [[200, 193, 13, 10], [ 6, 13]],
    [[237, 194, 11,  8], [ 5, 12]],
  ],
  GREEN: [
    [[200, 227, 13, 10], [ 6, 13]],
    [[237, 228, 11,  8], [ 5, 12]],
  ],
  WHITE: [
    [[200, 261, 13, 10], [ 6, 13]],
    [[237, 262, 11,  8], [ 5, 12]],
  ],
};

export const VomitFrames = {
  ORANGE: [
    [[ 14, 292, 13, 10], [ 6,  0]],
    [[ 36, 292, 13, 13], [ 6,  0]],
    [[ 58, 292, 13, 18], [ 6,  0]],
    [[ 80, 292, 13, 21], [ 6,  0]],
    [[102, 292, 13, 26], [ 6,  0]],
    [[124, 292, 13, 29], [ 6,  0]],
    [[148, 294,  8, 28], [ 3, -2]],
    [[171, 297,  7, 27], [ 3, -5]],
  ],
  BEIGE: [
    [[ 14, 332, 13, 10], [ 6,  0]],
    [[ 36, 332, 13, 13], [ 6,  0]],
    [[ 58, 332, 13, 18], [ 6,  0]],
    [[ 80, 332, 13, 21], [ 6,  0]],
    [[102, 332, 13, 26], [ 6,  0]],
    [[124, 332, 13, 29], [ 6,  0]],
    [[148, 334,  8, 28], [ 3, -2]],
    [[171, 337,  7, 27], [ 3, -5]],
  ],
};

export const ShadowFrames = [
  [ 2, [[259, 170,  84,  11], [42,  7]]],
  [13, [[261,  30,  80,  12], [40,  8]]],
  [14, [[259,  10,  84,  12], [42,  8]]],
  [15, [[ 17,  30,  88,  12], [44,  8]]],
  [17, [[ 11,  10, 100,  12], [50,  8]]],
  [25, [[273, 100,  56,  11], [28,  7]]],
  [26, [[ 31, 170,  60,  11], [30,  7]]],
  [27, [[ 27, 100,  68,  11], [34,  7]]],
  [29, [[ 23,  80,  76,  11], [38,  7]]],
  [36, [[137,  30,  88,  11], [42,  7]]],
  [38, [[134,  10,  94,  11], [42,  7]]],
  [42, [[  9, 218, 104,  11], [42,  7]]],
  [43, [[128, 218, 106,  11], [42,  7]]],
];

export const StageShadowColors = {
  BlankaStage:  '#605000',
  ChunliStage:  '#887000',
  DhalsimStage: '#006000',
  EHondaStage:  '#000070',
  GuileStage:   '#505050',
  KenStage:     '#700000',
  RyuStage:     '#700000',
  ZangiefStage: '#506060',
};

export const JumpStates = [
  FighterState.JUMP_DESCENT,
  FighterState.JUMP_UP,
  FighterState.JUMP_FORWARD,
  FighterState.JUMP_BACKWARD,
];

export const JumpAttackStates = [
  FighterState.JUMP_UP_LIGHT_PUNCH, FighterState.JUMP_UP_MEDIUM_PUNCH, FighterState.JUMP_UP_HEAVY_PUNCH,
  FighterState.JUMP_UP_LIGHT_KICK,  FighterState.JUMP_UP_MEDIUM_KICK,  FighterState.JUMP_UP_HEAVY_KICK,
  FighterState.JUMP_DIAGONAL_LIGHT_PUNCH, FighterState.JUMP_DIAGONAL_MEDIUM_PUNCH, FighterState.JUMP_DIAGONAL_HEAVY_PUNCH,
  FighterState.JUMP_DIAGONAL_LIGHT_KICK,  FighterState.JUMP_DIAGONAL_MEDIUM_KICK,  FighterState.JUMP_DIAGONAL_HEAVY_KICK,
];

export const CrouchAttackStates = [
  FighterState.CROUCH_LIGHT_PUNCH, FighterState.CROUCH_MEDIUM_PUNCH, FighterState.CROUCH_HEAVY_PUNCH,
  FighterState.CROUCH_LIGHT_KICK,  FighterState.CROUCH_MEDIUM_KICK,  FighterState.CROUCH_HEAVY_KICK,
];

export const CrouchHurtStates = [
  FighterState.HURT_CROUCH_LIGHT,
  FighterState.HURT_CROUCH_MEDIUM,
  FighterState.HURT_CROUCH_HEAVY,
];

export const BlockStates = [
  FighterState.BLOCK_STAND,
  FighterState.BLOCK_CROUCH,
  FighterState.BLOCK_STAND_LIGHT,  FighterState.BLOCK_STAND_MEDIUM,  FighterState.BLOCK_STAND_HEAVY,
  FighterState.BLOCK_CROUCH_LIGHT, FighterState.BLOCK_CROUCH_MEDIUM, FighterState.BLOCK_CROUCH_HEAVY,
];

export const CrouchingStates = [
  FighterState.CROUCH,
  FighterState.CROUCH_DOWN,
  FighterState.CROUCH_TURN,
  ...CrouchAttackStates,
  FighterState.BLOCK_CROUCH,
  FighterState.BLOCK_CROUCH_LIGHT,
  FighterState.BLOCK_CROUCH_MEDIUM,
  FighterState.BLOCK_CROUCH_HEAVY,
  ...CrouchHurtStates,
];

export const BlockStateValidFrom = [
  FighterState.IDLE,
  FighterState.IDLE_TURN,
  FighterState.WALK_FORWARD,
  FighterState.WALK_BACKWARD,
  FighterState.CROUCH,
  FighterState.CROUCH_DOWN,
  FighterState.CROUCH_UP,
  FighterState.CROUCH_TURN,
  FighterState.JUMP_LAND,
  ...BlockStates,
];

export const GroundAttackStateValidFrom = [
  FighterState.IDLE,
  FighterState.IDLE_TURN,
  FighterState.WALK_FORWARD,
  FighterState.WALK_BACKWARD,
  FighterState.JUMP_LAND,
  FighterState.CROUCH,
  FighterState.CROUCH_DOWN,
  FighterState.CROUCH_UP,
  FighterState.CROUCH_TURN,
  FighterState.BLOCK_STAND,
  FighterState.BLOCK_CROUCH,
];

export const SpecialMoveValidFrom = [
  ...GroundAttackStateValidFrom, ...CrouchAttackStates,
  FighterState.JUMP_START,
  FighterState.LIGHT_PUNCH, FighterState.MEDIUM_PUNCH, FighterState.HEAVY_PUNCH,
  FighterState.LIGHT_KICK,  FighterState.MEDIUM_KICK,  FighterState.HEAVY_KICK,
];

export const AirborneStates = [
  FighterState.WALL_JUMP,
  ...JumpStates,
  ...JumpAttackStates,
  FighterState.HURT_AIR,
  FighterState.KO_AIRBORNE,
  FighterState.KO_BOUNCE,
  FighterState.SWEEP_FALL,
];

export const HurtStateValidFrom = [
  ...SpecialMoveStates,
  FighterState.IDLE,
  FighterState.WALK_BACKWARD,
  FighterState.WALK_FORWARD,
  FighterState.JUMP_LAND,
  FighterState.JUMP_START,
  FighterState.WALL_JUMP,
  ...JumpStates,
  ...JumpAttackStates,
  ...CrouchingStates,
  ...BlockStates,
  FighterState.CROUCH_UP,
  FighterState.IDLE_TURN,
  FighterState.LIGHT_PUNCH, FighterState.MEDIUM_PUNCH, FighterState.HEAVY_PUNCH,
  FighterState.LIGHT_KICK,  FighterState.MEDIUM_KICK,  FighterState.HEAVY_KICK,
  FighterState.HURT_HEAD_LIGHT, FighterState.HURT_HEAD_MEDIUM, FighterState.HURT_HEAD_HEAVY,
  FighterState.HURT_BODY_LIGHT, FighterState.HURT_BODY_MEDIUM, FighterState.HURT_BODY_HEAVY,
];

export const IdleStateValidFrom = [
  ...SpecialMoveStates,
  FighterState.THROW, FighterState.THROWN,
  FighterState.IDLE,
  FighterState.WALK_FORWARD, FighterState.WALK_BACKWARD,
  FighterState.JUMP_UP, FighterState.JUMP_FORWARD, FighterState.JUMP_BACKWARD,
  FighterState.JUMP_LAND, FighterState.CROUCH_UP, FighterState.IDLE_TURN,
  FighterState.LIGHT_PUNCH, FighterState.MEDIUM_PUNCH, FighterState.HEAVY_PUNCH,
  FighterState.LIGHT_KICK,  FighterState.MEDIUM_KICK,  FighterState.HEAVY_KICK,
  FighterState.HURT_HEAD_LIGHT, FighterState.HURT_HEAD_MEDIUM, FighterState.HURT_HEAD_HEAVY,
  FighterState.HURT_BODY_LIGHT, FighterState.HURT_BODY_MEDIUM, FighterState.HURT_BODY_HEAVY,
  ...CrouchAttackStates, ...BlockStates,
  ...CrouchHurtStates,
  FighterState.GETUP,
];
