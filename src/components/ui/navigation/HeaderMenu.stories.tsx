import type { Meta, StoryObj } from '@storybook/react-vite';
import { HeaderMenu } from './HeaderMenu';

const meta = {
  title: 'UI/Navigation/HeaderMenu',
  component: HeaderMenu,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
  args: {
    ctaLabel: 'Sign In',
    currentLang: 'EN',
    languages: ['RU', 'EN', 'IT', 'DE'],
    items: [
      { label: 'Games', href: '#games' },
      { label: 'Templates', href: '#templates' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Help', href: '#help' },
    ],
  },
} satisfies Meta<typeof HeaderMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
