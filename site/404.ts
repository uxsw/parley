import '@fontsource-variable/ibm-plex-sans/wght.css';
import '@fontsource-variable/bricolage-grotesque/opsz.css';
import '../src/styles/parley.scss';
import './404.css';
import {
  BITES,
  docsUrl,
  FEEDING,
  greeting,
  nearestComponent,
  syllables,
  wordsFromPath,
} from './parrot';

// The page works without this script: the way home is plain HTML. This is the parrot.

declare const __COMPONENTS__: string[];

const find = <T extends Element>(selector: string) => document.querySelector<T>(selector)!;

const scene = find<HTMLElement>('#scene');
const says = find<HTMLElement>('#says');
const perch = find<HTMLButtonElement>('#perch');
const caption = find<HTMLElement>('#caption');
const treat = find<HTMLElement>('#treat');
const cracker = find<SVGSVGElement>('.lost__cracker');
const bites = document.querySelectorAll<SVGGElement>('.lost__bite');
const eye = find<SVGGElement>('.bird__eye');
const pupil = find<SVGCircleElement>('.bird__pupil');
const flops = document.querySelectorAll('.scene__flop');

const still = window.matchMedia('(prefers-reduced-motion: reduce)');
const animate = (
  selector: string,
  frames: Keyframe[] | PropertyIndexedKeyframes,
  options: KeyframeAnimationOptions,
) => {
  if (still.matches) return;
  document.querySelectorAll(selector).forEach((element) => element.animate(frames, options));
};

const blink = () => animate('.bird__eye', { scale: ['1 1', '1 0.1', '1 1'] }, { duration: 240 });

const swing = (degrees: number) =>
  animate(
    '.scene__swing',
    { rotate: [0, 1, -0.7, 0.45, -0.25, 0.1, 0].map((share) => `${share * degrees}deg`) },
    { duration: 3200, easing: 'ease-in-out' },
  );

