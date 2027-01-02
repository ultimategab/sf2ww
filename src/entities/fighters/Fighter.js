import {
  FIGHTER_START_DISTANCE,
  FIGHTER_PUSH_FRICTION,
  FIGHTER_HURT_DELAY,
  FighterDirection,
  FighterAttackType,
  FighterAttackReaction,
  FighterAttackStrength,
  FighterState,
  FrameDelay,
  FighterHurtBox,
  FighterHurtBy,
  HurtStateValidFrom,
  FighterAttackBaseData,
  FighterKnockoutWidth,
  ThrowableBox,
  GrabHit,
  ThrowSplashOffsets,
  BloodSplashOffsets,
  JumpStates,
  JumpAttackStates,
  CrouchAttackStates,
  CrouchHurtStates,
  GroundAttackStateValidFrom,
  CrouchingStates,
  BlockStates,
  BlockStateValidFrom,
  IdleStateValidFrom,
  SpecialMoveStates,
  SpecialMoveValidFrom,
} from '../../constants/fighter.js';
import { ENABLE_DEBUG, FPS, FRAME_TIME } from '../../constants/game.js';
import { STAGE_FLOOR, STAGE_MID_POINT, STAGE_PADDING } from '../../constants/stage.js';
import * as control from '../../engine/InputHandler.js';
import { ControlHistory } from '../../engine/controlHistory.js';
import { Projectile } from './special/Projectile.js';
import { playSound, stopSound } from '../../engine/soundHandler.js';
import { boxOverlap, getActualBoxDimensions, rectsOverlap } from '../../utils/collisions.js';
import * as DEBUG from '../../utils/fighterDebug.js';

export class Fighter {
  frames = new Map();
  image = new Image();

  animations = {};
  currentAnimation = FighterState.IDLE;
  heldFrame = undefined;
  animationFrame = 0;
  animationTimer = 0;

  animationSound = undefined;

  currentState = FighterState.IDLE;
  opponent = undefined;

  onGroundImpact = undefined;

  hurtBy = undefined;
  hurtShake = 0;
  hurtShakeTimer = 0;
  hurtAirStarted = false;
  hurtAirWallTimer = 0;
  slideVelocity = 0;
  slideTimer = 0;
  slideFrame = 0;
  slideDelay = 1;

  gravity = 0;
  velocity = { x: 0, y: 0 };
  initialVelocity = {};
  jumpAcceleration = 0;
  jumpState = FighterState.JUMP_UP;
  jumpAttackLoopFrames = {};
  secondHitFrames = {};
  lightAttackRepeatFrames = {};
  holdAttackFrame = false;
  attackStruck = false;

  specialMoves = [];
  controlHistory = new ControlHistory(this.specialMoves);
  pendingSpecial = undefined;
  attackStart = 0;
  specialFrame = 0;
  specialHitTimer = 0;
  recoveryFrame = 0;
  projectile = undefined;
  addEntity = undefined;

  throwMoves = {};
  throwAnimation = undefined;
  throwDirection = FighterDirection.RIGHT;
  throwStart = 0;
  throwOrigin = { x: 0, y: 0 };
  throwRelease = 0;
  grabHitFrame = 0;
  grabPause = 0;
  grabCounter = 0;
  throwImpact = undefined;
  throwFrame = 0;
  brokeDecoration = false;
  throwButtonDown = false;

  sweepTimer = 0;

  knockoutWallTimer = 0;
  knockbackAtEdge = false;
  projectileFrame = 0;
  knockdown = false;
  winnerLoopFrames = [0, 0];
  winnerPose = 0;

  boxes = {
    push: { x: 0, y: 0, width: 0, height: 0 },
    hit:  { x: 0, y: 0, width: 0, height: 0 },
    hurt: {
      [FighterHurtBox.HEAD]: [0, 0, 0, 0], 
      [FighterHurtBox.BODY]: [0, 0, 0, 0], 
      [FighterHurtBox.FEET]: [0, 0, 0, 0], 
    },
  };

