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

interface TriesProps {
  task: Pick<Task, 'without' | 'with'>;
  /** The level of the two headings. */
  heading?: 'h3' | 'h4';
}

/** Three tries at one task without Parley, then three with it. */
export const Tries = ({ task, heading: Heading = 'h3' }: TriesProps) => (
  <div className="site-compare">
    {(['without', 'with'] as const).map((way) => (
      <figure key={way} className="site-tries">
        <figcaption>
          <Heading>{way === 'with' ? 'With Parley' : 'Without Parley'}</Heading>
          <p>{task[way].caption}</p>
        </figcaption>
        <div className="site-tries__pictures">
          {task[way].pictures.map(({ src, width, height }) => (
            <img key={src} src={src} alt="" width={width} height={height} loading="lazy" />
          ))}
        </div>
      </figure>
    ))}
  </div>
);

/** Every screen from the fair test, one task at a time. */
export const Comparison = ({ tasks }: { tasks: Task[] }) => (
  <Tabs
    label="Screens AI made for each task"
    items={tasks.map((task) => ({
      value: task.value,
      label: task.label,
      content: <Tries task={task} />,
    }))}
  />
);
