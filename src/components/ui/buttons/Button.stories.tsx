import type { Meta, StoryObj } from '@storybook/react-vite';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from './Button';

const meta = {
  title: 'UI/Buttons/Button',
  component: Button,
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
    fullWidth: { control: 'boolean' },
    disabled: { control: 'boolean' },
    leadingIcon: { control: false },
    trailingIcon: { control: false },
  },
  args: {
    children: 'Create Game',
    variant: 'primary',
    size: 'lg',
    negative: false,
    fullWidth: false,
    disabled: false,
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

export const Neutral: Story = {
  args: {
    variant: 'neutral',
    children: 'Sign In',
  },
};

export const Subtle: Story = {
  args: {
    variant: 'subtle',
    children: 'Browse Catalog',
  },
};

export const WithIcons: Story = {
  args: {
    leadingIcon: Sparkles,
    trailingIcon: ArrowRight,
    children: 'Generate with AI',
  },
};

export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-4">
      <Button {...args} size="sm">
        Small
      </Button>
      <Button {...args} size="md">
        Medium
      </Button>
      <Button {...args} size="lg">
        Large
      </Button>
    </div>
  ),
};

export const NegativeOnDark: Story = {
  globals: {
    backgrounds: { value: 'darkViolet' },
  },
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Button variant="primary" negative>
        Create Game
      </Button>
      <Button variant="neutral" negative>
        Sign In
      </Button>
      <Button variant="subtle" negative>
        Ready-Made Games
      </Button>
    </div>
  ),
};