  states = {
    [FighterState.IDLE]: {
      init:   this.handleIdleInit.bind(this),
      update: this.handleIdleState.bind(this),
      validFrom: IdleStateValidFrom,
    },
    [FighterState.WALK_FORWARD]: {
      init:   this.handleMoveInit.bind(this),
      update: this.handleWalkForwardsState.bind(this),
      validFrom: [FighterState.IDLE, FighterState.WALK_BACKWARD],
    },
    [FighterState.WALK_BACKWARD]: {
      init:   this.handleMoveInit.bind(this),
      update: this.handleWalkBackwardsState.bind(this),
      validFrom: [FighterState.IDLE, FighterState.WALK_FORWARD],
    },
    [FighterState.JUMP_START]: {
      init:   this.handleJumpStartInit.bind(this),
      update: this.handleJumpStartState.bind(this),
      validFrom: [
        FighterState.IDLE, FighterState.JUMP_LAND, FighterState.WALK_FORWARD, FighterState.WALK_BACKWARD,
        FighterState.CROUCH, FighterState.CROUCH_DOWN, FighterState.CROUCH_UP,
      ],
    },
    [FighterState.JUMP_UP]: {
      init:   this.handleJumpInit.bind(this),
      update: this.handleJumpState.bind(this),
      validFrom: [FighterState.JUMP_START],
    },
    [FighterState.JUMP_FORWARD]: {
      init:   this.handleJumpInit.bind(this),
      update: this.handleJumpState.bind(this),
      validFrom: [FighterState.JUMP_START],
    },
    [FighterState.JUMP_BACKWARD]: {
      init:   this.handleJumpInit.bind(this),
      update: this.handleJumpState.bind(this),
      validFrom: [FighterState.JUMP_START],
    },
    [FighterState.JUMP_LAND]: {
      init:   this.handleJumpLandInit.bind(this),
      update: this.handleJumpLandState.bind(this),
      validFrom: [...JumpStates, ...JumpAttackStates, ...SpecialMoveStates, FighterState.HURT_AIR, FighterState.THROW],
    },
    [FighterState.CROUCH]: {
      init:   () => {},
      update: this.handleCrouchState.bind(this),
      validFrom: [
        FighterState.CROUCH_DOWN, FighterState.CROUCH_TURN,
        ...CrouchAttackStates, ...BlockStates,
        ...CrouchHurtStates,
      ],
    },
    [FighterState.CROUCH_DOWN]: {
      init:   this.handleCrouchDownInit.bind(this),
      update: this.handleCrouchDownState.bind(this),
      validFrom: [FighterState.IDLE, FighterState.WALK_FORWARD, FighterState.WALK_BACKWARD],
    },
    [FighterState.CROUCH_UP]: {
      init:   () => {},
      update: this.handleCrouchUpState.bind(this),
      validFrom: [FighterState.CROUCH, FighterState.CROUCH_TURN, FighterState.CROUCH_LIGHT_PUNCH, FighterState.CROUCH_LIGHT_KICK],
    },
    [FighterState.IDLE_TURN]: {
      init:   () => {},
      update: this.handleIdleTurnState.bind(this),
      validFrom: [FighterState.IDLE, FighterState.JUMP_LAND, FighterState.WALK_FORWARD, FighterState.WALK_BACKWARD],
    },
    [FighterState.CROUCH_TURN]: {
      init:   () => {},
      update: this.handleCrouchTurnState.bind(this),
      validFrom: [FighterState.CROUCH],
    },
    [FighterState.THROW]: {
      init:   this.handleThrowInit.bind(this),
      update: this.handleThrowState.bind(this),
      validFrom: [...SpecialMoveValidFrom, ...JumpStates],
    },
    [FighterState.THROWN]: {
      init:   this.handleThrownInit.bind(this),
      update: () => {},
      validFrom: HurtStateValidFrom,
    },
    [FighterState.LIGHT_PUNCH]: {
      attackType: FighterAttackType.PUNCH,
      attackStrength: FighterAttackStrength.LIGHT,
      init:   this.handleStandardAttackInit.bind(this),
      update: this.handleStandingAttackState.bind(this),
      validFrom: GroundAttackStateValidFrom,
    },
    [FighterState.MEDIUM_PUNCH]: {
      attackType: FighterAttackType.PUNCH,
      attackStrength: FighterAttackStrength.MEDIUM,
      init:   this.handleStandardAttackInit.bind(this),
      update: this.handleStandingAttackState.bind(this),
      validFrom: GroundAttackStateValidFrom,
    },
    [FighterState.HEAVY_PUNCH]: {
      attackType: FighterAttackType.PUNCH,
      attackStrength: FighterAttackStrength.HEAVY,
      init:   this.handleStandardAttackInit.bind(this),
      update: this.handleStandingAttackState.bind(this),
      validFrom: GroundAttackStateValidFrom,
    },
    [FighterState.LIGHT_KICK]: {
      attackType: FighterAttackType.KICK,
      attackStrength: FighterAttackStrength.LIGHT,
      init:   this.handleStandardAttackInit.bind(this),
      update: this.handleStandingAttackState.bind(this),
      validFrom: GroundAttackStateValidFrom,
    },
    [FighterState.MEDIUM_KICK]: {
      attackType: FighterAttackType.KICK,
      attackStrength: FighterAttackStrength.MEDIUM,
      init:   this.handleStandardAttackInit.bind(this),
      update: this.handleStandingAttackState.bind(this),
      validFrom: GroundAttackStateValidFrom,
    },
    [FighterState.HEAVY_KICK]: {
      attackType: FighterAttackType.KICK,
      attackStrength: FighterAttackStrength.HEAVY,
      init:   this.handleStandardAttackInit.bind(this),
      update: this.handleStandingAttackState.bind(this),
      validFrom: GroundAttackStateValidFrom,
    },
    [FighterState.CROUCH_LIGHT_PUNCH]: {
      attackType: FighterAttackType.PUNCH,
      attackStrength: FighterAttackStrength.LIGHT,
      init:   this.handleCrouchAttackInit.bind(this),
      update: this.handleCrouchAttackState.bind(this),
      validFrom: [...GroundAttackStateValidFrom, FighterState.LIGHT_PUNCH],
    },
    [FighterState.CROUCH_MEDIUM_PUNCH]: {
      attackType: FighterAttackType.PUNCH,
      attackStrength: FighterAttackStrength.MEDIUM,
      init:   this.handleCrouchAttackInit.bind(this),
      update: this.handleCrouchAttackState.bind(this),
      validFrom: GroundAttackStateValidFrom,
    },
    [FighterState.CROUCH_HEAVY_PUNCH]: {
      attackType: FighterAttackType.PUNCH,
      attackStrength: FighterAttackStrength.HEAVY,
      init:   this.handleCrouchAttackInit.bind(this),
      update: this.handleCrouchAttackState.bind(this),
      validFrom: GroundAttackStateValidFrom,
    },
    [FighterState.CROUCH_LIGHT_KICK]: {
      attackType: FighterAttackType.KICK,
      attackStrength: FighterAttackStrength.LIGHT,
      init:   this.handleCrouchAttackInit.bind(this),
      update: this.handleCrouchAttackState.bind(this),
      validFrom: [...GroundAttackStateValidFrom, FighterState.LIGHT_KICK],
    },
    [FighterState.CROUCH_MEDIUM_KICK]: {
      attackType: FighterAttackType.KICK,
      attackStrength: FighterAttackStrength.MEDIUM,
      init:   this.handleCrouchAttackInit.bind(this),
      update: this.handleCrouchAttackState.bind(this),
      validFrom: GroundAttackStateValidFrom,
    },
    [FighterState.CROUCH_HEAVY_KICK]: {
      attackType: FighterAttackType.KICK,
      attackStrength: FighterAttackStrength.HEAVY,
      init:   this.handleCrouchAttackInit.bind(this),
      update: this.handleCrouchAttackState.bind(this),
      validFrom: GroundAttackStateValidFrom,
    },
    [FighterState.JUMP_UP_LIGHT_PUNCH]: {
      attackType: FighterAttackType.PUNCH,
      attackStrength: FighterAttackStrength.LIGHT,
      init:   this.handleJumpAttackInit.bind(this),
      update: this.handleJumpAttackState.bind(this),
      validFrom: JumpStates,
    },
    [FighterState.JUMP_UP_MEDIUM_PUNCH]: {
      attackType: FighterAttackType.PUNCH,
      attackStrength: FighterAttackStrength.MEDIUM,
      init:   this.handleJumpAttackInit.bind(this),
      update: this.handleJumpAttackState.bind(this),
      validFrom: JumpStates,
    },
    [FighterState.JUMP_UP_HEAVY_PUNCH]: {
      attackType: FighterAttackType.PUNCH,
      attackStrength: FighterAttackStrength.HEAVY,
      init:   this.handleJumpAttackInit.bind(this),
      update: this.handleJumpAttackState.bind(this),
      validFrom: JumpStates,
    },
    [FighterState.JUMP_UP_LIGHT_KICK]: {
      attackType: FighterAttackType.KICK,
      attackStrength: FighterAttackStrength.LIGHT,
      init:   this.handleJumpAttackInit.bind(this),
      update: this.handleJumpAttackState.bind(this),
      validFrom: JumpStates,
    },
    [FighterState.JUMP_UP_MEDIUM_KICK]: {
      attackType: FighterAttackType.KICK,
      attackStrength: FighterAttackStrength.MEDIUM,
      init:   this.handleJumpAttackInit.bind(this),
      update: this.handleJumpAttackState.bind(this),
      validFrom: JumpStates,
    },
    [FighterState.JUMP_UP_HEAVY_KICK]: {
      attackType: FighterAttackType.KICK,
      attackStrength: FighterAttackStrength.HEAVY,
      init:   this.handleJumpAttackInit.bind(this),
      update: this.handleJumpAttackState.bind(this),
      validFrom: JumpStates,
    },
    [FighterState.JUMP_DIAGONAL_LIGHT_PUNCH]: {
      attackType: FighterAttackType.PUNCH,
      attackStrength: FighterAttackStrength.LIGHT,
      init:   this.handleJumpAttackInit.bind(this),
      update: this.handleJumpAttackState.bind(this),
      validFrom: JumpStates,
    },
    [FighterState.JUMP_DIAGONAL_MEDIUM_PUNCH]: {
      attackType: FighterAttackType.PUNCH,
      attackStrength: FighterAttackStrength.MEDIUM,
      init:   this.handleJumpAttackInit.bind(this),
      update: this.handleJumpAttackState.bind(this),
      validFrom: JumpStates,
    },
    [FighterState.JUMP_DIAGONAL_HEAVY_PUNCH]: {
      attackType: FighterAttackType.PUNCH,
      attackStrength: FighterAttackStrength.HEAVY,
      init:   this.handleJumpAttackInit.bind(this),
      update: this.handleJumpAttackState.bind(this),
      validFrom: JumpStates,
    },
    [FighterState.JUMP_DIAGONAL_LIGHT_KICK]: {
      attackType: FighterAttackType.KICK,
      attackStrength: FighterAttackStrength.LIGHT,
      init:   this.handleJumpAttackInit.bind(this),
      update: this.handleJumpAttackState.bind(this),
      validFrom: JumpStates,
    },
    [FighterState.JUMP_DIAGONAL_MEDIUM_KICK]: {
      attackType: FighterAttackType.KICK,
      attackStrength: FighterAttackStrength.MEDIUM,
      init:   this.handleJumpAttackInit.bind(this),
      update: this.handleJumpAttackState.bind(this),
      validFrom: JumpStates,
    },
    [FighterState.JUMP_DIAGONAL_HEAVY_KICK]: {
      attackType: FighterAttackType.KICK,
      attackStrength: FighterAttackStrength.HEAVY,
      init:   this.handleJumpAttackInit.bind(this),
      update: this.handleJumpAttackState.bind(this),
      validFrom: JumpStates,
    },
    [FighterState.BLOCK_STAND]: {
      init:   this.handleIdleInit.bind(this),
      update: this.handleBlockState.bind(this),
      validFrom: BlockStateValidFrom,
    },
    [FighterState.BLOCK_STAND_LIGHT]: {
      attackStrength: FighterAttackStrength.LIGHT,
      init:   this.handleBlockHitInit.bind(this),
      update: this.handleBlockHitState.bind(this),
      validFrom: BlockStateValidFrom,
    },
    [FighterState.BLOCK_STAND_MEDIUM]: {
      attackStrength: FighterAttackStrength.MEDIUM,
      init:   this.handleBlockHitInit.bind(this),
      update: this.handleBlockHitState.bind(this),
      validFrom: BlockStateValidFrom,
    },
    [FighterState.BLOCK_STAND_HEAVY]: {
      attackStrength: FighterAttackStrength.HEAVY,
      init:   this.handleBlockHitInit.bind(this),
      update: this.handleBlockHitState.bind(this),
      validFrom: BlockStateValidFrom,
    },
    [FighterState.BLOCK_CROUCH]: {
      init:   this.handleIdleInit.bind(this),
      update: this.handleBlockState.bind(this),
      validFrom: BlockStateValidFrom,
    },
    [FighterState.BLOCK_CROUCH_LIGHT]: {
      attackStrength: FighterAttackStrength.LIGHT,
      init:   this.handleBlockHitInit.bind(this),
      update: this.handleBlockHitState.bind(this),
      validFrom: BlockStateValidFrom,
    },
    [FighterState.BLOCK_CROUCH_MEDIUM]: {
      attackStrength: FighterAttackStrength.MEDIUM,
      init:   this.handleBlockHitInit.bind(this),
      update: this.handleBlockHitState.bind(this),
      validFrom: BlockStateValidFrom,
    },
    [FighterState.BLOCK_CROUCH_HEAVY]: {
      attackStrength: FighterAttackStrength.HEAVY,
      init:   this.handleBlockHitInit.bind(this),
      update: this.handleBlockHitState.bind(this),
      validFrom: BlockStateValidFrom,
    },
    [FighterState.HURT_CROUCH_LIGHT]: {
      attackStrength: FighterAttackStrength.LIGHT,
      init:   this.handleHurtInit.bind(this),
      update: this.handleHurtState.bind(this),
      validFrom: HurtStateValidFrom,
    },
    [FighterState.HURT_CROUCH_MEDIUM]: {
      attackStrength: FighterAttackStrength.MEDIUM,
      init:   this.handleHurtInit.bind(this),
      update: this.handleHurtState.bind(this),
      validFrom: HurtStateValidFrom,
    },
    [FighterState.HURT_CROUCH_HEAVY]: {
      attackStrength: FighterAttackStrength.HEAVY,
      init:   this.handleHurtInit.bind(this),
      update: this.handleHurtState.bind(this),
      validFrom: HurtStateValidFrom,
    },
    [FighterState.HURT_HEAD_LIGHT]: {
      attackStrength: FighterAttackStrength.LIGHT,
      init:   this.handleHurtInit.bind(this),
      update: this.handleHurtState.bind(this),
      validFrom: HurtStateValidFrom,
    },
    [FighterState.HURT_HEAD_MEDIUM]: {
      attackStrength: FighterAttackStrength.MEDIUM,
      init:   this.handleHurtInit.bind(this),
      update: this.handleHurtState.bind(this),
      validFrom: HurtStateValidFrom,
    },
    [FighterState.HURT_HEAD_HEAVY]: {
      attackStrength: FighterAttackStrength.HEAVY,
      init:   this.handleHurtInit.bind(this),
      update: this.handleHurtState.bind(this),
      validFrom: HurtStateValidFrom,
    },
    [FighterState.HURT_BODY_LIGHT]: {
      attackStrength: FighterAttackStrength.LIGHT,
      init:   this.handleHurtInit.bind(this),
      update: this.handleHurtState.bind(this),
      validFrom: HurtStateValidFrom,
    },
    [FighterState.HURT_BODY_MEDIUM]: {
      attackStrength: FighterAttackStrength.MEDIUM,
      init:   this.handleHurtInit.bind(this),
      update: this.handleHurtState.bind(this),
      validFrom: HurtStateValidFrom,
    },
    [FighterState.HURT_BODY_HEAVY]: {
      attackStrength: FighterAttackStrength.HEAVY,
      init:   this.handleHurtInit.bind(this),
      update: this.handleHurtState.bind(this),
      validFrom: HurtStateValidFrom,
    },
    [FighterState.HURT_AIR]: {
      init:   this.handleHurtAirInit.bind(this),
      update: this.handleHurtAirState.bind(this),
      validFrom: [...JumpStates, ...JumpAttackStates, ...SpecialMoveStates, FighterState.WALL_JUMP, FighterState.THROWN],
    },
    [FighterState.SWEEP_FALL]: {
      init:   this.handleSweepInit.bind(this),
      update: this.handleSweepState.bind(this),
      validFrom: HurtStateValidFrom,
    },
    [FighterState.SWEEP_GROUNDED]: {
      init:   this.handleSweepGroundInit.bind(this),
      update: this.handleSweepGroundState.bind(this),
      validFrom: [FighterState.SWEEP_FALL],
    },
    [FighterState.GETUP]: {
      init:   this.handleIdleInit.bind(this),
      update: this.handleGetupState.bind(this),
      validFrom: [FighterState.SWEEP_GROUNDED, FighterState.KO_GROUNDED],
    },
    [FighterState.KO_AIRBORNE]: {
      init:   this.handleKnockoutInit.bind(this),
      update: this.handleKnockoutState.bind(this),
      validFrom: Object.values(FighterState),
    },
    [FighterState.KO_IMPACT]: {
      throwFrame: 2,
      init:   this.resetVelocities.bind(this),
      update: this.handleKnockoutState.bind(this),
      validFrom: [FighterState.KO_AIRBORNE],
    },
    [FighterState.KO_BOUNCE]: {
      throwFrame: 4,
      init:   this.handleKnockoutBounceInit.bind(this),
      update: this.handleKnockoutState.bind(this),
      validFrom: [FighterState.KO_IMPACT],
    },
    [FighterState.KO_GROUNDED]: {
      throwFrame: 5,
      init:   this.handleKnockoutGroundInit.bind(this),
      update: this.handleKnockoutState.bind(this),
      validFrom: [FighterState.KO_BOUNCE],
    },
    [FighterState.WINNER_POSE]: {
      init:   this.handleWinnerPoseInit.bind(this),
      update: this.handleWinnerPoseState.bind(this),
      validFrom: Object.values(FighterState),
    },
    [FighterState.LOSER_POSE]: {
      init:   this.handleIdleInit.bind(this),
      update: () => {},
      validFrom: Object.values(FighterState),
    },
  };

  attackStrengthSounds = {
    [FighterAttackStrength.LIGHT]:  document.querySelector('audio#light-attack'),
    [FighterAttackStrength.MEDIUM]: document.querySelector('audio#medium-attack'),
    [FighterAttackStrength.HEAVY]:  document.querySelector('audio#heavy-attack'),
  };

  animationHitSounds = {};
  hitStrengthSounds = {
    [FighterAttackStrength.LIGHT]: {
      [FighterAttackType.PUNCH]: document.querySelector('audio#light-punch-hit'),
      [FighterAttackType.KICK]:  document.querySelector('audio#light-kick-hit'),
    },
    [FighterAttackStrength.MEDIUM]: {
      [FighterAttackType.PUNCH]: document.querySelector('audio#medium-punch-hit'),
      [FighterAttackType.KICK]:  document.querySelector('audio#medium-kick-hit'),
    },
    [FighterAttackStrength.HEAVY]: {
      [FighterAttackType.PUNCH]: document.querySelector('audio#heavy-punch-hit'),
      [FighterAttackType.KICK]:  document.querySelector('audio#heavy-kick-hit'),
    },
  };

  landSound =     document.querySelector('audio#land');
  thudSound =     document.querySelector('audio#thud');
  knockoutSound = document.querySelector('audio#male-ko');
  blockSound =    document.querySelector('audio#block');

