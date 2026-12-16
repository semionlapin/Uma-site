import type { Meta, StoryObj } from '@storybook/react-vite';
import { Accordion } from './Accordion';

const meta = {
  title: 'UI/Accordions/Accordion',
  component: Accordion,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['borderless', 'bordered'],
    },
    disabled: { control: 'boolean' },
    leadingIcon: { control: false },
  },
  args: {
    title: 'How do I share a game link?',
    children:
      'After creating a game in the editor, click Share. You will get a PIN code, a direct link, or a QR code that students can use to join right away.',
    variant: 'borderless',
    defaultOpen: true,
    disabled: false,
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-[600px] mx-auto">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Borderless: Story = {};

export const Bordered: Story = {
  args: {
    variant: 'bordered',
  },
};

export const Collapsed: Story = {
  args: {
    defaultOpen: false,
  },
};
