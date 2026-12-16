import type { Meta, StoryObj } from '@storybook/react-vite';
import { AudioLines, Presentation, Smile } from 'lucide-react';
import { UspCard } from './UspCard';

const meta = {
  title: 'UI/Cards & Layout/UspCard',
  component: UspCard,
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
    title: 'Live Tournaments & Analytics',
    description: 'Host thrilling competitions directly in class or online!',
    icon: AudioLines,
    variant: 'fill',
    tileVariant: 'brand',
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-sm">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UspCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Fill: Story = {};

export const Outline: Story = {
  args: {
    variant: 'outline',
    icon: Presentation,
    title: 'Smartboard Tools',
    description: 'Turn your interactive whiteboard into the classroom centerpiece.',
  },
};

export const ThreeColumnGrid: Story = {
  parameters: {
    layout: 'padded',
  },
  decorators: [],
  render: () => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
      <UspCard
        title="Live Tournaments & Analytics"
        description="Host thrilling competitions directly in class or online!"
        icon={AudioLines}
      />
      <UspCard
        title="Smartboard Tools"
        description="Turn your interactive whiteboard into the classroom centerpiece."
        icon={Presentation}
      />
      <UspCard
        title="Inclusivity & Accessibility"
        description="Umaigra is designed so every child feels capable and successful."
        icon={Smile}
      />
    </div>
  ),
};