  constructor(playerId, onAttackHit) {
    this.playerId = playerId;
    this.onAttackHit = onAttackHit;
    this.position = { x: STAGE_MID_POINT + STAGE_PADDING + (playerId === 0 ? -FIGHTER_START_DISTANCE : FIGHTER_START_DISTANCE), y: STAGE_FLOOR };
    this.direction = playerId === 0 ? FighterDirection.RIGHT : FighterDirection.LEFT;
  }

  hasCollidedWithOpponent = () =>
    rectsOverlap(
      this.position.x + this.boxes.push.x,
      this.position.y + this.boxes.push.y,
      this.boxes.push.width,
      this.boxes.push.height,
      this.opponent.position.x + this.opponent.boxes.push.x,
      this.opponent.position.y + this.opponent.boxes.push.y,
      this.opponent.boxes.push.width,
      this.opponent.boxes.push.height,
    );

  resetVelocities() {
    this.velocity = { x: 0, y: 0 };
  }

  resetSlide() {
    this.slideTimer = 0;
    this.slideFrame = 0;
    this.slideVelocity = 0;
  }

  startSlide(time) {
    const delay = this.slideTimer ? FIGHTER_HURT_DELAY : FIGHTER_HURT_DELAY + 1;
    this.resetSlide();
    this.slideDelay = this.hurtBy === FighterHurtBy.PROJECTILE && !BlockStates.includes(this.currentState) ? 2 : 1;
    this.slideTimer = time.previous + (delay + this.slideDelay) * FRAME_TIME;
  }

  isSlideCompleted(time) {
    if (!this.slideTimer) return true;

    const { attackStrength } = this.states[this.currentState];
    return this.slideFrame === FighterAttackBaseData[attackStrength].pushback.length
      && Math.round(time.previous) >= Math.round(this.slideTimer);
  }

  getDirection() {
    if (this.position.x + this.boxes.push.x + this.boxes.push.width <= this.opponent.position.x + this.opponent.boxes.push.x) {
      return FighterDirection.RIGHT;
    } else if (this.position.x + this.boxes.push.x >= this.opponent.position.x + this.opponent.boxes.push.x + this.opponent.boxes.push.width) {
      return FighterDirection.LEFT;
    }

    return this.direction;
  }

  getBoxes(frameKey) {
    const [
      ,
      [pushX = 0, pushY = 0, pushWidth = 0, pushHeight = 0] = [],
      [head = [0, 0, 0, 0], body = [0, 0, 0, 0], feet = [0, 0, 0, 0]] = [],
      [hitX = 0, hitY = 0, hitWidth = 0, hitHeight = 0] = [],
      attack = FighterAttackReaction.NORMAL,
    ] = this.frames.get(frameKey) ?? [];

    return {
      push: { x: pushX, y: pushY, width: pushWidth, height: pushHeight },
      hit:  { x: hitX,  y: hitY,  width: hitWidth,  height: hitHeight  },
      attack,
      hurt: {
        [FighterHurtBox.HEAD]: head, 
        [FighterHurtBox.BODY]: body, 
        [FighterHurtBox.FEET]: feet, 
      },
    };
  }

  getHurtState(attackStrength, hitLocation) {
    if (CrouchingStates.includes(this.currentState)) {
      switch (attackStrength) {
        case FighterAttackStrength.LIGHT:  return FighterState.HURT_CROUCH_LIGHT;
        case FighterAttackStrength.MEDIUM: return FighterState.HURT_CROUCH_MEDIUM;
        case FighterAttackStrength.HEAVY:  return FighterState.HURT_CROUCH_HEAVY;
      }
    }

    switch (attackStrength) {
      case FighterAttackStrength.LIGHT:
        if (hitLocation === FighterHurtBox.HEAD) return FighterState.HURT_HEAD_LIGHT;
        return FighterState.HURT_BODY_LIGHT;
      case FighterAttackStrength.MEDIUM:
        if (hitLocation === FighterHurtBox.HEAD) return FighterState.HURT_HEAD_MEDIUM;
        return FighterState.HURT_BODY_MEDIUM;
      case FighterAttackStrength.HEAVY:
        if (hitLocation === FighterHurtBox.HEAD) return FighterState.HURT_HEAD_HEAVY;
        return FighterState.HURT_BODY_HEAVY;
    }
  }

  isBlockThreat() {
    if (this.opponent.projectile && Math.abs(this.position.x - this.opponent.projectile.position.x) <= 112) return true;
    return Boolean(this.opponent.states[this.opponent.currentState].attackType)
      && Math.abs(this.position.x - this.opponent.position.x) <= 224;
  }

  canBlock(attack, hitLocation) {
    if (!BlockStateValidFrom.includes(this.currentState) || this.position.y < STAGE_FLOOR) return false;
    const blockStun = BlockStates.includes(this.currentState) && this.states[this.currentState].attackStrength;
    if (!blockStun && (!control.isBackward(this.playerId, this.direction) || this.getDirection() !== this.direction)) return false;

    if (control.isDown(this.playerId)) {
      return attack !== FighterAttackReaction.JUMP && attack !== FighterAttackReaction.KNOCKDOWN;
    }
    return attack !== FighterAttackReaction.SWEEP
      && (attack === FighterAttackReaction.JUMP || attack === FighterAttackReaction.KNOCKDOWN || hitLocation !== FighterHurtBox.FEET);
  }

  getBlockState(attackStrength) {
    if (control.isDown(this.playerId)) {
      switch (attackStrength) {
        case FighterAttackStrength.LIGHT:  return FighterState.BLOCK_CROUCH_LIGHT;
        case FighterAttackStrength.MEDIUM: return FighterState.BLOCK_CROUCH_MEDIUM;
        case FighterAttackStrength.HEAVY:  return FighterState.BLOCK_CROUCH_HEAVY;
      }
    }

    switch (attackStrength) {
      case FighterAttackStrength.LIGHT:  return FighterState.BLOCK_STAND_LIGHT;
      case FighterAttackStrength.MEDIUM: return FighterState.BLOCK_STAND_MEDIUM;
      case FighterAttackStrength.HEAVY:  return FighterState.BLOCK_STAND_HEAVY;
    }
  }

  isAnimationCompleted = () => this.animations[this.currentAnimation][this.animationFrame][1] === FrameDelay.TRANSITION;

  getFrameKey = () => this.heldFrame ?? this.animations[this.currentAnimation][this.animationFrame][0];

  setAnimationFrame(frame, time, heldFrame) {
    const animation = this.animations[this.currentAnimation];

    this.heldFrame = heldFrame;
    this.animationFrame = frame;
    if (this.animationFrame >= animation.length) {
      this.animationFrame = this.currentState === FighterState.THROW
        ? this.throwMoves[this.currentAnimation].loop
        : this.states[this.currentState].loop ?? this.jumpAttackLoopFrames[this.currentState] ?? 0;
    }

    const [, frameDelay, sound] = animation[this.animationFrame];
    this.boxes = this.getBoxes(this.getFrameKey());

    if (this.boxes.hit.width === 0 || this.boxes.hit.height === 0 || this.secondHitFrames[this.currentAnimation] === this.animationFrame
      || this.states[this.currentState].presses) {
      this.attackStruck = false;
    }

    this.animationTimer = time.previous + frameDelay * FRAME_TIME;

    if (sound && !this.throwMoves[this.currentAnimation]?.hitFrames?.includes(this.animationFrame)) {
      this.playAnimationSound(sound);
    }
  }

  playAnimationSound(sound) {
    if (this.animationSound && !this.states[this.currentState].special) stopSound(this.animationSound);
    this.animationSound = document.querySelector(`audio#${sound}`);
    playSound(this.animationSound);
  }

  isCloseAttack(range) {
    if (!this.opponent) return false;

    const distance = Math.abs(this.position.x - this.opponent.position.x);
    return distance <= FighterKnockoutWidth[this.opponent.constructor.name] + range;
  }

  isHorizontalAttack(range) {
    return (control.isLeft(this.playerId) || control.isRight(this.playerId)) && this.isCloseAttack(range);
  }

  getThrowableBox() {
    if (!HurtStateValidFrom.includes(this.currentState) || this.currentState.startsWith('HURT_')) return;
    if (BlockStates.includes(this.currentState) && this.states[this.currentState].attackStrength) return;

    const hurt = Object.values(this.boxes.hurt);
    if (!hurt.some(([, , width, height]) => width && height)) return;

    const [x, y, width, height] = ThrowableBox[this.constructor.name];
    return { x, y, width, height };
  }

  getThrowAnimation(state) {
    return this.states[state].throw;
  }

  getThrowBox(move, state) {
    const [x, y, width, height] = this.states[state].throwBox ?? move.box;
    return { x, y, width, height };
  }

  canThrow(move, box) {
    const target = this.opponent.getThrowableBox();
    if (!target) return false;

    const airborne = JumpStates.includes(this.opponent.currentState) || JumpAttackStates.includes(this.opponent.currentState)
      || (this.opponent.position.y < STAGE_FLOOR && Boolean(this.opponent.states[this.opponent.currentState].special));
    if (airborne !== Boolean(move.minHeight)) return false;
    if (move.minHeight) {
      const minHeight = this.velocity.y > 0 ? 48 : move.minHeight;
      if (this.position.y > STAGE_FLOOR - minHeight) return false;
    }
    if (!move.rotation && !control.isLeft(this.playerId) && !control.isRight(this.playerId) && !control.isDown(this.playerId)) return false;

    if (move.range && !this.isCloseAttack(move.range)) return false;

    return boxOverlap(
      getActualBoxDimensions(this.position, this.direction, box),
      getActualBoxDimensions(this.opponent.position, this.opponent.direction, target),
    );
  }

  getAttackAnimation(state) {
    const { directionalAttack, closeAttack } = this.states[state];

    if (directionalAttack && directionalAttack.isPressed(this.playerId)) return directionalAttack.animation;
    if (closeAttack && this.isCloseAttack(closeAttack.range)) return closeAttack.animation;

    return state;
  }

  initState(time, startFrame = 0) {
    const state = this.states[this.currentState];
    this.pendingSpecial = undefined;
    let heldFrame;

    if (state.attackType && !state.special && this.holdAttackFrame && startFrame === 0 && !JumpAttackStates.includes(this.currentState)) {
      heldFrame = this.getFrameKey();
    }

    this.currentAnimation = state.start ?? (state.attackType ? this.getAttackAnimation(this.currentState) : this.currentState);
    if (this.throwImpact && state.throwFrame !== undefined) {
      this.currentAnimation = FighterState.THROWN_FALL;
      startFrame = state.throwFrame;
    }

    if (this.currentState !== FighterState.WINNER_POSE && this.currentState !== FighterState.THROW) {
      this.setAnimationFrame(startFrame, time, heldFrame);
    }

    state.init(time);
  }

  changeState(newState, time) {
    if (!this.states[newState].validFrom.includes(this.currentState)) {
      if (ENABLE_DEBUG) console.log(`Illegal transition from "${this.currentState} to ${newState}"`);

      return;
    }

    if (this.currentState === FighterState.JUMP_LAND) this.throwImpact = undefined;
    this.currentState = newState;
    this.initState(time);
  }

  handleFinishRound(isWinner, hitPoints, time) {
    this.resetSlide();

    if (isWinner) this.changeState(FighterState.WINNER_POSE, time);
    else if (hitPoints > 0) this.changeState(FighterState.LOSER_POSE, time);
  }

  handleIdleInit() {
    this.resetVelocities();
    this.hurtBy = undefined;
    this.attackStruck = false;
    this.resetSlide();
    this.knockdown = false;
  }

  handleMoveInit() {
    this.velocity.x = this.initialVelocity.x[this.currentState] ?? 0;
  }

  handleJumpInit() {
    this.jumpState = this.currentState;
    this.velocity.y = this.initialVelocity.jump[this.currentState];
    this.handleMoveInit();
  }

  handleCrouchDownInit() {
    this.resetVelocities();
  }

  handleJumpStartInit() {
    this.resetVelocities();

    if (control.isBackward(this.playerId, this.direction)) {
      this.jumpState = FighterState.JUMP_BACKWARD;
    } else if (control.isForward(this.playerId, this.direction)) {
      this.jumpState = FighterState.JUMP_FORWARD;
    } else this.jumpState = FighterState.JUMP_UP;
  }

