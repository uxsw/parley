import { getImage } from 'astro:assets';
import type { Task } from './Comparison';
import { captions } from './content';

// The AI's own screens, straight from the fair test: tests/fair-test/RESULTS.md
const shots = import.meta.glob<{ default: ImageMetadata }>(
  '../../../tests/fair-test/runs/*/*/wide.png',
  { eager: true },
);

const pictures = (way: 'with' | 'without', task: string) =>
  Promise.all(
    [1, 2, 3].map(async (n) => {
      const shot = shots[`../../../tests/fair-test/runs/${way}/${task}-${n}/wide.png`];
      const { src, attributes } = await getImage({ src: shot.default, width: 960 });
      return { src, width: Number(attributes.width), height: Number(attributes.height) };
    }),
  );

/** One task: three tries without Parley, and three with it. */
export const screensFor = async (value: keyof typeof captions, label: string): Promise<Task> => ({
  value,
  label,
  without: { caption: captions[value].without, pictures: await pictures('without', value) },
  with: { caption: captions[value].with, pictures: await pictures('with', value) },
});
