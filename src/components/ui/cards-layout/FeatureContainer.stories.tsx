import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  BookOpenCheck,
  Hourglass,
  Laugh,
  RollerCoaster,
  Sprout,
  Timer,
} from 'lucide-react';
import { FeatureContainer } from './FeatureContainer';

const meta = {
  title: 'UI/Cards & Layout/FeatureContainer',
  component: FeatureContainer,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['brand', 'accent1', 'accent2', 'neutral', 'neutralTertiary'],
    },
  },
  args: {
    variant: 'brand',
    title: 'For Teachers',
    description:
      'Save up to 5 hours a week on lesson prep. Share materials with colleagues or monetize your original lesson packs.',
    image: {
      src: '/images/sections/ForTeachers.webp',
      alt: 'Teacher conducting a lesson',
    },
    pills: [
      {
        icon: Hourglass,
        title: 'Save Your Time',
        description: 'Save up to 5 hours a week on lesson prep',
      },
      {
        icon: BookOpenCheck,
        title: 'Share with Colleagues',
        description: 'Exchange ready-made teaching kits with peers',
      },
      {
        icon: Sprout,
        title: 'Monetize Knowledge',
        description: 'Earn from original lessons and educational collections',
      },
    ],
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-[1280px] mx-auto">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FeatureContainer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BrandTeachers: Story = {};

export const NeutralTertiaryFamilies: Story = {
  args: {
    variant: 'neutralTertiary',
    title: 'For Families',
    description:
      'No boredom and no complicated rules. Pick games by age, play through levels together with your child, and enjoy learning side by side.',
    image: {
      src: '/images/sections/ForFamilies.webp',
      alt: 'Father and daughter playing a learning game together on a phone',
    },
    pills: [
      {
        icon: RollerCoaster,
        title: 'Lively Quizzes',
        description: 'Matched to your child’s age and interests',
      },
      {
        icon: Laugh,
        title: 'Easy Start',
        description: 'Games spark curiosity in a new topic right away',
      },
      {
        icon: Timer,
        title: 'At Your Own Pace',
        description: 'Short play sessions whenever it suits you',
      },
    ],
  },
};
