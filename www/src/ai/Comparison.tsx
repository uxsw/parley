import { Tabs } from '../../../src';

interface Set {
  /** What the three pictures show. It's the text for people who can't see them. */
  caption: string;
  pictures: { src: string; width: number; height: number }[];
}

export interface Task {
  value: string;
  label: string;
  without: Set;
  with: Set;
}

const Row = ({ title, caption, pictures }: Set & { title: string }) => (
  <figure className="site-tries">
    <figcaption>
      <h3>{title}</h3>
      <p>{caption}</p>
    </figcaption>
    <div className="site-tries__pictures">
      {pictures.map(({ src, width, height }) => (
        <img key={src} src={src} alt="" width={width} height={height} loading="lazy" />
      ))}
    </div>
  </figure>
);

/** The screens from the fair test, one task at a time: three tries without Parley, then three with it. */
export const Comparison = ({ tasks }: { tasks: Task[] }) => (
  <Tabs
    label="Screens AI made for each task"
    items={tasks.map((task) => ({
      value: task.value,
      label: task.label,
      content: (
        <div className="site-compare">
          <Row title="Without Parley" {...task.without} />
          <Row title="With Parley" {...task.with} />
        </div>
      ),
    }))}
  />
);
