import type { Meta, StoryObj } from '@storybook/react-vite';

interface TypeScaleItem {
  label: string;
  className: string;
  specs: string;
  sample: string;
}

const HEADING_SCALES: TypeScaleItem[] = [
  {
    label: 'Display Giant',
    className: 'text-display-giant',
    specs: 'Rubik · 90px / 98px · 600',
    sample: 'Umaigra',
  },
  {
    label: 'Display Hero',
    className: 'text-display-hero',
    specs: 'Rubik · 68px / 80px · 600',
    sample: 'Turn every lesson into a game!',
  },
  {
    label: 'Heading 1',
    className: 'text-h1',
    specs: 'Rubik · 48px / 60px · 600',
    sample: 'Key Features',
  },
  {
    label: 'Heading 2',
    className: 'text-h2',
    specs: 'Rubik · 38px / 48px · 600',
    sample: 'For Families',
  },
  {
    label: 'Heading 3',
    className: 'text-h3',
    specs: 'Rubik · 28px / 36px · 600',
    sample: 'And more...',
  },
  {
    label: 'Heading 4',
    className: 'text-h4',
    specs: 'Rubik · 20px / 28px · 600',
    sample: 'Live Tournaments & Analytics',
  },
];

const TITLE_AND_BODY_SCALES: TypeScaleItem[] = [
  {
    label: 'Title Base',
    className: 'text-title-base',
    specs: 'Rubik · 16px / 24px · 600',
    sample: 'Choose a template for your classroom',
  },
  {
    label: 'Title Base Regular',
    className: 'text-title-base-regular',
    specs: 'Rubik · 16px / 24px · 400',
    sample: 'Navigation item and step index',
  },
  {
    label: 'Title SM',
    className: 'text-title-sm',
    specs: 'Rubik · 12px / 18px · 600',
    sample: 'Compact badge or micro heading',
  },
  {
    label: 'Body P1',
    className: 'text-body-p1',
    specs: 'Montserrat · 20px / 28px · 400',
    sample: 'Interactive games for your classroom, tablets, and smartboards.',
  },
  {
    label: 'Body P2',
    className: 'text-body-p2',
    specs: 'Montserrat · 16px / 24px · 400',
    sample:
      'Pick games by age, play through levels together with your child, and enjoy learning side by side.',
  },
  {
    label: 'Body P3',
    className: 'text-body-p3',
    specs: 'Montserrat · 12px / 18px · 400',
    sample: 'Over 12,000 games across all subjects.',
  },
  {
    label: 'Body P4',
    className: 'text-body-p4',
    specs: 'Montserrat · 10px / 16px · 400',
    sample: 'Caption and legal metadata text.',
  },
];

const TypographyShowcase = () => (
  <div className="w-full max-w-5xl mx-auto p-6 space-y-12 text-text-neutral">
    <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="rounded-card-sm bg-surface-neutral p-6 border border-border-neutral-subtle space-y-2">
        <span className="text-title-sm text-text-neutral-secondary uppercase tracking-wider">
          Heading Font
        </span>
        <div className="text-h2 font-heading">Rubik</div>
        <p className="text-body-p2 text-text-neutral-secondary">
          Self-hosted via <code>@fontsource/rubik</code> (400, 500, 600, 700).
        </p>
      </div>
      <div className="rounded-card-sm bg-surface-neutral p-6 border border-border-neutral-subtle space-y-2">
        <span className="text-title-sm text-text-neutral-secondary uppercase tracking-wider">
          Body Font
        </span>
        <div className="text-h2 font-body font-semibold">Montserrat</div>
        <p className="text-body-p2 text-text-neutral-secondary">
          Self-hosted via <code>@fontsource/montserrat</code> (400, 500, 600).
        </p>
      </div>
    </section>

    <section className="space-y-4">
      <h2 className="text-h2 text-text-neutral">Display & Headings</h2>
      <div className="divide-y divide-border-neutral-subtle rounded-card-sm bg-surface-neutral border border-border-neutral-subtle">
        {HEADING_SCALES.map((item) => (
          <div key={item.className} className="p-6 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-body-p3 text-text-neutral-secondary">
              <span className="font-heading font-semibold text-text-neutral">
                {item.label}
              </span>
              <div className="flex items-center gap-3">
                <code className="px-2 py-0.5 rounded bg-surface-base font-mono">
                  .{item.className}
                </code>
                <span>{item.specs}</span>
              </div>
            </div>
            <div className={item.className}>{item.sample}</div>
          </div>
        ))}
      </div>
    </section>

    <section className="space-y-4">
      <h2 className="text-h2 text-text-neutral">Titles & Body</h2>
      <div className="divide-y divide-border-neutral-subtle rounded-card-sm bg-surface-neutral border border-border-neutral-subtle">
        {TITLE_AND_BODY_SCALES.map((item) => (
          <div key={item.className} className="p-6 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-body-p3 text-text-neutral-secondary">
              <span className="font-heading font-semibold text-text-neutral">
                {item.label}
              </span>
              <div className="flex items-center gap-3">
                <code className="px-2 py-0.5 rounded bg-surface-base font-mono">
                  .{item.className}
                </code>
                <span>{item.specs}</span>
              </div>
            </div>
            <div className={item.className}>{item.sample}</div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

const meta = {
  title: 'Foundations/Typography',
  component: TypographyShowcase,
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof TypographyShowcase>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TypeScale: Story = {};
