import { ROUTE_LANES, ROUTE_LENGTH } from './world.js';

const INK = '#25332e';
const PAPER = '#fff7e6';
const GOLD = '#f6bd53';

function rounded(ctx, x, y, width, height, radius, fill, stroke = '') {
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, radius);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); }
}

function label(ctx, text, x, y, size, color = INK, weight = 700, align = 'left') {
  ctx.font = `${weight} ${size}px "Trebuchet MS", Arial, sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
}

function drawCloud(ctx, x, y, scale = 1) {
  ctx.fillStyle = '#fff9e9';
  ctx.beginPath();
  ctx.ellipse(x, y, 33 * scale, 13 * scale, 0, 0, Math.PI * 2);
  ctx.ellipse(x - 15 * scale, y - 7 * scale, 15 * scale, 13 * scale, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 5 * scale, y - 12 * scale, 19 * scale, 17 * scale, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 22 * scale, y - 4 * scale, 15 * scale, 11 * scale, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawBarn(ctx, x, y, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#a64f37';
  ctx.beginPath(); ctx.moveTo(0, 54); ctx.lineTo(91, 0); ctx.lineTo(182, 54); ctx.lineTo(171, 64); ctx.lineTo(171, 146); ctx.lineTo(10, 146); ctx.lineTo(10, 64); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e2a45d'; ctx.fillRect(30, 73, 122, 73);
  ctx.strokeStyle = '#9b5638'; ctx.lineWidth = 7;
  ctx.strokeRect(49, 91, 84, 55);
  ctx.beginPath(); ctx.moveTo(91, 91); ctx.lineTo(91, 146); ctx.moveTo(49, 91); ctx.lineTo(91, 120); ctx.lineTo(133, 91); ctx.stroke();
  ctx.fillStyle = '#fbedd1'; ctx.fillRect(75, 19, 32, 22);
  ctx.restore();
}

function drawField(ctx, world, time) {
  const kitchen = world.stage === 'PANTRY' || world.distance > ROUTE_LENGTH * 0.53;
  ctx.fillStyle = kitchen ? '#d9c6a0' : '#f7dc99';
  ctx.fillRect(0, 118, 1200, 532);
  if (!kitchen) {
    ctx.fillStyle = '#d9b76b'; ctx.fillRect(0, 118, 1200, 164);
    ctx.fillStyle = '#acc17a';
    ctx.beginPath(); ctx.moveTo(0, 255); ctx.quadraticCurveTo(235, 174, 480, 257); ctx.quadraticCurveTo(750, 173, 1200, 249); ctx.lineTo(1200, 330); ctx.lineTo(0, 330); ctx.fill();
    ctx.fillStyle = '#77965a';
    ctx.beginPath(); ctx.moveTo(0, 261); ctx.quadraticCurveTo(300, 216, 600, 270); ctx.quadraticCurveTo(930, 211, 1200, 265); ctx.lineTo(1200, 340); ctx.lineTo(0, 340); ctx.fill();
    drawBarn(ctx, 842, 143, 0.68);
    drawCloud(ctx, 176, 172, 0.85);
    drawCloud(ctx, 604, 145, 0.62);
    ctx.fillStyle = '#53784c';
    for (let i = 0; i < 16; i++) {
      const x = i * 83 - ((world.distance * 3) % 83);
      const y = 230 + (i % 3) * 14;
      ctx.beginPath(); ctx.arc(x, y, 15 + i % 2 * 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#896441'; ctx.fillRect(x - 3, y + 12, 6, 18); ctx.fillStyle = '#53784c';
    }
  } else {
    ctx.fillStyle = '#eadcc2'; ctx.fillRect(0, 118, 1200, 150);
    for (let row = 0; row < 4; row++) for (let col = 0; col < 13; col++) {
      ctx.fillStyle = (row + col) % 2 ? '#d5c39f' : '#e4d2ae';
      ctx.fillRect(col * 98 + (row % 2) * 49, 123 + row * 34, 95, 31);
    }
    rounded(ctx, 71, 148, 192, 105, 12, '#577f79', '#faf0dc');
    ctx.fillStyle = '#c0d5be'; ctx.fillRect(83, 160, 168, 80);
    ctx.strokeStyle = '#f6e2bd'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(166, 160); ctx.lineTo(166, 241); ctx.moveTo(83, 200); ctx.lineTo(251, 200); ctx.stroke();
    ctx.fillStyle = '#e6a552'; ctx.fillRect(841, 187, 238, 22);
    ctx.fillStyle = '#a25e42'; ctx.fillRect(854, 208, 208, 56);
    ctx.fillStyle = '#8d4836'; ctx.fillRect(884, 158, 147, 73);
    rounded(ctx, 900, 169, 115, 48, 7, '#384440', '#f2bd63');
    ctx.fillStyle = '#f4a14d'; ctx.beginPath(); ctx.ellipse(958, 204, 32, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#78805e'; ctx.fillRect(1073, 148, 17, 108);
    ctx.fillStyle = '#d58a4c'; ctx.fillRect(1069, 143, 25, 12);
    rounded(ctx, 40, 215, 147, 32, 9, '#be8550');
  }

  for (let lane = 0; lane < 3; lane++) {
    const y = ROUTE_LANES[lane];
    const laneFill = kitchen ? (lane === 1 ? '#746854' : '#85765f') : (lane === 1 ? '#c78b4b' : '#d59d56');
    ctx.fillStyle = laneFill;
    ctx.fillRect(0, y - 53, 1200, 112);
    ctx.fillStyle = kitchen ? '#a69471' : '#edc57b';
    ctx.fillRect(0, y - 53, 1200, 6);
    ctx.fillRect(0, y + 53, 1200, 6);
    ctx.setLineDash([24, 28]);
    ctx.strokeStyle = kitchen ? '#c4b494' : '#f1ce8b';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-((world.distance * 7 + time * 22) % 52), y); ctx.lineTo(1200, y); ctx.stroke();
    ctx.setLineDash([]);
    if (!kitchen) {
      for (let i = 0; i < 9; i++) {
        const x = (i * 151 - (world.distance * 15 + time * 12) % 151 + 1400) % 1300 - 40;
        ctx.fillStyle = i % 2 ? '#6b8347' : '#768d4b';
        ctx.beginPath(); ctx.ellipse(x, y + (i % 2 ? 43 : -42), 17, 8, -0.45, 0, Math.PI * 2); ctx.fill();
      }
    }
  }

  if (!kitchen) {
    ctx.fillStyle = '#887049';
    for (let i = 0; i < 14; i++) {
      const x = (i * 97 - world.distance * 23 + 1600) % 1250;
      ctx.fillRect(x, 615, 5, 31);
    }
    ctx.strokeStyle = '#f0d29d'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, 619); ctx.lineTo(1200, 619); ctx.moveTo(0, 641); ctx.lineTo(1200, 641); ctx.stroke();
  } else {
    for (let i = 0; i < 11; i++) {
      ctx.fillStyle = i % 2 ? '#ede0c3' : '#ddceb0';
      ctx.beginPath(); ctx.ellipse(i * 119 + 40, 635, 5, 3, 0, 0, Math.PI * 2); ctx.fill();
    }
  }
}

function drawHeader(ctx, world) {
  ctx.fillStyle = '#203b35'; ctx.fillRect(0, 0, 1200, 118);
  ctx.fillStyle = '#f6bd53'; ctx.beginPath(); ctx.arc(58, 56, 31, 0, Math.PI * 2); ctx.fill();
  label(ctx, '✦', 58, 56, 32, '#724b30', 800, 'center');
  label(ctx, 'THE GREAT', 105, 40, 19, '#f9d182', 800);
  label(ctx, 'GOBBLE GETAWAY', 105, 70, 30, PAPER, 900);
  label(ctx, 'THANKSGIVING ESCAPE PLAN  •  NO TURKEY LEFT BEHIND', 106, 98, 12, '#c4d0b8', 700);

  if (world.mode === 'running' || world.mode === 'finished') {
    rounded(ctx, 657, 23, 142, 69, 14, '#2d5148', '#527269');
    label(ctx, 'SCORE', 676, 43, 12, '#cad7c6');
    label(ctx, String(world.score).padStart(5, '0'), 676, 69, 24, PAPER, 900);
    rounded(ctx, 813, 23, 140, 69, 14, '#2d5148', '#527269');
    label(ctx, 'DISTANCE', 831, 43, 12, '#cad7c6');
    label(ctx, `${Math.floor(world.distance)} m`, 831, 69, 23, PAPER, 900);
    rounded(ctx, 968, 23, 192, 69, 14, '#2d5148', '#527269');
    label(ctx, 'GETAWAY CHANCES', 987, 43, 12, '#cad7c6');
    for (let i = 0; i < 3; i++) drawHeart(ctx, 1001 + i * 39, 70, i < world.lives);
  } else {
    rounded(ctx, 918, 32, 242, 48, 22, '#2d5148', '#527269');
    label(ctx, 'A THREE-LANE TURKEY RUN', 1039, 56, 14, '#f9d182', 800, 'center');
  }
}

function drawHeart(ctx, x, y, alive) {
  ctx.save(); ctx.translate(x, y); ctx.scale(0.72, 0.72);
  ctx.fillStyle = alive ? '#f27457' : '#718078';
  ctx.beginPath(); ctx.moveTo(0, 12); ctx.bezierCurveTo(-5, 8, -19, 0, -16, -9); ctx.bezierCurveTo(-14, -19, -2, -19, 0, -9); ctx.bezierCurveTo(3, -19, 15, -19, 17, -9); ctx.bezierCurveTo(19, 0, 5, 9, 0, 12); ctx.fill();
  if (alive) { ctx.fillStyle = '#ffc1a1'; ctx.beginPath(); ctx.arc(-6, -9, 3, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
}

function drawTurkey(ctx, x, y, time, world) {
  ctx.save(); ctx.translate(x, y); ctx.scale(1 + (world.dash > 0 ? 0.12 : 0), 1);
  ctx.fillStyle = '#80503a';
  for (let i = 0; i < 5; i++) {
    const angle = -2.75 + i * 0.34;
    ctx.save(); ctx.rotate(angle);
    ctx.fillStyle = ['#c95d45', '#e99545', '#e9c35b', '#a9aa67', '#ca7147'][i];
    ctx.beginPath(); ctx.ellipse(-34, -9, 18, 40, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f7dd9f'; ctx.beginPath(); ctx.ellipse(-34, -9, 5, 25, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = '#68412f'; ctx.beginPath(); ctx.ellipse(0, 10 + Math.sin(time * 11) * 2, 39, 31, -0.08, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#a96742'; ctx.beginPath(); ctx.ellipse(9, 12 + Math.sin(time * 11) * 2, 29, 23, -0.08, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e0a15a'; ctx.beginPath(); ctx.ellipse(13, 16, 18, 12, -0.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f4d9a3'; ctx.beginPath(); ctx.ellipse(20, -18, 13, 20, 0.35, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#80503a'; ctx.beginPath(); ctx.ellipse(21, -39, 19, 19, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#a96742'; ctx.beginPath(); ctx.arc(26, -42, 15, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff6df'; ctx.beginPath(); ctx.arc(31, -46, 7, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(33, -46, 3.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f5bd54'; ctx.beginPath(); ctx.moveTo(39, -41); ctx.lineTo(57, -36); ctx.lineTo(39, -31); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#cf5546'; ctx.beginPath(); ctx.ellipse(25, -30, 5, 9, -0.2, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#e98f45'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-8, 37); ctx.lineTo(-8, 48); ctx.lineTo(-17, 51); ctx.moveTo(12, 37); ctx.lineTo(12, 47); ctx.lineTo(4, 50); ctx.stroke();
  ctx.strokeStyle = '#f0cf82'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(12, -3); ctx.lineTo(25, 0); ctx.stroke();
  ctx.strokeStyle = '#e7ba68'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(19, -4); ctx.lineTo(25, -1); ctx.moveTo(20, 0); ctx.lineTo(26, 3); ctx.stroke();
  if (world.shield > 0) {
    ctx.strokeStyle = '#a6e4d4'; ctx.lineWidth = 4; ctx.globalAlpha = 0.76;
    ctx.beginPath(); ctx.ellipse(3, 2, 64, 62, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#a6e4d4'; ctx.globalAlpha = 0.14;
    ctx.beginPath(); ctx.ellipse(3, 2, 61, 60, 0, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}

function drawFarmer(ctx, x, y, time, close) {
  ctx.save(); ctx.translate(x, y); ctx.scale(close ? 1.04 : 0.92, 0.95);
  const swing = Math.sin(time * 9) * 5;
  ctx.fillStyle = '#2d4039'; ctx.beginPath(); ctx.ellipse(0, 39, 34, 10, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#42685d'; ctx.beginPath(); ctx.roundRect(-22, -1, 44, 49, 12); ctx.fill();
  ctx.fillStyle = '#b75f43'; ctx.beginPath(); ctx.arc(1, -23, 22, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#79503a'; ctx.beginPath(); ctx.ellipse(1, -17, 20, 14, 0, 0, Math.PI); ctx.fill();
  ctx.fillStyle = '#f3d4a1'; ctx.beginPath(); ctx.arc(8, -29, 2.6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#47382d'; ctx.beginPath(); ctx.ellipse(0, -48, 30, 7, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ca9153'; ctx.beginPath(); ctx.ellipse(0, -53, 18, 12, 0, Math.PI, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#eab565'; ctx.beginPath(); ctx.ellipse(0, -51, 16, 8, 0, Math.PI, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#ca9153'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-18, 9); ctx.lineTo(-31, 27 + swing); ctx.moveTo(18, 8); ctx.lineTo(28, 24 - swing); ctx.stroke();
  ctx.fillStyle = '#536950'; ctx.fillRect(-18, 43, 15, 8); ctx.fillRect(5, 43, 17, 8);
  ctx.strokeStyle = '#e4d3a0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-8, 4); ctx.lineTo(-4, 39); ctx.moveTo(9, 4); ctx.lineTo(5, 39); ctx.stroke();
  if (close) {
    ctx.strokeStyle = '#777266'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(33, 19); ctx.lineTo(41, -35); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(31, -34); ctx.lineTo(52, -34); ctx.moveTo(41, -35); ctx.lineTo(54, -48); ctx.moveTo(41, -35); ctx.lineTo(55, -21); ctx.stroke();
  }
  ctx.restore();
}

function drawHay(ctx, x, y) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = '#ae733b'; ctx.beginPath(); ctx.ellipse(0, 12, 40, 31, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#dca653'; ctx.beginPath(); ctx.ellipse(-5, 7, 37, 27, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#f3d087'; ctx.lineWidth = 4;
  for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.ellipse(-5, 7, 30 - Math.abs(i) * 4, 22 - Math.abs(i) * 3, i * 0.22, -1.2, 1.3); ctx.stroke(); }
  ctx.restore();
}

function drawOven(ctx, x, y) {
  ctx.save(); ctx.translate(x, y);
  rounded(ctx, -38, -43, 76, 90, 12, '#9d5840', '#603b32');
  rounded(ctx, -27, -29, 54, 43, 7, '#313d38', '#f6c168');
  ctx.fillStyle = '#f18c45'; ctx.beginPath(); ctx.ellipse(0, 10, 20, 7, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f6c168'; ctx.beginPath(); ctx.arc(-19, -35, 3, 0, Math.PI * 2); ctx.arc(-8, -35, 3, 0, Math.PI * 2); ctx.arc(3, -35, 3, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#60443a'; ctx.fillRect(-29, 24, 58, 8);
  ctx.fillStyle = '#eac78d'; ctx.fillRect(-24, 34, 12, 8); ctx.fillRect(12, 34, 12, 8);
  ctx.restore();
}

function drawKnife(ctx, x, y, time) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(time * 3) * 0.12);
  ctx.fillStyle = '#d7e0d7'; ctx.beginPath(); ctx.moveTo(-8, -9); ctx.lineTo(45, -27); ctx.lineTo(22, 0); ctx.lineTo(-8, 4); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#fff8e8'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-1, -7); ctx.lineTo(35, -21); ctx.stroke();
  rounded(ctx, -34, -9, 30, 17, 7, '#8d4a37');
  ctx.fillStyle = '#d58b58'; ctx.beginPath(); ctx.arc(-24, -1, 2, 0, Math.PI * 2); ctx.arc(-14, -1, 2, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawCrate(ctx, x, y) {
  ctx.save(); ctx.translate(x, y);
  rounded(ctx, -33, -33, 66, 66, 8, '#99613f', '#694532');
  ctx.strokeStyle = '#d2a06a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-23, -21); ctx.lineTo(23, 21); ctx.moveTo(23, -21); ctx.lineTo(-23, 21); ctx.stroke();
  ctx.restore();
}

function drawPickup(ctx, pickup, time) {
  const y = ROUTE_LANES[pickup.lane] + Math.sin(time * 4 + pickup.x) * 5;
  ctx.save(); ctx.translate(pickup.x, y - 38);
  ctx.fillStyle = '#fff8e3'; ctx.globalAlpha = 0.9;
  ctx.beginPath(); ctx.ellipse(0, 0, 33, 31, 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  if (pickup.kind === 'corn') {
    ctx.fillStyle = '#e8b94d'; ctx.beginPath(); ctx.ellipse(0, 0, 9, 21, -0.25, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#f5d980'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-3, -12); ctx.lineTo(-3, 12); ctx.moveTo(2, -13); ctx.lineTo(2, 12); ctx.stroke();
    ctx.fillStyle = '#65834d'; ctx.beginPath(); ctx.moveTo(-7, 10); ctx.quadraticCurveTo(-27, 5, -18, 21); ctx.quadraticCurveTo(-8, 19, -6, 11); ctx.fill();
  } else if (pickup.kind === 'feather') {
    ctx.fillStyle = '#8fbc98'; ctx.beginPath(); ctx.ellipse(0, 0, 10, 21, -0.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#eff1c8'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(8, 15); ctx.quadraticCurveTo(0, 0, -6, -14); ctx.moveTo(2, 4); ctx.lineTo(-6, 0); ctx.moveTo(5, 9); ctx.lineTo(-3, 4); ctx.stroke();
  } else {
    ctx.fillStyle = '#f2c86e'; ctx.beginPath(); ctx.arc(0, 3, 16, Math.PI, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#d76c42'; ctx.beginPath(); ctx.arc(0, -3, 12, Math.PI, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#79925c'; ctx.beginPath(); ctx.ellipse(0, -17, 5, 3, -0.5, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

function drawWorldObjects(ctx, world, time) {
  for (const pickup of world.pickups) if (!pickup.taken) drawPickup(ctx, pickup, time);
  for (const hazard of world.hazards) {
    if (hazard.passed) continue;
    const y = ROUTE_LANES[hazard.lane];
    if (hazard.kind === 'hay') drawHay(ctx, hazard.x, y - 3);
    else if (hazard.kind === 'oven') drawOven(ctx, hazard.x, y - 1);
    else if (hazard.kind === 'knife') drawKnife(ctx, hazard.x, y - 2, time);
    else drawCrate(ctx, hazard.x, y);
  }
}

function drawPursuit(ctx, world, time) {
  const playerY = ROUTE_LANES[world.lane];
  const farmerX = Math.max(72, 229 - (220 - world.farmerGap) * 0.7);
  const farmerLane = world.decoy > 0 ? (world.lane + 2) % 3 : world.lane;
  drawFarmer(ctx, farmerX, ROUTE_LANES[farmerLane] - 10, time, world.farmerGap < 95);
  if (world.farmerGap < 115 && world.mode === 'running') {
    rounded(ctx, 78, 137, 190, 17, 8, '#45544b');
    rounded(ctx, 80, 139, Math.max(18, (220 - world.farmerGap) * 0.83), 13, 6, '#ed7952');
    label(ctx, 'FARMER CLOSE!', 81, 129, 12, '#fff4dc', 800);
  }
  drawTurkey(ctx, 302, playerY, time, world);
}

function drawStageBadge(ctx, world) {
  const isKitchen = world.stage === 'PANTRY' || world.distance > ROUTE_LENGTH * 0.53;
  rounded(ctx, 1041, 129, 119, 34, 17, isKitchen ? '#a5533d' : '#58724c');
  label(ctx, isKitchen ? 'PANTRY!' : 'FARMYARD', 1100, 146, 13, '#fff3d9', 900, 'center');
}

function drawMessage(ctx, world) {
  if (world.messageTime <= 0 || world.mode !== 'running') return;
  rounded(ctx, 366, 132, 469, 39, 18, '#203b35e8');
  label(ctx, world.message, 600, 152, 14, '#fff4dc', 800, 'center');
}

function drawControls(ctx, world) {
  ctx.fillStyle = '#f8f0dc'; ctx.fillRect(0, 650, 1200, 110);
  ctx.strokeStyle = '#dfcfaa'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 650); ctx.lineTo(1200, 650); ctx.stroke();
  label(ctx, 'DODGE THE DINNER PLANS', 39, 682, 15, '#62704e', 900);
  const keys = [
    ['↑  ↓', 'SWITCH LANES'], ['SHIFT', 'WING DASH'], ['CLICK A LANE', 'MOUSE CONTROL'],
  ];
  for (let i = 0; i < keys.length; i++) {
    const x = 365 + i * 248;
    rounded(ctx, x, 665, 88, 38, 10, '#fffaf0', '#d8c9a6');
    label(ctx, keys[i][0], x + 44, 684, i === 2 ? 12 : 15, '#34453c', 900, 'center');
    label(ctx, keys[i][1], x + 105, 684, 11, '#7b7b62', 800);
  }
  const power = world.shield > 0 ? `FEATHER SHIELD ${Math.ceil(world.shield)}s` : world.boost > 0 ? `CORN BOOST ${Math.ceil(world.boost)}s` : world.decoy > 0 ? `PIE DECOY ${Math.ceil(world.decoy)}s` : '';
  if (power) {
    rounded(ctx, 923, 716, 238, 27, 13, '#e7f0d9');
    label(ctx, power, 1042, 730, 12, '#436448', 900, 'center');
  } else if (world.mode === 'running') {
    const ready = world.dashWait <= 0;
    label(ctx, ready ? 'DASH READY' : `DASH ${world.dashWait.toFixed(1)}s`, 1043, 730, 12, ready ? '#5c7950' : '#a56a47', 800, 'center');
  } else {
    label(ctx, 'GOBBLE FAST. STAY UNROASTED.', 1043, 730, 12, '#5c7950', 800, 'center');
  }
}

function drawProgress(ctx, world) {
  const x = 419; const y = 616; const width = 365;
  rounded(ctx, x, y, width, 12, 6, '#53604d');
  rounded(ctx, x + 2, y + 2, Math.max(0, (width - 4) * world.distance / ROUTE_LENGTH), 8, 4, '#f7c65f');
  label(ctx, 'COOP', x - 34, y + 6, 10, '#fff4dd', 800, 'right');
  label(ctx, 'FREEDOM', x + width + 36, y + 6, 10, '#fff4dd', 800);
}

function drawTitle(ctx, time) {
  rounded(ctx, 393, 176, 655, 352, 24, '#fff5df', '#c98c4b');
  rounded(ctx, 413, 195, 615, 51, 16, '#f1d9a9');
  label(ctx, 'A THANKSGIVING ARCADE ADVENTURE', 720, 221, 15, '#70553b', 900, 'center');
  label(ctx, 'THE GREAT', 720, 289, 33, '#314c3d', 900, 'center');
  label(ctx, 'GOBBLE GETAWAY', 720, 339, 43, '#a84e3c', 900, 'center');
  label(ctx, 'One brave bird. Three lanes. Absolutely no gravy.', 720, 382, 17, '#5f604e', 700, 'center');
  rounded(ctx, 530, 410, 380, 62, 18, '#e4754d', '#be583d');
  label(ctx, 'PRESS ENTER OR CLICK TO ESCAPE', 720, 441, 17, '#fff9e9', 900, 'center');
  label(ctx, '↑ ↓ / W S  SWITCH LANES     •     SHIFT  WING DASH', 720, 496, 13, '#59624b', 800, 'center');
  if (Math.floor(time * 2) % 2 === 0) {
    ctx.fillStyle = '#e8b44f'; ctx.beginPath(); ctx.arc(1000, 193, 8, 0, Math.PI * 2); ctx.fill();
  }
}

function drawFinish(ctx, world) {
  rounded(ctx, 397, 177, 647, 352, 24, '#fff5df', world.won ? '#72916b' : '#c67a55');
  rounded(ctx, 417, 196, 607, 47, 16, world.won ? '#dfe9cb' : '#f4d5b7');
  label(ctx, world.won ? 'THE COOP DOOR SWINGS WIDE OPEN!' : 'ONE FARMER. ONE VERY FAST TURKEY.', 720, 220, 15, world.won ? '#496342' : '#89513b', 900, 'center');
  label(ctx, world.won ? 'YOU MADE IT!' : 'CAUGHT!', 720, 294, 45, world.won ? '#4e774b' : '#ad4d3a', 900, 'center');
  label(ctx, world.won ? 'The feast is saved. The bird is free.' : 'The oven wins this round. Run it back!', 720, 342, 19, '#5d604c', 700, 'center');
  rounded(ctx, 532, 371, 376, 54, 15, '#e9d8b8');
  label(ctx, `FINAL SCORE     ${String(world.score).padStart(5, '0')}`, 720, 398, 21, '#31483d', 900, 'center');
  rounded(ctx, 558, 448, 324, 55, 16, world.won ? '#5f835b' : '#e4754d');
  label(ctx, 'PRESS ENTER TO RUN AGAIN', 720, 476, 17, '#fff9e9', 900, 'center');
}

export function paintGame(ctx, world, time) {
  ctx.clearRect(0, 0, 1200, 760);
  drawHeader(ctx, world);
  drawField(ctx, world, time);
  drawStageBadge(ctx, world);
  drawWorldObjects(ctx, world, time);
  drawPursuit(ctx, world, time);
  drawProgress(ctx, world);
  drawMessage(ctx, world);
  drawControls(ctx, world);
  if (world.mode === 'title') drawTitle(ctx, time);
  if (world.mode === 'finished') drawFinish(ctx, world);
  if (world.flash > 0) {
    ctx.fillStyle = `rgba(255, 242, 217, ${world.flash * 0.25})`;
    ctx.fillRect(0, 118, 1200, 532);
  }
}
