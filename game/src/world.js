export const ROUTE_LANES = [262, 405, 548];
export const ROUTE_LENGTH = 520;

function seededRandom(seed) {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function newWorld(seed = 17) {
  return {
    mode: 'title', seed, random: seededRandom(seed), elapsed: 0, distance: 0, score: 0,
    lives: 3, lane: 1, farmerGap: 164, dash: 0, dashWait: 0, shield: 0, decoy: 0,
    boost: 0, flash: 0, message: 'THE FARMER IS RIGHT BEHIND YOU!', messageTime: 3,
    hazards: [], pickups: [], spawnClock: 1, pickupClock: 3, stage: 'FARMYARD', ended: false,
  };
}

function previewWorld(kind) {
  const world = newWorld(2718);
  if (kind === 'start') return world;
  world.mode = kind === 'escape' ? 'finished' : 'running';
  world.elapsed = kind === 'chase' ? 18 : kind === 'power' ? 33 : 61;
  world.distance = kind === 'chase' ? 164 : kind === 'power' ? 336 : ROUTE_LENGTH;
  world.score = kind === 'chase' ? 860 : kind === 'power' ? 2130 : 4280;
  world.lane = kind === 'chase' ? 1 : 0;
  world.farmerGap = kind === 'chase' ? 92 : kind === 'power' ? 126 : 196;
  world.stage = kind === 'power' || kind === 'escape' ? 'PANTRY' : 'FARMYARD';
  world.message = kind === 'power' ? 'FEATHER SHIELD! ONE FREE BUMP.' : 'THE FARMER IS CLOSING IN!';
  world.messageTime = 8;
  world.hazards = kind === 'chase'
    ? [{ kind: 'hay', lane: 1, x: 575, passed: false }, { kind: 'knife', lane: 0, x: 895, passed: false }]
    : [{ kind: 'oven', lane: 1, x: 690, passed: false }, { kind: 'knife', lane: 2, x: 935, passed: false }];
  world.pickups = kind === 'power'
    ? [{ kind: 'feather', lane: 0, x: 382, taken: false }, { kind: 'corn', lane: 1, x: 775, taken: false }]
    : [{ kind: 'corn', lane: 2, x: 740, taken: false }];
  if (kind === 'power') { world.lives = 2; world.shield = 4.2; world.boost = 2.6; }
  if (kind === 'escape') { world.lives = 2; world.ended = true; world.won = true; }
  return world;
}

export function createWorld(preview = '') {
  return preview ? previewWorld(preview) : newWorld(2718);
}

export function startRun(world) {
  const next = newWorld(world.seed);
  next.mode = 'running';
  next.message = 'THREE LANES. ONE VERY LUCKY BIRD.';
  next.messageTime = 2.8;
  return next;
}

export function changeLane(world, direction) {
  if (world.mode !== 'running') return;
  world.lane = Math.max(0, Math.min(2, world.lane + direction));
}

export function chooseLane(world, lane) {
  if (world.mode === 'running' && lane >= 0 && lane <= 2) world.lane = lane;
}

export function dashNow(world) {
  if (world.mode !== 'running' || world.dashWait > 0) return false;
  world.dash = 0.72;
  world.dashWait = 3.3;
  world.message = 'WING-POWER DASH!';
  world.messageTime = 0.9;
  return true;
}

function addHazard(world) {
  const draw = world.random();
  const kitchen = world.distance > ROUTE_LENGTH * 0.53;
  const kind = kitchen ? (draw < 0.53 ? 'oven' : 'knife') : (draw < 0.48 ? 'hay' : draw < 0.72 ? 'knife' : 'crate');
  const lane = Math.floor(world.random() * 3);
  world.hazards.push({ kind, lane, x: 1250, passed: false });
}

function addPickup(world) {
  const draw = world.random();
  const kind = draw < 0.51 ? 'corn' : draw < 0.78 ? 'feather' : 'pie';
  world.pickups.push({ kind, lane: Math.floor(world.random() * 3), x: 1260, taken: false });
}

function collectPickup(world, pickup) {
  pickup.taken = true;
  if (pickup.kind === 'corn') {
    world.score += 250;
    world.boost = 2.8;
    world.message = 'SWEET CORN! SPEED BOOST +250';
  } else if (pickup.kind === 'feather') {
    world.score += 150;
    world.shield = 5.5;
    world.message = 'LUCKY FEATHER! ONE FREE BUMP +150';
  } else {
    world.score += 100;
    world.decoy = 4.2;
    world.farmerGap = Math.min(220, world.farmerGap + 54);
    world.message = 'PUMPKIN PIE DECOY! FARMER DISTRACTED';
  }
  world.messageTime = 2.3;
}

function hitHazard(world, hazard) {
  hazard.passed = true;
  if (world.dash > 0) {
    world.score += 100;
    world.message = 'CLEAN DASH! YOU SLIPPED RIGHT THROUGH.';
    world.messageTime = 1.6;
    return;
  }
  if (world.shield > 0) {
    world.shield = 0;
    world.flash = 0.5;
    world.message = 'FEATHER SHIELD SAVED YOU!';
    world.messageTime = 1.8;
    return;
  }
  world.lives -= 1;
  world.farmerGap -= 43;
  world.flash = 0.55;
  world.message = hazard.kind === 'knife' ? 'WHOOSH! THAT CARVING KNIFE WAS CLOSE!' : 'BONK! FARMER IS CLOSER!';
  world.messageTime = 2.0;
  if (world.lives <= 0) {
    world.mode = 'finished';
    world.ended = true;
    world.won = false;
    world.message = 'THE FARMER CAUGHT UP!';
  }
}

export function updateWorld(world, seconds) {
  if (world.mode !== 'running') return;
  const dt = Math.min(seconds, 0.04);
  world.elapsed += dt;
  world.dash = Math.max(0, world.dash - dt);
  world.dashWait = Math.max(0, world.dashWait - dt);
  world.shield = Math.max(0, world.shield - dt);
  world.decoy = Math.max(0, world.decoy - dt);
  world.boost = Math.max(0, world.boost - dt);
  world.flash = Math.max(0, world.flash - dt);
  world.messageTime = Math.max(0, world.messageTime - dt);

  const kitchen = world.distance >= ROUTE_LENGTH * 0.53;
  world.stage = kitchen ? 'PANTRY' : 'FARMYARD';
  const pace = 8.15 + world.distance / 108 + (kitchen ? 1.7 : 0) + (world.boost > 0 ? 3.2 : 0);
  world.distance = Math.min(ROUTE_LENGTH, world.distance + pace * dt);
  world.score += Math.round(dt * 24);
  world.farmerGap = Math.max(43, Math.min(220, world.farmerGap + dt * (world.decoy > 0 ? 8 : -2.1)));

  world.spawnClock -= dt;
  if (world.spawnClock <= 0) {
    addHazard(world);
    world.spawnClock = Math.max(0.76, 1.52 - world.distance / 900) + world.random() * 0.5;
  }
  world.pickupClock -= dt;
  if (world.pickupClock <= 0) {
    addPickup(world);
    world.pickupClock = 3.8 + world.random() * 2.0;
  }

  const speed = (world.dash > 0 ? 590 : 290 + world.distance * 0.18 + (kitchen ? 48 : 0));
  for (const hazard of world.hazards) {
    hazard.x -= speed * dt;
    if (!hazard.passed && hazard.lane === world.lane && hazard.x < 344 && hazard.x > 246) hitHazard(world, hazard);
  }
  for (const pickup of world.pickups) {
    pickup.x -= speed * dt;
    if (!pickup.taken && pickup.lane === world.lane && pickup.x < 364 && pickup.x > 238) collectPickup(world, pickup);
  }
  world.hazards = world.hazards.filter((hazard) => hazard.x > -130 && !hazard.passed);
  world.pickups = world.pickups.filter((pickup) => pickup.x > -100 && !pickup.taken);

  if (world.farmerGap < 48 && world.dash <= 0) {
    world.mode = 'finished';
    world.ended = true;
    world.won = false;
    world.message = 'THE FARMER CORNERED YOU!';
  }
  if (world.distance >= ROUTE_LENGTH) {
    world.distance = ROUTE_LENGTH;
    world.mode = 'finished';
    world.ended = true;
    world.won = true;
    world.score += world.lives * 350;
    world.message = 'THE BARN DOOR IS OPEN!';
  }
}
