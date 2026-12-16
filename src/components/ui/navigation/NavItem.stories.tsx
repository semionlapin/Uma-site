import type { Meta, StoryObj } from '@storybook/react-vite';
import { NavItem } from './NavItem';

const meta = {
  title: 'UI/Navigation/NavItem',
  component: NavItem,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'inverse', 'muted'],
    },
    isActive: { control: 'boolean' },
    disabled: { control: 'boolean' },
    leadingIcon: { control: false },
    trailingIcon: { control: false },
  },
  args: {
    children: 'Game Catalog',
    href: '#games',
    variant: 'default',
    isActive: false,
    disabled: false,
  },
} satisfies Meta<typeof NavItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Active: Story = {
  args: {
    isActive: true,
  },
};

export const InverseOnDark: Story = {
  globals: {
    backgrounds: { value: 'darkViolet' },
  },
  args: {
    variant: 'inverse',
  },
};
