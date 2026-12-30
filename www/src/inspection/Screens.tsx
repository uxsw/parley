import { Showcase } from '../../../src';

interface Screen {
  title: string;
  text: string;
  alt: string;
  src: string;
}

/** Pictures of the screens an AI built, each with a caption. React, because Astro can't pass Showcase a picture. */
export const Screens = ({ screens }: { screens: Screen[] }) => (
  <Showcase
    items={screens.map(({ title, text, alt, src }) => ({
      title,
      text,
      example: (
        <img className="site-screen" src={src} alt={alt} width={800} height={600} loading="lazy" />
      ),
    }))}
  />
);
