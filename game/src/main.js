import { changeLane, chooseLane, createWorld, dashNow, startRun, updateWorld } from './world.js';
import { cueForMessage, playCue, wakeAudio } from './audio.js';
import { paintGame } from './paint.js';

const canvas = document.querySelector('#game');
const live = document.querySelector('#live');
const context = canvas.getContext('2d', { alpha: false });
const query = new URLSearchParams(location.search);
const preview = query.get('shot') || '';
const previewMode = ['start', 'chase', 'power', 'escape'].includes(preview);
let world = createWorld(previewMode ? preview : '');
let previous = 0;
let lastAnnouncement = '';

function fitCanvas() {
  const bounds = canvas.getBoundingClientRect();
  const ratio = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
  canvas.width = Math.round(bounds.width * ratio);
  canvas.height = Math.round(bounds.height * ratio);
  context.setTransform(canvas.width / 1200, 0, 0, canvas.height / 760, 0, 0);
  context.imageSmoothingEnabled = true;
}

function beginAgain() {
  wakeAudio();
  world = startRun(world);
  lastAnnouncement = '';
}

function tapDash() {
  if (dashNow(world)) announce(world.message);
}

function announce(text) {
  if (text && text !== lastAnnouncement) {
    live.textContent = text;
    lastAnnouncement = text;
    if (!previewMode) playCue(cueForMessage(text, world.mode));
  }
}

function laneAtPointer(event) {
  const bounds = canvas.getBoundingClientRect();
  const y = (event.clientY - bounds.top) * 760 / bounds.height;
  const lane = Math.round((y - 262) / 143);
  if (lane >= 0 && lane < 3 && Math.abs(y - [262, 405, 548][lane]) < 70) chooseLane(world, lane);
}

function onKeyDown(event) {
  const key = event.key.toLowerCase();
  if (['arrowup', 'arrowdown', ' ', 'shift'].includes(key)) event.preventDefault();
  if (world.mode === 'title' || world.mode === 'finished') {
    if (key === 'enter' || key === ' ' || key === 'arrowright') beginAgain();
    return;
  }
  if (key === 'arrowup' || key === 'w') changeLane(world, -1);
  if (key === 'arrowdown' || key === 's') changeLane(world, 1);
  if (key === 'shift' || key === ' ') tapDash();
}

function onPointerDown(event) {
  if (world.mode === 'title' || world.mode === 'finished') beginAgain();
  else laneAtPointer(event);
}

function frame(now) {
  if (!previewMode) {
    const seconds = previous === 0 ? 0 : Math.min(0.04, (now - previous) / 1000);
    updateWorld(world, seconds);
  }
  previous = now;
  if (world.message !== lastAnnouncement && (world.mode === 'running' || world.mode === 'finished')) announce(world.message);
  const renderTime = previewMode ? 6.25 : now / 1000;
  paintGame(context, world, renderTime);
  window.requestAnimationFrame(frame);
}

window.addEventListener('resize', fitCanvas);
window.addEventListener('keydown', onKeyDown, { passive: false });
canvas.addEventListener('pointerdown', onPointerDown);
fitCanvas();
canvas.focus();
window.requestAnimationFrame(frame);
