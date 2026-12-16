import type { Meta, StoryObj } from '@storybook/react-vite';
import { Logo } from './Logo';

const meta = {
  title: 'UI/Media/Logo',
  component: Logo,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['full', 'mark'],
    },
    color: {
      control: 'select',
      options: ['default', 'white', 'gray', 'secondary'],
    },
  },
  args: {
    variant: 'full',
    color: 'default',
  },
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const FullDefault: Story = {};

export const MarkOnly: Story = {
  args: {
    variant: 'mark',
  },
};

export const Secondary: Story = {
  args: {
    color: 'secondary',
  },
};

export const WhiteOnDark: Story = {
  globals: {
    backgrounds: { value: 'darkViolet' },
  },
  args: {
    color: 'white',
  },
};
