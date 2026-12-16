import type { Meta, StoryObj } from '@storybook/react-vite';

interface TokenSwatch {
  name: string;
  token: string;
  cssVar: string;
  hex: string;
}

const SEMANTIC_SURFACES: TokenSwatch[] = [
  { name: 'Base Default', token: 'bg-surface-base', cssVar: '--surface-base-default', hex: '#F9F7F2' },
  { name: 'Base Hover', token: 'bg-surface-base-hover', cssVar: '--surface-base-default-hover', hex: '#F2EFE8' },
  { name: 'Neutral Default', token: 'bg-surface-neutral', cssVar: '--surface-neutral-default', hex: '#FFFFFF' },
  { name: 'Neutral Secondary', token: 'bg-surface-neutral-secondary', cssVar: '--surface-neutral-secondary', hex: '#FAFAFA' },
  { name: 'Neutral Tertiary', token: 'bg-surface-neutral-tertiary', cssVar: '--surface-neutral-tertiary', hex: '#E4E4E7' },
  { name: 'Brand Default', token: 'bg-surface-brand', cssVar: '--surface-brand-default', hex: '#CDE83E' },
  { name: 'Brand Hover', token: 'bg-surface-brand-hover', cssVar: '--surface-brand-default-hover', hex: '#B6D119' },
  { name: 'Brand Subtle', token: 'bg-surface-brand-subtle', cssVar: '--surface-brand-subtle', hex: '#E6F699' },
  { name: 'Accent 1 Default', token: 'bg-surface-accent-1', cssVar: '--surface-accent-1-default', hex: '#CEAAEA' },
  { name: 'Accent 1 Secondary', token: 'bg-surface-accent-1-secondary', cssVar: '--surface-accent-1-secondary', hex: '#5E2488' },
  { name: 'Accent 1 Tertiary', token: 'bg-surface-accent-1-tertiary', cssVar: '--surface-accent-1-tertiary', hex: '#31143D' },
  { name: 'Accent 2 Default', token: 'bg-surface-accent-2', cssVar: '--surface-accent-2-default', hex: '#BAE6FD' },
  { name: 'Positive', token: 'bg-surface-positive', cssVar: '--surface-positive-default', hex: '#86EFAC' },
  { name: 'Warning', token: 'bg-surface-warning', cssVar: '--surface-warning-default', hex: '#FCD34D' },
  { name: 'Danger', token: 'bg-surface-danger', cssVar: '--surface-danger-default', hex: '#EC5E89' },
  { name: 'Disabled', token: 'bg-surface-disabled', cssVar: '--surface-disabled-default', hex: '#E4E4E7' },
];

const SEMANTIC_TEXT: TokenSwatch[] = [
  { name: 'Neutral Default', token: 'text-text-neutral', cssVar: '--text-neutral-default', hex: '#371850' },
  { name: 'Neutral Secondary', token: 'text-text-neutral-secondary', cssVar: '--text-neutral-secondary', hex: '#6E6178' },
  { name: 'Neutral Tertiary', token: 'text-text-neutral-tertiary', cssVar: '--text-neutral-tertiary', hex: '#9E96A6' },
  { name: 'Brand', token: 'text-text-brand', cssVar: '--text-brand-default', hex: '#B6D119' },
  { name: 'Accent 1', token: 'text-text-accent-1', cssVar: '--text-accent-1-default', hex: '#9551C7' },
  { name: 'Accent 2', token: 'text-text-accent-2', cssVar: '--text-accent-2-default', hex: '#0EA5E9' },
  { name: 'Positive', token: 'text-text-positive', cssVar: '--text-positive-default', hex: '#009951' },
  { name: 'Warning', token: 'text-text-warning', cssVar: '--text-warning-default', hex: '#D97706' },
  { name: 'Danger', token: 'text-text-danger', cssVar: '--text-danger-default', hex: '#B52E58' },
  { name: 'Disabled', token: 'text-text-disabled', cssVar: '--text-disabled-default', hex: '#A1A1AA' },
];