  handleJumpLandInit() {
    this.resetVelocities();
    if (this.throwImpact) this.animationTimer -= FRAME_TIME;
    playSound(this.landSound);
  }

  handleThrownInit() {
    this.resetSlide();
    this.resetVelocities();
    this.hurtShake = 0;
    this.attackStruck = true;
  }

  handleThrowInit(time) {
    const move = this.throwMoves[this.throwAnimation];
    const backward = !move.fixed && (control.isBackward(this.playerId, this.direction)
      || (move.defaultDirection === -this.direction && !control.isForward(this.playerId, this.direction)));

    this.resetSlide();
    this.velocity.x = 0;
    if (!move.minHeight) this.velocity.y = 0;
    this.attackStruck = true;
    this.throwStart = time.previous;
    this.throwFrame = 0;
    this.throwOrigin = { ...this.position };
    this.throwRelease = move.release ?? Infinity;
    this.grabHitFrame = 0;
    this.grabPause = 0;
    this.grabCounter = move.counter;
    this.opponent.grabCounter = move.escape;
    this.throwDirection = backward ? -this.direction : this.direction;
    this.direction = move.reverse ? -this.throwDirection : this.throwDirection;
    this.currentAnimation = this.throwAnimation;
    this.setAnimationFrame(0, time);

    this.opponent.changeState(FighterState.THROWN, time);
    this.throwButtonDown = control.isAttackButtonDown(this.playerId);
    this.opponent.throwButtonDown = control.isAttackButtonDown(this.opponent.playerId);
    this.updateThrowPosition(0);
  }

  handleStandardAttackInit(time) {
    this.attackStart = time.previous;
    this.resetVelocities();
    this.attackStruck = false;
    playSound(this.attackStrengthSounds[this.states[this.currentState].attackStrength]);
  }

  handleCrouchAttackInit(time) {
    this.handleStandardAttackInit(time);
  }

  handleJumpAttackInit() {
    this.attackStruck = false;
    playSound(this.attackStrengthSounds[this.states[this.currentState].attackStrength]);
  }

  handleBlockHitInit(time) {
    this.resetVelocities();
    this.startSlide(time);
  }

  handleSweepInit(time) {
    this.direction = -this.opponent.direction;
    this.resetSlide();
    this.hurtShake = 0;
    this.brokeDecoration = false;
    this.knockbackAtEdge = false;
    this.sweepTimer = Math.floor(time.previous + (FIGHTER_HURT_DELAY + 3) * FRAME_TIME);
    this.velocity = { x: -2 * FPS, y: -5.75 * FPS };
  }

  handleSweepGroundInit(time) {
    this.resetVelocities();
    this.sweepTimer = Math.floor(time.previous + 10 * FRAME_TIME);
  }

  handleHurtInit(time) {
    this.resetVelocities();
    this.startSlide(time);
    this.animationTimer += (CrouchHurtStates.includes(this.currentState) ? 1 : 2) * FRAME_TIME;
    this.hurtShake = 2;
    this.hurtShakeTimer = time.previous + FRAME_TIME;
  }

  handleHurtAirInit() {
    this.direction = -this.opponent.direction;
    this.resetSlide();
    this.hurtShake = 0;
    this.hurtShakeTimer = 0;
    this.hurtAirStarted = false;
    this.hurtAirWallTimer = 0;
    this.velocity = { x: -120, y: -345 };
  }

  handleKnockoutInit(time) {
    this.throwImpact = undefined;
    this.projectileFrame = 0;
    this.knockbackAtEdge = false;
    this.brokeDecoration = false;
    this.resetSlide();
    this.hurtShake = 0;
    this.knockoutWallTimer = 0;
    if (this.knockdown) {
      this.currentAnimation = FighterState.KNOCKDOWN;
      this.setAnimationFrame(0, time);
      this.velocity = { x: -120, y: -360 };
      return;
    }

    playSound(this.knockoutSound);
    this.position.y = Math.min(this.position.y, STAGE_FLOOR) - 16;
    this.velocity = { x: -180, y: -420 };
  }

  handleKnockoutBounceInit() {
    if (this.throwImpact || this.projectileFrame) {
      const bounce = this.throwImpact?.bounce ?? { x: 2.5, y: -2.5 };
      this.velocity = { x: bounce.x * FPS * (this.throwImpact ? this.throwDirection : -1), y: bounce.y * FPS };
      return;
    }

    this.velocity = { x: -150, y: this.knockdown ? -150 : -180 };
  }

  handleKnockoutGroundInit() {
    if (this.throwImpact || this.projectileFrame) {
      this.sweepTimer = 0;
      this.velocity = { x: (this.throwImpact?.slide ?? 1) * FPS * (this.throwImpact ? this.throwDirection : -1), y: 0 };
      return;
    }

    this.velocity = { x: -60, y: 0 };
  }

  handleWinnerPoseInit(time) {
    this.handleIdleInit();
    this.winnerPose = Math.floor(Math.random() * 2);
    this.currentAnimation = this.winnerPose === 0 ? FighterState.WINNER_POSE : FighterState.WINNER_POSE_2;
    this.setAnimationFrame(0, time);
  }

  handleIdleState(time) {
    const newDirection = this.getDirection();

    if (newDirection !== this.direction) {
      this.direction = newDirection;
      if (this.currentState !== FighterState.IDLE_TURN) this.changeState(FighterState.IDLE_TURN, time);
    }

    if (this.handleGroundAttackControls(time)) return;

    if (control.isUp(this.playerId)) {
      this.changeState(FighterState.JUMP_START, time);
    } else if (control.isDown(this.playerId)) {
      this.changeState(FighterState.CROUCH_DOWN, time);
    } else if (control.isBackward(this.playerId, this.direction)) {
      this.changeState(this.isBlockThreat() ? FighterState.BLOCK_STAND : FighterState.WALK_BACKWARD, time);
    } else if (control.isForward(this.playerId, this.direction)) {
      this.changeState(FighterState.WALK_FORWARD, time);
    }
  }

  handleWalkForwardsState(time) {
    this.direction = this.getDirection();
    if (this.handleGroundAttackControls(time)) return;

    if (!control.isForward(this.playerId, this.direction)) {
      this.changeState(FighterState.IDLE, time);
    } else if (control.isUp(this.playerId)) {
      this.changeState(FighterState.JUMP_START, time);
    } else if (control.isDown(this.playerId)) {
      this.changeState(FighterState.CROUCH_DOWN, time);
    }
  }

  handleWalkBackwardsState(time) {
    this.direction = this.getDirection();
    if (this.handleGroundAttackControls(time)) return;

    if (!control.isBackward(this.playerId, this.direction)) {
      this.changeState(FighterState.IDLE, time);
    } else if (this.isBlockThreat()) {
      this.changeState(control.isDown(this.playerId) ? FighterState.BLOCK_CROUCH : FighterState.BLOCK_STAND, time);
    } else if (control.isUp(this.playerId)) {
      this.changeState(FighterState.JUMP_START, time);
    } else if (control.isDown(this.playerId)) {
      this.changeState(FighterState.CROUCH_DOWN, time);
    }
  }

  handleCrouchState(time) {
    const newDirection = this.getDirection();

    if (newDirection !== this.direction) {
      this.direction = newDirection;
      this.changeState(FighterState.CROUCH_TURN, time);
    }

    if (this.handleGroundAttackControls(time)) return;

    if (!control.isDown(this.playerId)) {
      this.changeState(FighterState.CROUCH_UP, time);
    } else if (control.isBackward(this.playerId, this.direction) && this.isBlockThreat()) {
      this.changeState(FighterState.BLOCK_CROUCH, time);
    }
  }

  handleCrouchDownState(time) {
    if (this.handleGroundAttackControls(time)) return;

    if (!control.isDown(this.playerId)) {
      this.currentState = FighterState.CROUCH_UP;
      const lastFrame = this.animations[FighterState.CROUCH_UP].length - 2;
      this.initState(time, Math.max(0, lastFrame - this.animationFrame));
    } else if (this.isAnimationCompleted()) this.changeState(FighterState.CROUCH, time);
  }

  handleCrouchUpState(time) {
    if (this.handleGroundAttackControls(time)) return;
    if (this.isAnimationCompleted()) this.changeState(FighterState.IDLE, time);
  }

  handleJumpState(time) {
    if (this.position.y > STAGE_FLOOR) {
      this.position.y = STAGE_FLOOR;
      this.changeState(FighterState.JUMP_LAND, time);
      return;
    }

    if (JumpStates.includes(this.currentState)) this.handleJumpAttackControls(time);
  }

  addSpecialMove(states, move) {
    this.specialMoves.push({ ...move, states });

    for (const [strength, state] of states.entries()) {
      this.states[state] = {
        ...move,
        special: true,
        strength,
        attackStrength: move.presses ? FighterAttackStrength.LIGHT : FighterAttackStrength.HEAVY,
        init:   this.handleSpecialMoveInit.bind(this),
        update: move.update.bind(this),
        validFrom: SpecialMoveValidFrom,
      };
    }
  }

  handleSpecialMoveInit() {
    this.resetVelocities();
    this.resetSlide();
    this.specialFrame = 0;
    this.specialHitTimer = 0;
    this.recoveryFrame = 0;
    this.attackStruck = false;
  }

  updateSpecialMoves(time, paused = false) {
    this.controlHistory.pollControl(time, this.playerId, this.direction);
    if (!SpecialMoveValidFrom.includes(this.currentState)) return false;

    if (this.pendingSpecial) {
      if (paused) return false;
      this.changeState(this.pendingSpecial, time);
      return true;
    }

    const attack = this.states[this.currentState].attackType;
    if (paused && (!attack || !this.attackStruck)) return false;

    if (paused) this.attackStart += time.secondsPassed * 1000;
    const attackFrame = Math.round((time.previous - this.attackStart) / FRAME_TIME);

    for (const move of this.specialMoves) {
      if (move.projectile && this.projectile) continue;
      if (attack && !move.presses && attackFrame > (move.cancelFrames ?? 5)) continue;
      const state = this.controlHistory.getSpecialMove(time, move);
      if (!state) continue;

      if (paused) {
        if (move.throw) continue;
        this.pendingSpecial = state;
      } else if (move.throw) {
        const throwMove = this.throwMoves[state];
        const box = this.getThrowBox(throwMove, FighterState.THROW);
        if (!this.canThrow(throwMove, box)) continue;

        this.throwAnimation = state;
        this.changeState(FighterState.THROW, time);
        this.boxes.throw = box;
      } else this.changeState(state, time);

      this.controlHistory.reset();
      return true;
    }

    return false;
  }

  updateSpecialMove(time, context, camera) {
    this.specialFrame += 1;
    this.updateAnimation(time);
    this.states[this.currentState].update(time, context, camera);
    this.updatePosition(time);
    this.updateStageConstraints(time, context, camera);
  }

  handleProjectileState(time) {
    const { projectile } = this.states[this.currentState];
    if (this.specialFrame === projectile.frame && this.addEntity) {
      this.projectile = this.addEntity(Projectile, this, time);
    }
    if (this.specialHitTimer && this.animationFrame === this.animations[this.currentAnimation].length - 2) {
      this.animationTimer += Math.max(0, this.animationTimer - this.specialHitTimer);
      this.specialHitTimer = 0;
    }
    if (this.isAnimationCompleted()) this.changeState(FighterState.IDLE, time);
  }

  handleRisingAttackState(time) {
    const { strength, rising } = this.states[this.currentState];
    const frame = this.specialFrame;
    const start = rising.start[strength];

    if (this.isAnimationCompleted()) {
      this.position.y = STAGE_FLOOR;
      this.changeState(rising.landing ? FighterState.JUMP_LAND : FighterState.IDLE, time);
      return;
    }

    if (frame <= start) return;
    const pause = rising.pause?.[strength];
    const elapsed = frame - start - 1 - (frame > pause ? 1 : 0);
    this.velocity.x = Math.max(0, rising.x[strength] - rising.friction * elapsed) * FPS;
    this.velocity.y = (0.375 * elapsed - rising.y[strength]) * FPS;
    if (frame === pause) this.resetVelocities();
    if (this.position.y + this.velocity.y / FPS >= STAGE_FLOOR && this.velocity.y > 0) {
      this.position.y = STAGE_FLOOR;
      this.velocity.y = 0;
    }
  }

