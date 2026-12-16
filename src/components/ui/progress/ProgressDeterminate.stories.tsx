import type { Meta, StoryObj } from '@storybook/react-vite';
import { ProgressDeterminate } from './ProgressDeterminate';

const meta = {
  title: 'UI/Progress/ProgressDeterminate',
  component: ProgressDeterminate,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 100, step: 1 } },
    size: {
      control: 'select',
      options: ['hairline', 'sm', 'md', 'lg'],
    },
    variant: {
      control: 'select',
      options: ['default', 'brand', 'accent1', 'accent2', 'positive', 'danger'],
    },
    showLabel: { control: 'boolean' },
  },
  args: {
    value: 65,
    max: 100,
    size: 'md',
    variant: 'default',
    showLabel: false,
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-md mx-auto">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ProgressDeterminate>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithLabel: Story = {
  args: {
    variant: 'brand',
    showLabel: true,
  },
};

export const Hairline: Story = {
  args: {
    size: 'hairline',
    value: 45,
  },
};
