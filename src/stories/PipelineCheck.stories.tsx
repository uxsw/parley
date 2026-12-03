import type { Meta, StoryObj } from '@storybook/react-vite';

function PipelineCheck({ label }: { label: string }) {
  return (
    <div className="pl-pipeline-check">
      <p className="pl-pipeline-check__title">{label}</p>
    </div>
  );
}

const meta = {
  title: 'Setup/Pipeline check',
  component: PipelineCheck,
  args: { label: 'Pilotlight is lit' },
} satisfies Meta<typeof PipelineCheck>;

export default meta;

export const Default: StoryObj<typeof meta> = {};