  handleSpinningKickState(time) {
    const { start, end, strength, spin } = this.states[this.currentState];
    const frame = this.specialFrame;
    const takeoff = frame - spin.start;
    const landing = spin.landing[strength];

    if (this.isAnimationCompleted()) {
      if (this.currentAnimation === end) {
        if (!spin.start) this.position.x += spin.x[strength] * this.direction;
        this.position.y = STAGE_FLOOR;
        this.changeState(spin.start ? FighterState.IDLE : FighterState.JUMP_LAND, time);
        return;
      }
      this.currentAnimation = this.currentAnimation === start ? this.currentState : end;
      this.setAnimationFrame(0, time);
      if (!spin.start) this.animationTimer -= FRAME_TIME;
    }

    if (!spin.start && frame === landing) {
      this.currentAnimation = end;
      this.setAnimationFrame(0, time);
    }

    this.velocity.x = takeoff > 0 && frame <= spin.stop[strength] ? spin.x[strength] * FPS : 0;
    this.velocity.y = 0;
    if (takeoff > 0 && takeoff <= spin.rise) this.velocity.y = (0.375 * (takeoff - 1) - spin.y) * FPS;
    if (frame > landing && spin.start) {
      if (frame <= spin.stop[strength]) this.velocity.y = 3.625 * FPS;
      else this.position.y = STAGE_FLOOR;
    } else if (frame > landing) {
      this.velocity.y = (0.125 + (frame - landing - 1) * 0.375) * FPS;
      if (this.position.y + this.velocity.y / FPS >= STAGE_FLOOR) {
        this.position.y = STAGE_FLOOR;
        this.velocity.y = 0;
      }
    }
  }

  handleRapidAttackState(time) {
    const { attackType, duration, strength, end } = this.states[this.currentState];
    if (this.currentAnimation === end) {
      if (this.isAnimationCompleted()) this.changeState(FighterState.IDLE, time);
      return;
    }

    if (this.specialFrame < duration[strength]) return;
    if (this.controlHistory.isRepeating(time, attackType, strength, duration[strength])) return;

    if (end) {
      this.currentAnimation = end;
      this.setAnimationFrame(0, time);
    } else this.changeState(FighterState.IDLE, time);
  }

  handleRushState(time, context, camera) {
    const { rush, strength } = this.states[this.currentState];
    const frame = this.specialFrame;
    const x = this.position.x - camera.position.x;
    const edge = this.direction === FighterDirection.RIGHT ? context.canvas.width - x : x;

    const missed = frame >= rush.stop || (frame > rush.start && edge <= this.boxes.push.width);
    if (!this.recoveryFrame && (this.attackStruck || missed)) {
      if (rush.bounce && !this.attackStruck) {
        playSound(this.landSound);
        this.changeState(FighterState.IDLE, time);
        return;
      }
      this.recoveryFrame = frame;
      if (this.attackStruck || frame < rush.stop) this.setAnimationFrame(rush.recovery, time);
    }

    if (this.recoveryFrame) {
      const elapsed = frame - this.recoveryFrame;
      const landed = rush.bounce ? elapsed >= 40 : this.isAnimationCompleted();
      if (landed) {
        this.position.y = STAGE_FLOOR;
        this.changeState(rush.bounce ? FighterState.JUMP_LAND : FighterState.IDLE, time);
        return;
      }
      this.attackStruck = true;
      if (rush.bounce) this.velocity.x = -2 * FPS;
      else this.velocity.x = this.specialHitTimer ? Math.min(0, -4 + elapsed * 0.28125) * FPS : 0;
      this.velocity.y = rush.bounce ? (-9.5 + elapsed * 0.5) * FPS : 0;
    } else if (frame > rush.start) this.velocity.x = (6 + 2 * strength) * FPS;
  }

  handleLariatState(time) {
    if (this.isAnimationCompleted()) this.changeState(FighterState.IDLE, time);
  }

  handleGroundAttackControls(time) {
    if (control.isDown(this.playerId)) return this.handleCrouchAttackControls(time);

    if (this.handleStandingAttackControls(time)) return true;

    if (control.isUp(this.playerId) && [FighterState.CROUCH, FighterState.CROUCH_DOWN, FighterState.CROUCH_UP].includes(this.currentState)) {
      this.changeState(FighterState.JUMP_START, time);
      return true;
    }

    return false;
  }

  handleAttackControls(state, time) {
    const animation = this.getThrowAnimation(state);
    const move = this.throwMoves[animation];

    if (move && this.opponent && !this.controlHistory.isReleasingCharge(this.states[state].attackType)) {
      const box = this.getThrowBox(move, state);
      if (this.canThrow(move, box)) {
        const facing = this.direction;
        this.throwAnimation = animation;
        this.changeState(FighterState.THROW, time);
        this.boxes.throw = box;
        if (facing !== this.direction) box.x = -box.x - box.width;
        return;
      }
    }

    this.changeState(state, time);
  }

  handleStandingAttackControls(time) {
    if (control.isLightPunch(this.playerId)) {
      this.handleAttackControls(FighterState.LIGHT_PUNCH, time);
    } else if (control.isMediumPunch(this.playerId)) {
      this.handleAttackControls(FighterState.MEDIUM_PUNCH, time);
    } else if (control.isHeavyPunch(this.playerId)) {
      this.handleAttackControls(FighterState.HEAVY_PUNCH, time);
    } else if (control.isLightKick(this.playerId)) {
      this.handleAttackControls(FighterState.LIGHT_KICK, time);
    } else if (control.isMediumKick(this.playerId)) {
      this.handleAttackControls(FighterState.MEDIUM_KICK, time);
    } else if (control.isHeavyKick(this.playerId)) {
      this.handleAttackControls(FighterState.HEAVY_KICK, time);
    } else return false;

    return true;
  }

  handleCrouchAttackControls(time) {
    if (control.isLightPunch(this.playerId)) {
      this.handleAttackControls(FighterState.CROUCH_LIGHT_PUNCH, time);
    } else if (control.isMediumPunch(this.playerId)) {
      this.handleAttackControls(FighterState.CROUCH_MEDIUM_PUNCH, time);
    } else if (control.isHeavyPunch(this.playerId)) {
      this.handleAttackControls(FighterState.CROUCH_HEAVY_PUNCH, time);
    } else if (control.isLightKick(this.playerId)) {
      this.handleAttackControls(FighterState.CROUCH_LIGHT_KICK, time);
    } else if (control.isMediumKick(this.playerId)) {
      this.handleAttackControls(FighterState.CROUCH_MEDIUM_KICK, time);
    } else if (control.isHeavyKick(this.playerId)) {
      this.handleAttackControls(FighterState.CROUCH_HEAVY_KICK, time);
    } else return false;

    return true;
  }

  handleJumpAttackControls(time) {
    if (control.isLightPunch(this.playerId)) {
      this.handleAttackControls(this.jumpState === FighterState.JUMP_UP
        ? FighterState.JUMP_UP_LIGHT_PUNCH : FighterState.JUMP_DIAGONAL_LIGHT_PUNCH, time);
    } else if (control.isMediumPunch(this.playerId)) {
      this.handleAttackControls(this.jumpState === FighterState.JUMP_UP
        ? FighterState.JUMP_UP_MEDIUM_PUNCH : FighterState.JUMP_DIAGONAL_MEDIUM_PUNCH, time);
    } else if (control.isHeavyPunch(this.playerId)) {
      this.handleAttackControls(this.jumpState === FighterState.JUMP_UP
        ? FighterState.JUMP_UP_HEAVY_PUNCH : FighterState.JUMP_DIAGONAL_HEAVY_PUNCH, time);
    } else if (control.isLightKick(this.playerId)) {
      this.handleAttackControls(this.jumpState === FighterState.JUMP_UP
        ? FighterState.JUMP_UP_LIGHT_KICK : FighterState.JUMP_DIAGONAL_LIGHT_KICK, time);
    } else if (control.isMediumKick(this.playerId)) {
      this.handleAttackControls(this.jumpState === FighterState.JUMP_UP
        ? FighterState.JUMP_UP_MEDIUM_KICK : FighterState.JUMP_DIAGONAL_MEDIUM_KICK, time);
    } else if (control.isHeavyKick(this.playerId)) {
      this.handleAttackControls(this.jumpState === FighterState.JUMP_UP
        ? FighterState.JUMP_UP_HEAVY_KICK : FighterState.JUMP_DIAGONAL_HEAVY_KICK, time);
    }
  }

  handleJumpStartState(time) {
    if (this.isAnimationCompleted()) this.changeState(this.jumpState, time);
  }

  handleJumpLandState(time) {
    const newDirection = this.getDirection();

    if (newDirection !== this.direction) {
      this.direction = newDirection;
      this.changeState(FighterState.IDLE_TURN, time);
      return;
    }

    if (this.handleGroundAttackControls(time)) return;
    if (control.isIdle(this.playerId) && !this.isAnimationCompleted()) return;

    this.changeState(FighterState.IDLE, time);
    this.handleIdleState(time);
  }

  handleIdleTurnState(time) {
    this.handleIdleState(time);

    if (!this.isAnimationCompleted()) return;
    this.changeState(FighterState.IDLE, time);
  }

  handleCrouchTurnState(time) {
    this.handleCrouchState(time);

    if (!this.isAnimationCompleted()) return;
    this.changeState(FighterState.CROUCH, time);
  }
  
  handleLightAttackReset(time, startFrame = 0) {
    const repeatFrame = this.lightAttackRepeatFrames[this.currentAnimation];

    if (repeatFrame === undefined || this.animationFrame < repeatFrame) return;

    const { attackType } = this.states[this.currentState];
    const punch = attackType === FighterAttackType.PUNCH;
    const isPressed = punch ? control.isLightPunch : control.isLightKick;
    if (!isPressed(this.playerId)) return;

    const crouching = control.isDown(this.playerId);
    if (crouching !== CrouchAttackStates.includes(this.currentState)) {
      if (crouching) {
        this.changeState(punch ? FighterState.CROUCH_LIGHT_PUNCH : FighterState.CROUCH_LIGHT_KICK, time);
      } else {
        this.changeState(FighterState.CROUCH_UP, time);
        this.changeState(punch ? FighterState.LIGHT_PUNCH : FighterState.LIGHT_KICK, time);
      }
      this.attackStruck = this.boxes.hit.width > 0;
      return;
    }

    this.initState(time, startFrame);

    this.attackStruck = this.boxes.hit.width > 0;
  }

  updateThrownFrame(time, context, camera) {
    const move = this.throwMoves[this.throwAnimation];
    const opponent = this.opponent;
    const poses = move.poses[opponent.constructor.name] ?? move.poses.Ryu ?? move.poses.Ken;

    let pose = this.animationFrame;
    if (move.rotation && pose >= 6) pose = this.throwFrame >= this.throwRelease ? 10 : 6 + (pose - 6) % 4;
    const [frame, x, y, direction] = poses[pose];
    opponent.direction = this.throwDirection * direction;
    if (opponent.animationFrame !== frame) opponent.setAnimationFrame(frame, time);

    if (move.pullIn) {
      this.position.x = opponent.position.x - x * this.throwDirection;
      this.position.y = opponent.position.y - y;
      return;
    }

    opponent.position.x = this.position.x + x * this.throwDirection;
    const offsetY = Math.ceil(opponent.position.y) - opponent.position.y;
    opponent.position.y = Math.ceil(this.position.y) + y - offsetY;
    if (!camera) return;

    const previousX = opponent.position.x;
    opponent.updateKnockbackConstraints(time, context, camera);
    this.position.x += opponent.position.x - previousX;
    this.throwOrigin.x += opponent.position.x - previousX;
  }

