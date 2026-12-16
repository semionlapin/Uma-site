import type { Meta, StoryObj } from '@storybook/react-vite';
import { AutoAdvancingFeatureList } from './AutoAdvancingFeatureList';
import {
  CreateGame01,
  CreateGame02,
  CreateGame03,
} from '@/components/landing/graphics';

const meta = {
  title: 'UI/Cards & Layout/AutoAdvancingFeatureList',
  component: AutoAdvancingFeatureList,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  args: {
    duration: 5000,
    autoAdvance: true,
    playOnlyInView: false,
    items: [
      {
        step: '01',
        title: 'Choose a Template',
        description:
          'Find the right game mechanics in the library for your learning goals: quizzes, flashcards, matching pairs, or tournaments.',
        url: 'www.umaigra.com/templates',
        media: <CreateGame01 />,
      },
      {
        step: '02',
        title: 'Add Your Content',
        description:
          'Add questions, answer choices, illustrations, and hints in a few clicks or select from pre-made sets.',
        url: 'www.umaigra.com/editor',
        media: <CreateGame02 />,
      },
      {
        step: '03',
        title: 'Launch Live Game',
        description:
          'Students join instantly from phones or laptops using a simple PIN code without complicated signups.',
        url: 'www.umaigra.com/play/live',
        media: <CreateGame03 />,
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
} satisfies Meta<typeof AutoAdvancingFeatureList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
