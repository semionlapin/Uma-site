import type { Meta, StoryObj } from '@storybook/react-vite';
import { Gamepad2, PencilRuler, Sparkles, Sprout } from 'lucide-react';
import { Tab } from './Tab';

const meta = {
  title: 'UI/Navigation/Tab',
  component: Tab,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md'],
    },
    isSelected: { control: 'boolean' },
    disabled: { control: 'boolean' },
    leadingIcon: { control: false },
    trailingIcon: { control: false },
  },
  args: {
    children: 'Game Editor',
    leadingIcon: PencilRuler,
    size: 'md',
    isSelected: true,
    disabled: false,
  },
} satisfies Meta<typeof Tab>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Selected: Story = {};

export const Unselected: Story = {
  args: {
    isSelected: false,
  },
};

export const TabGroup: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Tab leadingIcon={Gamepad2}>Game Catalog</Tab>
      <Tab leadingIcon={PencilRuler} isSelected>
        Game Editor
      </Tab>
      <Tab leadingIcon={Sparkles}>AI Content</Tab>
      <Tab leadingIcon={Sprout}>Monetization</Tab>
    </div>
  ),
};
