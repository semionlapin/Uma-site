import type { Meta, StoryObj } from '@storybook/react-vite';
import { Play, SendHorizontal, Settings } from 'lucide-react';
import { IconButton } from './IconButton';

const meta = {
  title: 'UI/Buttons/IconButton',
  component: IconButton,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'neutral', 'subtle'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    negative: { control: 'boolean' },
    disabled: { control: 'boolean' },
    icon: { control: false },
  },
  args: {
    'aria-label': 'Play game',
    icon: Play,
    variant: 'primary',
    size: 'lg',
    negative: false,
    disabled: false,
  },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

export const Neutral: Story = {
  args: {
    variant: 'neutral',
    icon: SendHorizontal,
    'aria-label': 'Share',
  },
};

export const Subtle: Story = {
  args: {
    variant: 'subtle',
    icon: Settings,
    'aria-label': 'Settings',
  },
};

export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-4">
      <IconButton {...args} size="sm" aria-label="Small button" />
      <IconButton {...args} size="md" aria-label="Medium button" />
      <IconButton {...args} size="lg" aria-label="Large button" />
    </div>
  ),
};