  updateThrowPosition(frame) {
    const move = this.throwMoves[this.throwAnimation];
    if (!move.minHeight || (frame > 0 && frame <= 12)) return;

    const landed = this.position.y >= STAGE_FLOOR;
    this.velocity.y += this.gravity / FPS;
    this.position.y += this.velocity.y / FPS;
    if (landed || (this.position.y > STAGE_FLOOR - 1 && (!move.landDelay || frame <= this.throwRelease))) {
      this.position.y = STAGE_FLOOR;
    }
  }

  isThrowButtonPressed() {
    const down = control.isAttackButtonDown(this.playerId);
    const pressed = down && !this.throwButtonDown;
    this.throwButtonDown = down;
    return pressed;
  }

  getThrowHitPosition([x, y], offsets) {
    const [offsetX, offsetY] = offsets[Math.floor(Math.random() * offsets.length)];

    return {
      x: this.position.x + x * this.throwDirection + offsetX,
      y: this.position.y + y + offsetY,
      direction: this.opponent.direction,
    };
  }

  handleThrowHit(time, hit) {
    const move = hit === GrabHit ? this.throwMoves[this.throwAnimation] : hit;
    const strength = move.splash?.[2] ?? FighterAttackStrength.HEAVY;
    const position = {
      splash: move.splash && this.getThrowHitPosition(move.splash, ThrowSplashOffsets),
      blood: move.blood && this.getThrowHitPosition(move.blood, BloodSplashOffsets),
    };

    if (hit.slam) playSound(this.thudSound);
    this.onAttackHit(time, this.playerId, this.opponent.playerId, position, strength, false, hit);
  }

  handleGrabState(time, frame) {
    const move = this.throwMoves[this.throwAnimation];
    const attack = this.isThrowButtonPressed();
    const escape = this.opponent.isThrowButtonPressed();
    if (frame <= this.grabPause || frame >= this.throwRelease) return;

    if (escape && --this.opponent.grabCounter < 0) {
      this.throwRelease = frame;
      return;
    }

    if (attack && --this.grabCounter < 0) {
      this.grabCounter = move.repeat ?? move.counter;
      this.animationTimer = time.previous;
    }

    const previousFrame = this.animationFrame;
    this.updateAnimation(time);
    if (previousFrame !== this.animationFrame && move.hitFrames.includes(this.animationFrame)) {
      this.grabHitFrame = frame + (move.hitDelay ?? 0);
    }

    if (frame !== this.grabHitFrame) return;

    const [, , sound] = this.animations[this.currentAnimation][this.animationFrame];
    if (sound) this.playAnimationSound(sound);

    this.handleThrowHit(time, this.grabPause ? GrabHit : move);
    this.grabPause = frame + GrabHit.delay;
    this.throwRelease += GrabHit.delay;
    this.animationTimer += GrabHit.delay * FRAME_TIME;
  }

  releaseOpponent(time) {
    const move = this.throwMoves[this.throwAnimation];
    const opponent = this.opponent;
    const direction = this.throwDirection;

    opponent.throwStart = time.previous;
    opponent.throwFrame = 0;
    opponent.knockbackAtEdge = false;
    opponent.brokeDecoration = false;

    if (move.loop !== undefined) {
      opponent.changeState(FighterState.HURT_AIR, time);
      opponent.throwImpact = move;
      opponent.direction = -direction;
      opponent.velocity = { x: -2 * FPS, y: -5.75 * FPS };
      opponent.animationTimer -= (FIGHTER_HURT_DELAY - 1) * FRAME_TIME;

      if (move.end) {
        this.currentAnimation = move.end;
        this.setAnimationFrame(0, time);
        if (move.end === FighterState.CROUCH_UP) this.animationTimer -= FRAME_TIME;
      } else this.changeState(FighterState.IDLE, time);
      return;
    }

    const heldFrame = move.delay > GrabHit.delay + 1 ? opponent.getFrameKey() : undefined;
    const fall = move.fall?.[opponent.constructor.name];
    opponent.knockdown = true;
    opponent.changeState(FighterState.KO_AIRBORNE, time);
    opponent.throwImpact = move;
    opponent.throwDirection = Math.sign(move.velocity.x) * direction * opponent.direction;
    opponent.velocity = {
      x: move.velocity.x * FPS * direction * opponent.direction,
      y: (fall?.velocityY ?? move.velocity.y) * FPS,
    };
    opponent.currentAnimation = FighterState.THROWN_FALL;
    opponent.setAnimationFrame(fall?.frame ?? (move.inverted ? 1 : 0), time, heldFrame);
    opponent.knockoutWallTimer = Math.floor(time.previous + (move.delay ?? 2) * FRAME_TIME);

    if (move.slam) this.handleThrowHit(time, move);
  }

  handleThrowState(time, context, camera) {
    const frame = Math.round((time.previous - this.throwStart) / FRAME_TIME);

    while ((this.currentState === FighterState.THROW || this.throwImpact) && this.throwFrame < frame) {
      this.throwFrame += 1;
      const frameTime = { previous: this.throwStart + this.throwFrame * FRAME_TIME, secondsPassed: 1 / FPS };
      if (this.throwImpact) this.updateThrowRecovery(frameTime, context, camera);
      else this.updateThrow(frameTime, context, camera);
    }
  }

  updateThrowRecovery(time, context, camera) {
    if (this.currentState !== FighterState.KO_GROUNDED || !this.sweepTimer) this.updateAnimation(time);

    if (this.currentState === FighterState.HURT_AIR) {
      this.handleHurtAirState(time);
      if (this.throwFrame === 1) return;

      this.updatePosition(time);
      this.updateStageConstraints(time, context, camera);
      return;
    }

    if (this.currentState === FighterState.JUMP_LAND || this.currentState === FighterState.GETUP) {
      if (!this.isAnimationCompleted()) return;
      this.throwImpact = undefined;
      this.changeState(FighterState.IDLE, time);
      return;
    }

    this.handleKnockoutState(time, context, camera);
  }

  updateThrow(time, context, camera) {
    const move = this.throwMoves[this.throwAnimation];
    const frame = this.throwFrame;
    if (frame === 1) delete this.boxes.throw;

    this.updateThrowPosition(frame);
    if (move.loop !== undefined && this.opponent.currentState === FighterState.THROWN) this.handleGrabState(time, frame);
    else this.updateAnimation(time);
    if (move.turnFrame === this.animationFrame) this.direction = this.getDirection();
    if (move.step && this.isAnimationCompleted()) this.position.x += move.step * this.throwDirection;
    if (camera) this.updateKnockbackConstraints(time, context, camera);

    if (this.opponent.currentState === FighterState.THROWN) {
      if (move.minHeight && this.position.y === STAGE_FLOOR) {
        if (move.landFrame && this.animationFrame < move.landFrame) this.setAnimationFrame(move.landFrame, time);
        this.throwRelease = Math.min(this.throwRelease, frame + move.landDelay);
      }

      if (move.rotation && frame === this.throwRelease) this.updateThrownFrame(time, context, camera);
      if (frame >= this.throwRelease) this.releaseOpponent(time);
      else this.updateThrownFrame(time, context, camera);
    }

    if (this.currentState !== FighterState.THROW || !this.isAnimationCompleted()) return;
    if (this.opponent.currentState === FighterState.THROWN) return;
    if (move.end) this.position.y = STAGE_FLOOR;
    if (this.position.y !== STAGE_FLOOR) return;

    this.direction = this.getDirection();
    if (move.landing) {
      this.changeState(FighterState.JUMP_LAND, time);
      this.animationTimer -= (8 - move.landing) * FRAME_TIME;
    } else this.changeState(FighterState.IDLE, time);

    this.throwAnimation = undefined;
  }

  handleStandingAttackState(time) {
    if (this.isAnimationCompleted()) {
      this.changeState(FighterState.IDLE, time);
      this.handleIdleState(time);
    } else if (this.states[this.currentState].attackStrength === FighterAttackStrength.LIGHT) {
      this.handleLightAttackReset(time);
    }
  }

  handleCrouchAttackState(time) {
    if (this.isAnimationCompleted()) {
      this.changeState(FighterState.CROUCH, time);
      this.handleCrouchState(time);
    } else if (this.states[this.currentState].attackStrength === FighterAttackStrength.LIGHT) {
      this.handleLightAttackReset(time);
    }
  }

  handleJumpAttackState(time) {
    if (this.position.y < STAGE_FLOOR || this.velocity.y < 0) return;

    this.position.y = STAGE_FLOOR;
    this.changeState(FighterState.JUMP_LAND, time);
  }

  handleBlockState(time) {
    if (this.handleGroundAttackControls(time)) return;

    if (!control.isBackward(this.playerId, this.direction) || !this.isBlockThreat()) {
      this.changeState(control.isDown(this.playerId) ? FighterState.CROUCH : FighterState.IDLE, time);
      return;
    }

    if (control.isDown(this.playerId) && this.currentState === FighterState.BLOCK_STAND) {
      this.changeState(FighterState.BLOCK_CROUCH, time);
    } else if (!control.isDown(this.playerId) && this.currentState === FighterState.BLOCK_CROUCH) {
      this.changeState(FighterState.BLOCK_STAND, time);
    }
  }

  handleBlockHitState(time) {
    if (!this.isSlideCompleted(time)) return;

    this.resetSlide();
    this.changeState(control.isDown(this.playerId) ? FighterState.CROUCH : FighterState.IDLE, time);
    this.handleGroundAttackControls(time);
  }

  handleSweepState(time) {
    if (time.previous < this.sweepTimer) return;

    this.velocity.y += 72 / 256 * FPS * FPS * time.secondsPassed;
    this.updatePosition(time);

    if (this.position.y >= STAGE_FLOOR && this.velocity.y >= 0) {
      this.position.y = STAGE_FLOOR;
      playSound(this.thudSound);
      this.onGroundImpact?.(this.position.x, this.position.y, this.direction, time, this.currentState);
      this.changeState(FighterState.SWEEP_GROUNDED, time);
      return;
    }

    if (this.knockbackAtEdge) {
      if (this.velocity.x !== 0 && !this.brokeDecoration) {
        this.velocity.y = Math.max(0, this.velocity.y);
        this.sweepTimer = Math.floor(time.previous + 12 * FRAME_TIME);
        this.animationTimer += 11 * FRAME_TIME;
      }
      this.velocity.x = 0;

      const { pushback } = FighterAttackBaseData[FighterAttackStrength.MEDIUM];
      this.opponent.position.x += (pushback[this.slideFrame] ?? 0) * this.direction;
    }
    this.slideFrame += 1;
  }

  handleSweepGroundState(time) {
    if (time.previous < this.sweepTimer) return;
    this.changeState(FighterState.GETUP, time);
  }

  handleGetupState(time) {
    if (this.isAnimationCompleted()) this.changeState(FighterState.IDLE, time);
  }

  handleHurtState(time) {
    if (!this.isSlideCompleted(time)) return;

    this.resetSlide();
    this.hurtShake = 0;
    this.hurtShakeTimer = 0;
    this.changeState(CrouchingStates.includes(this.currentState) ? FighterState.CROUCH : FighterState.IDLE, time);
  }

  handleHurtAirState(time) {
    if (time.previous < this.hurtAirWallTimer) return;

    if (!this.hurtAirStarted) {
      this.position.y -= 16;
      this.hurtAirStarted = true;
      if (this.throwImpact) return;
    }

    this.velocity.y += (this.throwImpact ? 72 / 256 * FPS * FPS : 1012.5) * time.secondsPassed;
  }

  handleKnockoutImpact(time) {
    if (this.throwImpact && !this.throwImpact.slam && this.velocity.x !== 0) {
      this.opponent.handleThrowHit(time, this.throwImpact);
    }

    playSound(this.thudSound);
  }