function speak(text: string) {
  says.textContent = text;
  animate(
    '#bubble',
    { scale: [0.85, 1], opacity: [0, 1] },
    { duration: 420, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
  );
  if (isResting()) return;
  animate(
    '.bird__jaw',
    { rotate: ['0deg', '16deg', '0deg'] },
    { duration: 150, iterations: syllables(text), easing: 'ease-in-out' },
  );
  animate(
    '.bird__head',
    { rotate: ['0deg', '-5deg', '2deg', '0deg'] },
    { duration: 700, easing: 'ease-in-out', composite: 'add' },
  );
}

const isResting = () => scene.classList.contains('is-resting');

function rest(resting: boolean) {
  if (resting === isResting()) return;
  scene.classList.toggle('is-resting', resting);
  // Over it goes, held by the claws, and swings until it hangs straight.
  const turns = resting ? [0, 12, 8, 206, 164, 190, 175, 180] : [180, 168, 366, 355, 360];
  if (!still.matches)
    flops.forEach((part) =>
      part.animate(
        { rotate: turns.map((degrees) => `${degrees}deg`) },
        { duration: resting ? 2200 : 1100, easing: 'ease-in-out' },
      ),
    );
  swing(resting ? 4 : 3);
}

// It opens with the address you asked for, because it only repeats things.
const asked = wordsFromPath(window.location.pathname);
const meant = asked && nearestComponent(asked, __COMPONENTS__);
if (meant) {
  find('#advice').textContent =
    `You may have wanted ${meant}. The parrot could have told you that, but it only repeats things.`;
  const direct = find<HTMLAnchorElement>('#direct');
  direct.textContent = `Go to ${meant}`;
  direct.href = docsUrl(meant);
  direct.hidden = false;
}

treat.hidden = perch.hidden = false;
speak(greeting(asked));
window.setTimeout(blink, 900);

// Carrying: the cracker leaves its place, follows the pointer, held by its middle, and goes
// back after.
const at = { x: 0, y: 0 };
let goal: { x: number; y: number } | undefined;
let frame = 0;
function carry() {
  const box = cracker.getBoundingClientRect();
  const home = { x: box.left - at.x, y: box.top - at.y };
  const to = goal
    ? { x: goal.x - box.width / 2 - home.x, y: goal.y - box.height / 2 - home.y }
    : { x: 0, y: 0 };
  const ease = still.matches ? 1 : 0.22;
  at.x += (to.x - at.x) * ease;
  at.y += (to.y - at.y) * ease;
  const arrived = Math.hypot(to.x - at.x, to.y - at.y) < 0.5;
  if (arrived) Object.assign(at, to);
  cracker.style.translate = `${at.x}px ${at.y}px`;
  frame = arrived ? 0 : requestAnimationFrame(carry);
}
function carryTo(next: typeof goal) {
  goal = next;
  if (!frame) frame = requestAnimationFrame(carry);
}

// The parrot watches the pointer wherever it goes: first the eye, then the head, then, once it
// is close, the whole bird leans.
const clamp = (value: number, most: number) => Math.max(-most, Math.min(most, value));
function watch(x: number, y: number) {
  const eyeFrame = eye.getScreenCTM();
  if (!eyeFrame || still.matches) return;
  const target = new DOMPoint(x, y).matrixTransform(eyeFrame.inverse());
  const [dx, dy] = [target.x - 65.87, target.y - 56.27];
  const reach = 4 / Math.max(Math.hypot(dx, dy), 4);
  pupil.style.translate = `${2.34 + dx * reach}px ${1.19 + dy * reach}px`;

  // Measured from the hoop, which doesn't move, so a lean can't set off another.
  const hoop = perch.getBoundingClientRect();
  const across = (x - (hoop.left + hoop.width / 2)) / hoop.width;
  const down = (y - (hoop.top + hoop.height * 0.35)) / hoop.height;
  const near = Math.max(0, 1.2 - Math.hypot(across, down));
  scene.style.setProperty('--tilt', `${clamp(down * (across < 0 ? -18 : 18), 14)}deg`);
  scene.style.setProperty('--lean', `${clamp(across * near * 22, 8)}deg`);
  // It opens wide for a cracker that comes within reach of the beak.
  const toBeak = Math.hypot(target.x - 125, target.y - 105);
  const gape = !isResting() ? Math.max(0, 1 - toBeak / 130) : 0;
  scene.style.setProperty('--gape', `${gape * 22}deg`);
}
function settle() {
  ['--tilt', '--lean', '--gape'].forEach((name) => scene.style.removeProperty(name));
}
window.addEventListener('pointermove', (event) => {
  if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
  watch(event.clientX, event.clientY);
  if (goal) carryTo({ x: event.clientX, y: event.clientY });
});
document.documentElement.addEventListener('pointerleave', settle);

let eaten = 0;
let nextCracker = 0;
let noticed = false;
perch.addEventListener('pointerenter', (event) => {
  if (event.pointerType === 'touch') return;
  carryTo({ x: event.clientX, y: event.clientY });
  if (noticed || eaten) return;
  noticed = true;
  blink();
  speak(FEEDING.notices);
});
perch.addEventListener('pointerleave', () => carryTo(undefined));

const showBites = (count: number) => {
  bites.forEach((bite, index) => bite.classList.toggle('is-bitten', index < count));
  cracker.classList.toggle('is-eaten', count >= BITES);
};

perch.addEventListener('click', () => {
  if (isResting()) {
    eaten = 0;
    rest(false);
    caption.textContent = FEEDING.revived.caption;
    speak(FEEDING.revived.says);
    showBites(0);
    return;
  }
  // By touch or keyboard there is no pointer to carry the cracker, so it goes up by itself.
  if (!goal) {
    const box = find('.bird__jaw').getBoundingClientRect();
    carryTo({ x: box.right + box.width * 0.4, y: box.bottom });
    window.setTimeout(() => carryTo(undefined), 700);
  }
  const bitten = (eaten % BITES) + 1;
  showBites(bitten);
  window.clearTimeout(nextCracker);
  if (bitten === BITES) nextCracker = window.setTimeout(() => showBites(0), 900);
  const next = FEEDING.bites[eaten++];
  if (next) {
    swing(1 + eaten / 2);
    blink();
  } else {
    settle();
    rest(true);
  }
  const answer = next ?? FEEDING.full;
  caption.textContent = answer.caption;
  speak(answer.says);
});
