import gsap from 'gsap';

// The wall of components on the home page. The tiles take turns: one plays, then the next, and
// pointing at a tile gives it a turn straight away. Every turn ends where it began.

/** A rectangle with one deep corner at the top end: the beak. */
const beaked = (x: number, y: number, w: number, h: number, r: number, beak: number, tip = r) =>
  `M${x + r},${y}H${x + w - beak}a${beak},${beak} 0 0 1 ${beak},${beak}V${y + h - tip}a${tip},${tip} 0 0 1 ${-tip},${tip}H${x + r}a${r},${r} 0 0 1 ${-r},${-r}V${y + r}a${r},${r} 0 0 1 ${r},${-r}Z`;

/** A colour token's value. GSAP can't animate between two `var()`s, so it needs the real colour. */
const color = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(`--pl-color-${name}`).trim();

export function startWall(wall: HTMLElement, toggle: HTMLButtonElement) {
  const $ = <T extends Element>(selector: string) => wall.querySelector<T>(selector)!;
  const all = (selector: string) => wall.querySelectorAll(selector);

  const corners = new Map<SVGPathElement, { beak: number; tip: number }>();

  // Redraws a path while its corner opens or closes.
  const corner = (path: SVGPathElement, box: [number, number, number, number], r: number) => {
    const state = corners.get(path) ?? {
      beak: Number(path.dataset.beak),
      tip: Number(path.dataset.tip ?? r),
    };
    corners.set(path, state);
    const draw = () => path.setAttribute('d', beaked(...box, r, state.beak, state.tip));
    return (beak: number, tip = r, duration = 0.32) =>
      gsap.to(state, { beak, tip, duration, ease: 'power2.inOut', onUpdate: draw });
  };

  const turns: Record<string, () => gsap.core.Timeline> = {
    button() {
      const shape = corner($('#w-button'), [50, 52, 300, 96], 10);
      return gsap
        .timeline()
        .to('#w-pointer', { x: -76, y: -62, duration: 0.7, ease: 'power3.inOut' })
        .add(shape(10, 10, 0.12))
        .to('#w-button-all', { scale: 0.97, transformOrigin: '50% 50%', duration: 0.12 }, '<')
        .to('#w-button-all', { scale: 1, duration: 0.4, ease: 'back.out(2)' }, '+=0.05')
        .to('#w-save', { y: -26, opacity: 0, duration: 0.24, ease: 'power2.in' }, '<')
        .fromTo(
          '#w-saved',
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.32, ease: 'power3.out' },
        )
        .fromTo(
          '#w-saved-tick',
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 0.3 },
          '<0.1',
        )
        .to('#w-pointer', { x: 0, y: 0, duration: 0.8, ease: 'power3.inOut' }, '+=0.7')
        .to('#w-saved', { y: -26, opacity: 0, duration: 0.24, ease: 'power2.in' }, '<0.2')
        .fromTo('#w-save', { y: 26 }, { y: 0, opacity: 1, duration: 0.32, ease: 'power3.out' })
        .add(corner($('#w-button'), [50, 52, 300, 96], 10)(46, 0), '<');
    },
    select() {
      return gsap
        .timeline()
        .to('#w-chevron', { rotation: 180, svgOrigin: '157 48', duration: 0.3 })
        .to('#w-select-eye', { fill: color('petrol-600'), duration: 0.2 }, '<')
        .to('#w-chevron', { stroke: '#fff', duration: 0.2 }, '<')
        .to('#w-list', { opacity: 1, y: 0, duration: 0.3, ease: 'power3.out' }, '<')
        .to('#w-marker', { y: 44, duration: 0.24, ease: 'power2.inOut' }, '+=0.35')
        .to('#w-marker', { y: 88, duration: 0.24, ease: 'power2.inOut' }, '+=0.2')
        .to('#w-tick', { y: 88, duration: 0.01 }, '+=0.2')
        .fromTo(
          '#w-tick path',
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 0.3 },
          '<',
        )
        .set('#w-value-a', { opacity: 0 }, '<')
        .set('#w-value-b', { opacity: 1 }, '<')
        .to('#w-marker', { y: 0, duration: 0.3, ease: 'power2.inOut' }, '+=1')
        .set('#w-tick', { y: 0 }, '<0.2')
        .fromTo(
          '#w-tick path',
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 0.3 },
          '<',
        )
        .set('#w-value-a', { opacity: 1 }, '<')
        .set('#w-value-b', { opacity: 0 }, '<')
        .to('#w-chevron', { rotation: 0, stroke: color('petrol-900'), duration: 0.3 })
        .to('#w-select-eye', { fill: '#fff', duration: 0.2 }, '<');
    },
    parrot() {
      const eye = '.site-tile--parrot .site-bird__eye';
      return gsap
        .timeline()
        .to(eye, { scaleY: 0.08, transformOrigin: '50% 60%', duration: 0.1 })
        .to(eye, { scaleY: 1, duration: 0.16 })
        .to(
          '.site-tile--parrot .site-bird__head',
          { rotation: -5, svgOrigin: '60 150', duration: 0.4, ease: 'power2.out' },
          '+=0.1',
        )
        .to('.site-tile--parrot .site-bird__jaw', {
          rotation: 11,
          svgOrigin: '90 100',
          duration: 0.12,
          repeat: 3,
          yoyo: true,
        })
        .to('.site-tile--parrot .site-bird__head', {
          rotation: 0,
          duration: 0.5,
          ease: 'power2.inOut',
        });
    },
    tabs() {
      const tabs = all('#w-tab-words text');
      const lines = '#w-tab-lines rect';
      const go = (i: number) =>
        gsap
          .timeline()
          .to('#w-tab', { x: i * 54, duration: 0.42, ease: 'power3.inOut' })
          .to(
            tabs,
            { fill: (n) => (n === i ? '#fff' : color('neutral-700')), duration: 0.2 },
            '<0.1',
          )
          .to(lines, { scaleX: 0, duration: 0.18, stagger: 0.03 }, '<-0.1')
          .to(lines, {
            scaleX: (n) =>
              [
                [1, 0.8, 0.55],
                [0.7, 1, 0.85],
                [0.9, 0.5, 1],
              ][i][n],
            duration: 0.4,
            stagger: 0.05,
            ease: 'power3.out',
          });
      return gsap.timeline().add(go(1)).add(go(2), '+=0.4').add(go(0), '+=0.4');
    },
    switch() {
      const flip = (on: boolean) =>
        gsap
          .timeline()
          .to('#w-thumb', { x: on ? 0 : -60, duration: 0.36, ease: 'power3.inOut' })
          .to('#w-track', { fill: color(on ? 'petrol-400' : 'neutral-500'), duration: 0.3 }, '<')
          .to('#w-pupil', { x: on ? 0 : -14, duration: 0.3 }, '<')
          .to('#w-lid', { scaleY: 1, transformOrigin: '50% 0%', duration: 0.12 }, '<0.08')
          .to('#w-lid', { scaleY: 0, duration: 0.18 });
      return gsap.timeline().add(flip(false)).add(flip(true), '+=0.7');
    },
    input() {
      const shape = corner($('#w-input'), [18, 26, 164, 48], 8);
      const letters = all('#w-typed tspan');
      const word = $<SVGTextElement>('#w-typed');
      return gsap
        .timeline()
        .set(letters, { opacity: 0 })
        .add(shape(24))
        .to('#w-input', { stroke: color('petrol-600'), strokeWidth: 3, duration: 0.2 }, '<')
        .set('#w-caret', { opacity: 1, x: 0 }, '<')
        .to(
          {},
          {
            duration: 0.13 * letters.length,
            ease: 'none',
            onUpdate() {
              const typed = Math.round(this.progress() * letters.length);
              gsap.set(letters, { opacity: (n) => (n < typed ? 1 : 0) });
              gsap.set('#w-caret', { x: typed ? word.getEndPositionOfChar(typed - 1).x - 31 : 0 });
            },
          },
          '+=0.2',
        )
        .to(
          '#w-caret',
          { opacity: 0, duration: 0.01, repeat: 3, yoyo: true, repeatDelay: 0.3 },
          '+=0.2',
        )
        .set('#w-caret', { opacity: 0 })
        .to('#w-input', { stroke: color('neutral-600'), strokeWidth: 1.5, duration: 0.2 })
        .add(corner($('#w-input'), [18, 26, 164, 48], 8)(8), '<');
    },
    checkbox() {
      const boxes = '#w-boxes rect';
      const ticks = '#w-boxes path';
      return gsap
        .timeline()
        .to(ticks, { strokeDashoffset: 1, duration: 0.2, stagger: 0.06 })
        .to(boxes, { fill: color('petrol-600'), duration: 0.2, stagger: 0.06 }, '<')
        .to(boxes, { fill: '#fff', duration: 0.16, stagger: 0.34 }, '+=0.3')
        .to(
          ticks,
          { strokeDashoffset: 0, duration: 0.3, stagger: 0.34, ease: 'power2.out' },
          '<0.05',
        );
    },
    dialog() {
      return gsap
        .timeline()
        .to('#w-dialog', { y: 30, opacity: 0, duration: 0.24, ease: 'power2.in' })
        .to('#w-dialog', { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }, '+=0.35')
        .fromTo(
          '#w-dialog-act',
          { scale: 1 },
          { scale: 1.06, transformOrigin: '50% 50%', duration: 0.16, repeat: 1, yoyo: true },
          '+=0.25',
        );
    },
  };

  const order = ['button', 'parrot', 'select', 'switch', 'input', 'tabs', 'checkbox', 'dialog'];
  const playing = new Map<string, gsap.core.Timeline>();
  const play = (name: string) => {
    const now = playing.get(name);
    if (now) return now;
    const turn = turns[name]();
    playing.set(name, turn);
    turn.eventCallback('onComplete', () => {
      playing.delete(name);
      if (name === current) current = undefined;
    });
    return turn;
  };

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let current: string | undefined;
  let next = 0;
  let wanted = !reduced.matches;
  let visible = true;
  let rest = 1.4;
  gsap.ticker.add((_, delta) => {
    if (!wanted || !visible || playing.size) return;
    rest -= delta / 1000;
    if (rest > 0) return;
    rest = 0.45;
    current = order[next++ % order.length];
    play(current);
  });

  const label = () => {
    toggle.querySelector('span')!.textContent = wanted ? 'Pause animation' : 'Play animation';
    toggle.dataset.playing = String(wanted);
  };
  toggle.addEventListener('click', () => {
    wanted = !wanted;
    // Pausing stops everything where it is; playing carries on from there.
    playing.forEach((turn) => (wanted ? turn.resume() : turn.pause()));
    label();
  });
  label();
  toggle.hidden = false;

  new IntersectionObserver(([entry]) => (visible = entry.isIntersecting)).observe(wall);
  wall.querySelectorAll<HTMLElement>('[data-tile]').forEach((tile) => {
    tile.addEventListener('pointerenter', () => wanted && play(tile.dataset.tile!));
  });

  // The parrot watches the pointer.
  const iris = $('.site-tile--parrot .site-bird__iris');
  const lookX = gsap.quickTo('.site-tile--parrot .site-bird__pupil', 'x', {
    duration: 0.35,
    ease: 'power3',
  });
  const lookY = gsap.quickTo('.site-tile--parrot .site-bird__pupil', 'y', {
    duration: 0.35,
    ease: 'power3',
  });
  addEventListener('pointermove', (event) => {
    if (!wanted || !visible) return;
    const box = iris.getBoundingClientRect();
    const x = event.clientX - box.x - box.width / 2;
    const y = event.clientY - box.y - box.height / 2;
    const reach = 3.6 / Math.max(1, Math.hypot(x, y));
    lookX(x * reach + 2.3);
    lookY(y * reach + 1.2);
  });
}
