import type { Preview } from '@storybook/react-vite';
import '../src/index.css';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      options: {
        base: { name: 'Surface Base', value: '#F9F7F2' },
        neutral: { name: 'Surface Neutral', value: '#FFFFFF' },
        darkViolet: { name: 'Dark Violet (Hero)', value: '#31143D' },
      },
    },
    layout: 'centered',
  },
  initialGlobals: {
    backgrounds: { value: 'base' },
  },
};

export default preview;