  handleKnockoutState(time, context, camera) {
    const falling = this.throwImpact || this.projectileFrame;
    if (this.currentState === FighterState.KO_AIRBORNE && time.previous < this.knockoutWallTimer) {
      if (this.heldFrame && this.throwFrame === GrabHit.delay) this.setAnimationFrame(this.animationFrame, time);
      if (this.throwImpact) {
        const edge = FighterKnockoutWidth[this.constructor.name];
        this.knockbackAtEdge = this.position.x <= camera.position.x + edge || this.position.x >= camera.position.x + context.canvas.width - edge;
      }
      return;
    }

    if (this.currentState === FighterState.KO_IMPACT) {
      if (this.projectileFrame) this.updateKnockbackConstraints(time, context, camera);
      if (this.isAnimationCompleted()) this.changeState(FighterState.KO_BOUNCE, time);

      return;
    }

    if (falling) {
      if (this.currentState === FighterState.KO_GROUNDED) {
        const speed = Math.abs(this.velocity.x) - 20 / 256 * FPS;
        this.velocity.x = Math.max(0, speed) * Math.sign(this.velocity.x);
      } else if (this.throwImpact && this.currentState === FighterState.KO_AIRBORNE) {
        this.velocity.y += this.throwImpact.gravity * time.secondsPassed;
      } else this.velocity.y += 72 / 256 * FPS * FPS * time.secondsPassed;
    }
    this.updatePosition(time);
    if (this.throwImpact && this.currentState === FighterState.KO_AIRBORNE) this.updateKnockbackCollision();
    this.updateStageConstraints(time, context, camera);

    if (this.currentState === FighterState.KO_GROUNDED) {
      if (falling) {
        if (this.velocity.x !== 0) return;
        if (!this.sweepTimer) this.sweepTimer = Math.floor(time.previous + 10 * FRAME_TIME);
        if (time.previous < this.sweepTimer) return;
        this.projectileFrame = 0;
      } else this.velocity.x = Math.min(0, this.velocity.x + (this.knockdown ? 295.3125 : 281.25) * time.secondsPassed);

      if (this.knockdown && this.velocity.x === 0) this.changeState(FighterState.GETUP, time);
      return;
    }

    if (!falling) this.velocity.y += 1012.5 * time.secondsPassed;
    if (this.position.y < STAGE_FLOOR || this.velocity.y < 0) return;
    if (falling && (this.position.y === STAGE_FLOOR || time.previous < this.knockoutWallTimer)) return;

    const offsetY = Math.ceil(this.position.y) - this.position.y;
    this.position.y = STAGE_FLOOR;

    if (this.currentState === FighterState.KO_AIRBORNE) {
      if (falling) this.position.y -= offsetY;
      if (time.previous >= this.knockoutWallTimer) this.handleKnockoutImpact(time);
      this.onGroundImpact?.(this.position.x, STAGE_FLOOR, this.direction, time, this.currentState);
      this.changeState(FighterState.KO_IMPACT, time);
    } else {
      this.changeState(FighterState.KO_GROUNDED, time);
    }
  }

  handleWinnerPoseState(time) {
    if (!this.isAnimationCompleted()) return;

    this.setAnimationFrame(this.winnerLoopFrames[this.winnerPose], time);
  }

  updateRoundEnd(time, context, camera) {
    this.throwImpact = undefined;
    if (this.states[this.currentState].special) {
      this.updateSpecialMove(time, context, camera);
      return;
    }
    if (this.currentState === FighterState.THROW || this.currentState === FighterState.THROWN) {
      this.position.y = STAGE_FLOOR;
      this.changeState(FighterState.IDLE, time);
      return;
    }

    this.updateAnimation(time);

    if ([FighterState.KO_AIRBORNE, FighterState.KO_IMPACT, FighterState.KO_BOUNCE, FighterState.KO_GROUNDED, FighterState.SWEEP_FALL, FighterState.WINNER_POSE].includes(this.currentState)) {
      this.states[this.currentState].update(time, context, camera);
      return;
    }

    if (this.currentState === FighterState.LOSER_POSE) return;

    if (CrouchHurtStates.includes(this.currentState)) {
      this.resetSlide();
      this.handleHurtState(time);
      return;
    }

    if ([FighterState.SWEEP_GROUNDED, FighterState.GETUP].includes(this.currentState)) {
      this.states[this.currentState].update(time);
      this.updatePosition(time);
      this.updateStageConstraints(time, context, camera);
      return;
    }

    if (BlockStates.includes(this.currentState)) {
      this.resetVelocities();
      this.resetSlide();
      this.changeState(FighterState.IDLE, time);
      return;
    }

    if (this.currentState === FighterState.HURT_AIR) {
      this.handleHurtAirState(time);
      this.updatePosition(time);
      this.updateStageConstraints(time, context, camera);
      return;
    }

    if (this.currentState === FighterState.JUMP_START || this.currentState === FighterState.WALL_JUMP) {
      this.states[this.currentState].update(time);
      return;
    }

    if ([FighterState.CROUCH_DOWN, FighterState.CROUCH_TURN].includes(this.currentState)) {
      if (this.isAnimationCompleted()) this.changeState(FighterState.CROUCH, time);
      return;
    }

    if (JumpStates.includes(this.currentState) || JumpAttackStates.includes(this.currentState)) {
      this.updateJumpVelocity(time);
      this.updatePosition(time);
      this.handleJumpAttackState(time);
      return;
    }

    this.resetVelocities();
    this.resetSlide();

    if (this.currentState === FighterState.IDLE || this.currentState === FighterState.CROUCH) return;

    if (this.states[this.currentState].attackType || this.currentState.startsWith('HURT_') || this.currentState === FighterState.JUMP_LAND || this.currentState === FighterState.CROUCH_UP) {
      if (!this.isAnimationCompleted()) return;
    }

    if (this.states[FighterState.IDLE].validFrom.includes(this.currentState)) {
      this.changeState(FighterState.IDLE, time);
    }
  }

  isBeingThrown() {
    return this.currentState === FighterState.THROWN || Boolean(this.throwImpact);
  }

  isRecoiling() {
    return Boolean(this.slideTimer || this.projectileFrame || this.currentState.startsWith('SWEEP_'));
  }

  isRoundEndReady() {
    if (this.position.y < STAGE_FLOOR) return false;
    if (this.currentState === FighterState.KO_GROUNDED) return this.velocity.x === 0;

    return this.currentState === FighterState.IDLE || this.currentState === FighterState.CROUCH;
  }

  updateKnockbackCollision() {
    if (this.opponent.currentState === FighterState.THROW || !this.boxes.push.width) return;
    if (this.throwImpact?.minHeight && this.velocity.y < 0) return;

    const box = getActualBoxDimensions(this.position, this.direction, this.boxes.push);
    const opponentBox = getActualBoxDimensions(this.opponent.position, this.opponent.direction, this.opponent.boxes.push);
    if (!boxOverlap(box, opponentBox)) return;

    const distance = this.position.x - this.opponent.position.x;
    const overlap = (this.boxes.push.width + this.opponent.boxes.push.width) / 2 - Math.abs(distance);
    const atEdge = this.currentState === FighterState.SWEEP_FALL && this.knockbackAtEdge;
    const displacement = Math.sign(distance) * overlap / (atEdge ? 1 : 2);

    const limit = atEdge ? 8 : 4;
    const push = this.playerId === 0 ? Math.min(limit, Math.ceil(displacement)) : Math.max(-limit, Math.floor(displacement));
    if (!atEdge) this.position.x += push;
    this.opponent.position.x -= push;
  }

  updateKnockbackConstraints(time, context, camera) {
    const [[[,, width], [originX]]] = this.frames.get(this.getFrameKey());
    const knockoutWidth = FighterKnockoutWidth[this.constructor.name];
    const useKnockoutWidth = this.currentState === FighterState.THROW || this.isBeingThrown()
      || this.isRecoiling() || (this.currentState.startsWith('KO_') && !this.knockdown);
    const leftEdge = camera.position.x
    + (useKnockoutWidth ? knockoutWidth : Math.max(knockoutWidth, this.direction === FighterDirection.RIGHT ? originX : width - originX));
    const rightEdge = camera.position.x + context.canvas.width
    - (useKnockoutWidth ? knockoutWidth : Math.max(knockoutWidth, this.direction === FighterDirection.RIGHT ? width - originX : originX));

    if (this.currentState === FighterState.SWEEP_FALL) {
      this.knockbackAtEdge = this.position.x <= leftEdge || this.position.x >= rightEdge;
      this.position.x = Math.max(leftEdge, Math.min(rightEdge, this.position.x));
      this.updateKnockbackCollision();
      return;
    }

    if (this.throwImpact || this.projectileFrame) {
      const x = Math.floor(this.position.x);
      const atEdge = this.knockbackAtEdge;
      this.knockbackAtEdge = x <= leftEdge || x >= rightEdge;
      this.position.x += Math.max(leftEdge, Math.min(rightEdge, x)) - x;

      if (!atEdge) return;
      if (this.currentState === FighterState.KO_BOUNCE || this.currentState === FighterState.KO_GROUNDED) {
        this.velocity.x = 0;
        return;
      }
      if (this.brokeDecoration || (this.position.y > STAGE_FLOOR && this.velocity.y > 0)) return;
    } else {
      if (this.position.x >= leftEdge && this.position.x <= rightEdge) return;
      this.position.x = Math.max(leftEdge, Math.min(rightEdge, this.position.x));
    }

    if (this.currentState === FighterState.KO_AIRBORNE && this.velocity.x !== 0 && time.previous >= this.knockoutWallTimer) {
      this.handleKnockoutImpact(time);
      this.velocity.y = Math.max(0, this.velocity.y);
      const delay = this.throwImpact ? 13 : 12;
      this.knockoutWallTimer = Math.floor(time.previous + delay * FRAME_TIME);
    }
    if (this.currentState === FighterState.HURT_AIR && this.velocity.x !== 0 && time.previous >= this.hurtAirWallTimer) {
      this.velocity.y = Math.max(0, this.velocity.y);
      this.hurtAirWallTimer = time.previous + 12 * FRAME_TIME;
      if (this.throwImpact) this.hurtAirWallTimer = Math.floor(this.hurtAirWallTimer);
      this.animationTimer += 11 * FRAME_TIME;
    }
    this.velocity.x = 0;
  }

  updateStageConstraints(time, context, camera) {
    if (this.currentState.startsWith('KO_') || this.currentState === FighterState.SWEEP_FALL || this.currentState === FighterState.SWEEP_GROUNDED) {
      this.updateKnockbackConstraints(time, context, camera);
      return;
    }

    const width = FighterKnockoutWidth[this.constructor.name];
    const leftEdge = camera.position.x + width;
    const rightEdge = camera.position.x + context.canvas.width - width;
    if (this.currentState === FighterState.HURT_AIR || this.throwImpact) {
      this.updateKnockbackConstraints(time, context, camera);
    } else {
      const offset = this.position.x - camera.position.x;
      const x = this.opponent.throwImpact || camera.throwScroll ? offset : Math.floor(offset);
      this.position.x += Math.max(width, Math.min(context.canvas.width - width, x)) - x;
    }

    if (this.throwImpact || this.opponent.throwImpact || this.opponent.currentState === FighterState.SWEEP_FALL) return;

    if (this.hasCollidedWithOpponent()) {
      const pushOpponent = this.velocity.x !== 0 && [
        FighterState.IDLE, FighterState.CROUCH, ...JumpStates,
      ].includes(this.opponent.currentState);

      if (this.position.x <= this.opponent.position.x) {
        this.position.x = Math.max(this.opponent.position.x + this.opponent.boxes.push.x - (this.boxes.push.x + this.boxes.push.width), leftEdge);

        if (pushOpponent) {
          this.opponent.position.x += FIGHTER_PUSH_FRICTION * time.secondsPassed;
        }
      }

      if (this.position.x >= this.opponent.position.x) {
        this.position.x = Math.min(this.opponent.position.x + this.opponent.boxes.push.x + this.opponent.boxes.push.width + (this.boxes.push.width + this.boxes.push.x), rightEdge);

        if (pushOpponent) {
          this.opponent.position.x -= FIGHTER_PUSH_FRICTION * time.secondsPassed;
        }
      }
    }
  }

