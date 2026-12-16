import type { Meta, StoryObj } from '@storybook/react-vite';

const RADII = [
  { name: 'Card Small', token: 'rounded-card-sm', value: '24px' },
  { name: 'Card Default', token: 'rounded-card', value: '36px' },
  { name: 'Card Large', token: 'rounded-card-lg', value: '48px' },
  { name: 'Pill Large', token: 'rounded-pill-lg', value: '64px' },
  { name: 'Full', token: 'rounded-full', value: '9999px' },
];

const SPACING = [
  { token: '--space-050', px: '2px' },
  { token: '--space-100', px: '4px' },
  { token: '--space-150', px: '6px' },
  { token: '--space-200', px: '8px' },
  { token: '--space-300', px: '12px' },
  { token: '--space-400', px: '16px' },
  { token: '--space-600', px: '24px' },
  { token: '--space-800', px: '32px' },
  { token: '--space-1200', px: '48px' },
  { token: '--space-1600', px: '64px' },
  { token: '--space-2400', px: '96px' },
];

const CONTAINERS = [
  { name: 'Page / Content', token: 'max-w-page', value: '1440px' },
  { name: 'Narrow (FAQ)', token: 'max-w-narrow', value: '600px' },
  { name: 'CTA Group', token: 'max-w-cta', value: '500px' },
];

const SpacingAndRadiiShowcase = () => (
  <div className="w-full max-w-5xl mx-auto p-6 space-y-12 text-text-neutral">
    <section className="space-y-4">
      <h2 className="text-h2 text-text-neutral">Border Radii</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {RADII.map((item) => (
          <div
            key={item.token}
            className="rounded-2xl bg-surface-neutral border border-border-neutral-subtle p-4 flex flex-col items-center gap-3"
          >
            <div
              className={`size-20 bg-surface-brand border border-border-brand ${item.token}`}
            />
            <div className="text-center space-y-0.5">
              <div className="text-title-sm text-text-neutral">{item.name}</div>
              <code className="block text-[11px] font-mono text-text-neutral-secondary">
                {item.token}
              </code>
              <div className="text-body-p4 text-text-neutral-tertiary">
                {item.value}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>

    <section className="space-y-4">
      <h2 className="text-h2 text-text-neutral">Spacing Scale</h2>
      <div className="rounded-card-sm bg-surface-neutral border border-border-neutral-subtle p-6 space-y-3">
        {SPACING.map((item) => (
          <div key={item.token} className="flex items-center gap-4">
            <code className="w-32 text-xs font-mono text-text-neutral-secondary shrink-0">
              {item.token}
            </code>
            <span className="w-12 text-xs font-mono text-text-neutral shrink-0">
              {item.px}
            </span>
            <div
              className="rounded-full bg-surface-accent-1"
              style={{ height: '16px', width: `var(${item.token})` }}
            />
          </div>
        ))}
      </div>
    </section>

    <section className="space-y-4">
      <h2 className="text-h2 text-text-neutral">Container Widths</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {CONTAINERS.map((item) => (
          <div
            key={item.token}
            className="rounded-2xl bg-surface-neutral border border-border-neutral-subtle p-5 space-y-1"
          >
            <div className="text-title-base text-text-neutral">{item.name}</div>
            <code className="block text-xs font-mono text-text-neutral-secondary">
              .{item.token}
            </code>
            <div className="text-h4 text-text-neutral pt-1">{item.value}</div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

const meta = {
  title: 'Foundations/Spacing & Radii',
  component: SpacingAndRadiiShowcase,
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof SpacingAndRadiiShowcase>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Tokens: Story = {};
