import type { Meta, StoryObj } from '@storybook/react-vite';
import { Hourglass, Laugh, RollerCoaster, Timer } from 'lucide-react';
import { UspPill } from './UspPill';

const meta = {
  title: 'UI/Cards & Layout/UspPill',
  component: UspPill,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['fill', 'outline'],
    },
    tileVariant: {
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
    icon: { control: false },
  },
  args: {
    title: 'Save Your Time',
    subtitle: 'Save up to 5 hours a week on lesson prep',
    icon: Hourglass,
    variant: 'fill',
    tileVariant: 'brand',
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-md">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UspPill>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Fill: Story = {};

export const Outline: Story = {
  args: {
    variant: 'outline',
  },
};

export const StackedFamilyPills: Story = {
  render: () => (
    <div className="flex flex-col gap-3 w-full max-w-md">
      <UspPill
        icon={RollerCoaster}
        title="Lively Quizzes"
        subtitle="Matched to your child’s age and interests"
      />
      <UspPill
        icon={Laugh}
        title="Easy Start"
        subtitle="Games spark curiosity in a new topic right away"
      />
      <UspPill
        icon={Timer}
        title="At Your Own Pace"
        subtitle="Short play sessions whenever it suits you"
      />
    </div>
  ),
};