  handleAttackHit(time, attackStrength, hitLocation, hurtBy, { blocked, reaction, effect }) {
    this.hurtBy = hurtBy;

    if (blocked) {
      this.changeState(this.getBlockState(attackStrength), time);
      return;
    }

    if (reaction === FighterAttackReaction.KNOCKDOWN) {
      this.knockdown = true;
      this.direction = -this.opponent.direction;
      this.changeState(FighterState.KO_AIRBORNE, time);
      if (this.hurtBy === FighterHurtBy.PROJECTILE) {
        this.projectileFrame = 1;
        this.velocity = { x: -2 * FPS, y: -5 * FPS };
      }
    } else if (this.states[FighterState.HURT_AIR].validFrom.includes(this.currentState)
      && (!this.states[this.currentState].special || this.position.y < STAGE_FLOOR)) {
      this.changeState(FighterState.HURT_AIR, time);
    } else if (reaction === FighterAttackReaction.SWEEP) {
      this.changeState(FighterState.SWEEP_FALL, time);
    } else this.changeState(this.getHurtState(attackStrength, hitLocation), time);

    if (ENABLE_DEBUG) DEBUG.logHurt(this.opponent, attackStrength, hitLocation);

    if (effect && this.animations[effect]) {
      this.currentAnimation = effect;
      this.setAnimationFrame(0, time);
    }

    if ([FighterState.SWEEP_FALL, FighterState.KO_AIRBORNE].includes(this.currentState)) {
      this.animationTimer += FIGHTER_HURT_DELAY * FRAME_TIME;
    }
  }

  updateAnimation(time) {
    const animation = this.animations[this.currentAnimation];
    if (animation[this.animationFrame][1] <= FrameDelay.FREEZE || Math.round(time.previous) < Math.round(this.animationTimer)) return;
    this.setAnimationFrame(this.animationFrame + 1, { previous: this.animationTimer });
  }

  getHitSound(attackStrength, attackType) {
    return this.animationHitSounds[this.currentAnimation] ?? this.hitStrengthSounds[attackStrength][attackType];
  }

  getHurtStrength(state, blocked) {
    const { attackStrength, closeAttack, blockStrength, strength } = state;
    const hurtStrength = closeAttack?.animation === this.currentAnimation
      ? closeAttack.hurtStrength ?? attackStrength : attackStrength;

    return blocked ? blockStrength?.[strength] ?? hurtStrength : hurtStrength;
  }

  getHurtBoxCollision(hitBox) {
    let collision;
    let hitDepth = -1;

    for (const [location, hurtBox] of Object.entries(this.boxes.hurt)) {
      const [x, y, width, height] = hurtBox;
      if (width === 0 || height === 0) continue;

      const box = getActualBoxDimensions(this.position, this.direction, { x, y, width, height });
      if (!boxOverlap(hitBox, box)) continue;

      const depth = Math.min(hitBox.y + hitBox.height - box.y, box.y + box.height - hitBox.y);
      if (depth <= hitDepth) continue;

      collision = { location, box };
      hitDepth = depth;
    }

    return collision;
  }

  getAttackHitPosition(hitBox, hurtBox) {
    const hitPosition = {
      x: (hitBox.x + (hitBox.width  / 2) + hurtBox.x + (hurtBox.width  / 2)) / 2,
      y: (hitBox.y + (hitBox.height / 2) + hurtBox.y + (hurtBox.height / 2)) / 2,
    };

    hitPosition.x -= 4 - Math.random() * 8;
    hitPosition.y -= 4 - Math.random() * 8;

    return hitPosition;
  }

  updateAttackRecovery(time, source, state, blocked) {
    if (source === this || this.states[this.currentState] !== state) {
      this.animationTimer += (FIGHTER_HURT_DELAY - 1) * FRAME_TIME;
    } else if (state.projectile.closing) {
      source.endFlame(time, blocked);
      const closingFrame = this.animations[this.currentAnimation].length - 2;
      if (this.animationFrame < closingFrame) this.setAnimationFrame(closingFrame, time);
      this.animationTimer = source.endTime;
    } else if (!blocked) {
      this.specialHitTimer = time.previous + 16 * FRAME_TIME;
    }

    if (state.special && source === this) {
      const delay = blocked ? state.blockDelay ?? 18 : state.presses ? 28 : 37;
      this.specialHitTimer = time.previous + delay * FRAME_TIME;
    }
  }

  updateAttackBoxCollided(time, source = this) {
    const state = source === this ? this.states[this.currentState] : source.state;
    const { attackStrength, attackType } = state;
    if (!attackType || source.attackStruck) return;
    if (state.special && source === this && Math.round(time.previous) < Math.round(this.specialHitTimer)) return;
    if (source.boxes.hit.width === 0 || source.boxes.hit.height === 0) return;
    if (!HurtStateValidFrom.includes(this.opponent.currentState)) return;

    const hitBox = getActualBoxDimensions(source.position, source.direction, source.boxes.hit);
    const collision = this.opponent.getHurtBoxCollision(hitBox);
    if (!collision) return;

    if (!state.special) stopSound(this.attackStrengthSounds[attackStrength]);
    const blocked = this.opponent.canBlock(source.boxes.attack, state.special ? FighterHurtBox.BODY : collision.location);
    const hitSound = blocked ? this.blockSound : state.hitSound ?? this.getHitSound(attackStrength, attackType);
    if (hitSound) playSound(hitSound);

    const hitPosition = this.getAttackHitPosition(hitBox, collision.box);
    let attack;
    if (state.special) {
      const damage = this.specialHitTimer && state.followUp ? state.followUp : state.damage;
      attack = { special: true, damage: damage[state.strength], score: state.score, projectile: state.projectile };
    }
    this.onAttackHit(time, this.playerId, this.opponent.playerId, hitPosition, attackStrength, blocked, attack);

    const hurtBy = source === this ? FighterHurtBy.FIGHTER : FighterHurtBy.PROJECTILE;
    const hurtStrength = this.getHurtStrength(state, blocked);
    const reaction = state.knockdown || state.effect ? FighterAttackReaction.KNOCKDOWN : source.boxes.attack;
    this.opponent.handleAttackHit(time, hurtStrength, collision.location, hurtBy, { blocked, reaction, effect: state.effect });

    this.updateAttackRecovery(time, source, state, blocked);
    source.attackStruck = true;
  }

  updateHurtShake(time, delay) {
    this.updateSpecialMoves(time, true);
    control.resetAttackButtons(this.playerId);
    if (this.hurtShakeTimer === 0 || time.previous <= this.hurtShakeTimer) return;

    const shakeAmount = (delay - time.previous < (FIGHTER_HURT_DELAY * FRAME_TIME) / 2 ? 1 : 2);
    this.hurtShake = shakeAmount - this.hurtShake;
    this.hurtShakeTimer = time.previous + FRAME_TIME;
  }

  getSlideSpace(context, camera) {
    const width = FighterKnockoutWidth[this.constructor.name];
    const x = Math.floor(this.position.x - camera.position.x);
    return (this.direction === FighterDirection.RIGHT ? x : context.canvas.width - x) - width;
  }

  updateSlide(time, context, camera) {
    this.slideVelocity = 0;
    if (!this.slideTimer || !time.secondsPassed) return;

    const { attackStrength } = this.states[this.currentState];
    const { pushback } = FighterAttackBaseData[attackStrength];
    let space = this.getSlideSpace(context, camera);

    while (this.slideFrame < pushback.length && Math.round(time.previous) >= Math.round(this.slideTimer)) {
      const step = pushback[this.slideFrame];
      if (space <= 0) {
        if (this.hurtBy === FighterHurtBy.FIGHTER) this.opponent.position.x += step * this.direction;
      } else {
        this.slideVelocity -= Math.min(space, step) / time.secondsPassed;
        space -= step;
      }
      this.slideFrame += 1;
      this.slideTimer += this.slideDelay * FRAME_TIME;
    }
  }

  updateJumpVelocity(time) {
    this.velocity.y += this.gravity * time.secondsPassed;
    this.velocity.x -= Math.sign(this.initialVelocity.x[this.jumpState] ?? 0) * this.jumpAcceleration * time.secondsPassed;
  }

  updateProjectileFall(time, context, camera) {
    const frame = this.projectileFrame++;
    const start = FIGHTER_HURT_DELAY + 1;

    if (frame <= start) {
      this.controlHistory.pollControl(time, this.playerId, this.direction);
      control.resetAttackButtons(this.playerId);
      if (frame === 2) this.position.y -= 16;
      if (frame === start) this.updateKnockbackConstraints(time, context, camera);
      return;
    }

    if (frame < start + 60 && frame % 2) {
      this.animationTimer += FRAME_TIME;
      if (this.knockoutWallTimer) this.knockoutWallTimer += FRAME_TIME;
      return;
    }

    this.updateAnimation(time);
    this.handleKnockoutState(time, context, camera);
  }

  updatePosition(time) {
    if (this.currentState === FighterState.HURT_AIR && time.previous < this.hurtAirWallTimer) return;

    this.position.x += ((this.velocity.x + this.slideVelocity) * this.direction) * time.secondsPassed;
    this.position.y +=   this.velocity.y                                         * time.secondsPassed;
    if (this.currentState === FighterState.HURT_AIR) this.handleJumpState(time);
  }

  update(time, context, camera) {
    if (this.throwImpact) {
      this.handleThrowState(time, context, camera);
      control.resetAttackButtons(this.playerId);
      return;
    }

    if (this.projectileFrame) {
      this.updateProjectileFall(time, context, camera);
      return;
    }

    if (this.currentState.startsWith('KO_') || this.currentState === FighterState.SWEEP_FALL) {
      this.updateAnimation(time);
      this.states[this.currentState].update(time, context, camera);
      return;
    }

    if (this.currentState === FighterState.THROW || this.currentState === FighterState.THROWN) {
      this.controlHistory.pollControl(time, this.playerId, this.direction);
      this.states[this.currentState].update(time, context, camera);
      control.resetAttackButtons(this.playerId);
      return;
    }

    if (this.updateSpecialMoves(time)) {
      if (this.currentState === FighterState.THROW) this.updateThrownFrame(time, context, camera);
      control.resetAttackButtons(this.playerId);
      return;
    }

    if (this.states[this.currentState].special) {
      this.updateSpecialMove(time, context, camera);
      control.resetAttackButtons(this.playerId);
      return;
    }

    const startingJump = this.currentState === FighterState.JUMP_START || this.currentState === FighterState.WALL_JUMP;
    const jumping = JumpStates.includes(this.currentState) || JumpAttackStates.includes(this.currentState);

    if (startingJump) this.updateAnimation(time);

    this.states[this.currentState].update(time, context, camera);
    if (this.currentState === FighterState.THROW) {
      this.updateThrownFrame(time, context, camera);
      control.resetAttackButtons(this.playerId);
      return;
    }
    if (jumping && this.currentState !== FighterState.WALL_JUMP && this.currentState !== FighterState.JUMP_LAND) {
      this.updateJumpVelocity(time);
    }

    control.resetAttackButtons(this.playerId);
    this.updateSlide(time, context, camera);

    if (!startingJump) {
      this.updatePosition(time);
      if (jumping && this.position.y > STAGE_FLOOR && this.velocity.y > 0) {
        this.position.y = STAGE_FLOOR;
        this.changeState(FighterState.JUMP_LAND, time);
      }
      this.updateAnimation(time);
    }

    this.updateStageConstraints(time, context, camera);
  }

  draw(context, camera) {
    const [[[x, y, width, height], [originX, originY]]] = this.frames.get(this.getFrameKey());
    const falling = this.throwImpact || this.projectileFrame || this.currentState === FighterState.SWEEP_FALL;

    context.scale(this.direction, 1);
    context.drawImage(
      this.image,
      x,
      y,
      width,
      height,
      Math.floor( this.position.x - this.hurtShake - camera.position.x) * this.direction - originX,
      (falling ? Math.ceil(this.position.y) : Math.floor(this.position.y)) - camera.position.y - originY,
      width,
      height,
    );
    context.setTransform(1, 0, 0, 1, 0, 0);

    if (ENABLE_DEBUG) DEBUG.drawCollisionInfo(this, context, camera);
  }
}