const PALETTES = [
  { label: 'Lime Uma (Brand)', prefix: 'lime-uma' },
  { label: 'Violet (Accent 1)', prefix: 'violet' },
  { label: 'Sky (Accent 2)', prefix: 'sky' },
  { label: 'Slate Purple (Neutral Text)', prefix: 'slate-purple' },
  { label: 'Warm Gray (Base)', prefix: 'warm-gray' },
  { label: 'Cucumber (Positive)', prefix: 'cucumber' },
  { label: 'Amber (Warning)', prefix: 'amber' },
  { label: 'Berry (Danger)', prefix: 'berry' },
  { label: 'Gray', prefix: 'gray' },
] as const;

const SHADES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const;

const ColorsShowcase = () => (
  <div className="w-full max-w-6xl mx-auto p-6 space-y-12 text-text-neutral">
    <section className="space-y-4">
      <div>
        <h2 className="text-h2 text-text-neutral">Semantic Surfaces</h2>
        <p className="text-body-p2 text-text-neutral-secondary">
          Live CSS surface tokens from <code>src/index.css</code>.
        </p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {SEMANTIC_SURFACES.map((item) => (
          <div
            key={item.cssVar}
            className="rounded-2xl overflow-hidden border border-border-neutral bg-surface-neutral shadow-xs p-2.5 flex flex-col gap-2.5"
          >
            <div
              className="w-full rounded-xl flex items-end justify-end p-2"
              style={{
                height: '88px',
                backgroundColor: `var(${item.cssVar})`,
                boxShadow: 'inset 0 0 0 1px rgba(12, 12, 13, 0.14)',
              }}
            >
              <span
                className="px-2 py-0.5 rounded-md text-[11px] font-mono font-medium"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.88)',
                  color: '#371850',
                  border: '1px solid rgba(12, 12, 13, 0.1)',
                }}
              >
                {item.hex}
              </span>
            </div>
            <div className="px-1 pb-0.5 space-y-0.5">
              <div className="text-title-sm text-text-neutral">{item.name}</div>
              <code className="block text-[11px] text-text-neutral-secondary font-mono break-all">
                {item.token}
              </code>
            </div>
          </div>
        ))}
      </div>
    </section>

    <section className="space-y-4">
      <div>
        <h2 className="text-h2 text-text-neutral">Semantic Text</h2>
        <p className="text-body-p2 text-text-neutral-secondary">
          Text color tokens used across headings, body copy, and feedback states.
        </p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {SEMANTIC_TEXT.map((item) => (
          <div
            key={item.cssVar}
            className="rounded-2xl p-4 border border-border-neutral bg-surface-neutral space-y-2"
          >
            <div className="flex items-baseline justify-between gap-2">
              <div
                className="text-h3 font-heading font-semibold"
                style={{ color: `var(${item.cssVar})` }}
              >
                Aa
              </div>
              <span className="text-[11px] font-mono text-text-neutral-secondary">
                {item.hex}
              </span>
            </div>
            <div className="text-title-sm text-text-neutral">{item.name}</div>
            <code className="block text-[11px] text-text-neutral-secondary font-mono break-all">
              {item.token}
            </code>
          </div>
        ))}
      </div>
    </section>

    <section className="space-y-6">
      <div>
        <h2 className="text-h2 text-text-neutral">Primitive Palettes</h2>
        <p className="text-body-p2 text-text-neutral-secondary">
          Full 50–950 color scales backing Umaigra semantic tokens.
        </p>
      </div>
      <div className="space-y-5">
        {PALETTES.map((palette) => (
          <div key={palette.prefix} className="space-y-2">
            <h3 className="text-title-base text-text-neutral">{palette.label}</h3>
            <div className="grid grid-cols-11 gap-2">
              {SHADES.map((shade) => (
                <div key={shade} className="space-y-1">
                  <div
                    className="w-full rounded-lg"
                    style={{
                      height: '56px',
                      backgroundColor: `var(--color-${palette.prefix}-${shade})`,
                      boxShadow: 'inset 0 0 0 1px rgba(12, 12, 13, 0.14)',
                    }}
                    title={`--color-${palette.prefix}-${shade}`}
                  />
                  <div className="text-[11px] font-mono text-text-neutral-secondary text-center">
                    {shade}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

const meta = {
  title: 'Foundations/Colors',
  component: ColorsShowcase,
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof ColorsShowcase>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Palette: Story = {};
