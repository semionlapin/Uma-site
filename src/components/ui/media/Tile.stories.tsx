import type { Meta, StoryObj } from '@storybook/react-vite';
import { Sparkles } from 'lucide-react';
import { Tile } from './Tile';

const meta = {
  title: 'UI/Media/Tile',
  component: Tile,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: [
        'brand',
        'accent1',
        'accent2',
        'neutral',
        'subtle',
        'positive',
        'warning',
        'danger',
      ],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    icon: { control: false },
  },
  args: {
    variant: 'brand',
    size: 'md',
    icon: Sparkles,
  },
} satisfies Meta<typeof Tile>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Brand: Story = {};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      {(
        [
          'brand',
          'accent1',
          'accent2',
          'neutral',
          'subtle',
          'positive',
          'warning',
          'danger',
        ] as const
      ).map((variant) => (
        <Tile key={variant} variant={variant} icon={Sparkles} />
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Tile size="sm" icon={Sparkles} />
      <Tile size="md" icon={Sparkles} />
      <Tile size="lg" icon={Sparkles} />
    </div>
  ),
};
