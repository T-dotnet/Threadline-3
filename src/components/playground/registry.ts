/**
 * Component Registry — single source of truth for the UI playground.
 *
 * Source files are imported as raw strings via Vite's `?raw` suffix, which
 * means every snippet shown in the "Code" tab is always the actual file on
 * disk — never a hardcoded duplicate.
 */

import React from 'react';

// ─── Raw source imports (Vite ?raw) ─────────────────────────────────────────
import buttonSrc from '../ui/Button.tsx?raw';
import badgeSrc from '../ui/Badge.tsx?raw';
import cardSrc from '../ui/Card.tsx?raw';
import typographySrc from '../ui/Typography.tsx?raw';
import inputSrc from '../ui/Input.tsx?raw';
import selectSrc from '../ui/Select.tsx?raw';
import modalSrc from '../ui/Modal.tsx?raw';
import toastSrc from '../ui/Toast.tsx?raw';
import tableFooterSrc from '../ui/TableFooter.tsx?raw';
import collapsibleSrc from '../ui/CollapsibleSection.tsx?raw';
import statusBadgeSrc from '../shared/StatusBadge.tsx?raw';
import confidenceBadgeSrc from '../shared/ConfidenceBadge.tsx?raw';
import emptyStateSrc from '../shared/EmptyState.tsx?raw';
import sectionHeaderSrc from '../shared/SectionHeader.tsx?raw';
import sysBadgeSrc from '../shared/SysBadge.tsx?raw';

// ─── Real component imports ──────────────────────────────────────────────────
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../ui/Card';
import { Typography } from '../ui/Typography';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { CollapsibleSection } from '../ui/CollapsibleSection';
import { Modal } from '../ui/Modal';
import { Toast } from '../ui/Toast';
import { TableFooter } from '../ui/TableFooter';
import { StatusBadge } from '../shared/StatusBadge';
import { ConfidenceBadge } from '../shared/ConfidenceBadge';
import { EmptyState } from '../shared/EmptyState';
import { SectionHeader } from '../shared/SectionHeader';
import { SysBadge } from '../shared/SysBadge';
import {
  Plus, Search, Download, Edit2, Trash2, FileText, Inbox,
  ChevronRight, AlertTriangle, Info, Bell, CheckCircle2,
  MoreVertical, User, LayoutDashboard,
} from 'lucide-react';

import type { ComponentEntry, CategoryGroup, TokenEntry } from './types';

// ─── Component Registry ──────────────────────────────────────────────────────

export const REGISTRY: ComponentEntry[] = [

  // ── Button ──────────────────────────────────────────────────────────────
  {
    id: 'button',
    name: 'Button',
    category: 'primitives',
    description: 'A versatile, accessible button with multiple visual variants and sizes. Supports loading states, icons, and disabled behaviour out of the box.',
    status: 'stable',
    sourceFile: 'src/components/ui/Button.tsx',
    sourceCode: buttonSrc,
    importExample: "import { Button } from 'components/ui';",
    tags: ['interactive', 'form', 'action'],
    props: [
      { name: 'variant', type: "'primary' | 'secondary' | 'outline' | 'ghost' | 'brand' | 'danger'", default: "'primary'", description: 'Visual style variant of the button.' },
      { name: 'size',    type: "'sm' | 'md' | 'lg' | 'icon'",                                        default: "'md'",      description: 'Size controls padding and font size.' },
      { name: 'loading', type: 'boolean',                                                              default: 'false',     description: 'Shows a spinning indicator and disables interaction.' },
      { name: 'disabled',type: 'boolean',                                                              default: 'false',     description: 'Disables the button.' },
      { name: 'className',type: 'string',                                                                                   description: 'Additional Tailwind classes merged via cn().' },
    ],
    examples: [
      {
        label: 'Variants',
        description: 'All visual variants in their default (md) size.',
        code: `<Button variant="primary">Primary</Button>
<Button variant="brand">Brand</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="danger">Danger</Button>`,
        render: () => React.createElement('div', { className: 'flex flex-wrap gap-3' },
          React.createElement(Button, { variant: 'primary' }, 'Primary'),
          React.createElement(Button, { variant: 'brand' }, 'Brand'),
          React.createElement(Button, { variant: 'secondary' }, 'Secondary'),
          React.createElement(Button, { variant: 'outline' }, 'Outline'),
          React.createElement(Button, { variant: 'ghost' }, 'Ghost'),
          React.createElement(Button, { variant: 'danger' }, 'Danger'),
        ),
      },
      {
        label: 'Sizes',
        description: 'All size variants with the brand variant.',
        code: `<Button variant="brand" size="sm">Small</Button>
<Button variant="brand" size="md">Medium</Button>
<Button variant="brand" size="lg">Large</Button>
<Button variant="brand" size="icon"><Plus size={18} /></Button>`,
        render: () => React.createElement('div', { className: 'flex flex-wrap items-center gap-3' },
          React.createElement(Button, { variant: 'brand', size: 'sm' }, 'Small'),
          React.createElement(Button, { variant: 'brand', size: 'md' }, 'Medium'),
          React.createElement(Button, { variant: 'brand', size: 'lg' }, 'Large'),
          React.createElement(Button, { variant: 'brand', size: 'icon' }, React.createElement(Plus, { size: 18 })),
        ),
      },
      {
        label: 'With Icons',
        code: `<Button variant="brand"><Plus size={16} /> Add Record</Button>
<Button variant="outline"><Search size={16} /> Search</Button>
<Button variant="ghost"><Download size={16} /> Export</Button>`,
        render: () => React.createElement('div', { className: 'flex flex-wrap gap-3' },
          React.createElement(Button, { variant: 'brand' }, React.createElement(Plus, { size: 16 }), 'Add Record'),
          React.createElement(Button, { variant: 'outline' }, React.createElement(Search, { size: 16 }), 'Search'),
          React.createElement(Button, { variant: 'ghost' }, React.createElement(Download, { size: 16 }), 'Export'),
        ),
      },
      {
        label: 'States',
        code: `<Button loading>Saving…</Button>
<Button disabled>Disabled</Button>`,
        render: () => React.createElement('div', { className: 'flex flex-wrap gap-3' },
          React.createElement(Button, { variant: 'brand', loading: true }, 'Saving…'),
          React.createElement(Button, { variant: 'primary', disabled: true }, 'Disabled'),
        ),
      },
    ],
    notes: {
      accessibility: [
        'Uses a native <button> element — never use a <div> or <span> to fake a button.',
        'Disabled state sets both disabled attr and pointer-events:none; screen readers still announce it.',
        'Loading state also disables the button to prevent double-submission.',
        'Focus ring is rendered via focus-visible, not focus, to avoid showing on mouse click.',
      ],
      keyboard: [
        'Enter / Space — activates the button',
        'Tab — moves focus to next interactive element',
        'Shift+Tab — moves focus to previous interactive element',
      ],
      aria: [
        'Add aria-label when the button contains only an icon (size="icon").',
        'Add aria-busy="true" when loading=true to communicate progress to AT.',
        'If the button opens a dialog, add aria-haspopup="dialog".',
      ],
      usage: [
        'Use "brand" for the primary call-to-action in a view — typically one per screen.',
        'Use "secondary" for secondary actions alongside a brand button.',
        'Use "outline" or "ghost" for tertiary, destructive, or toolbar actions.',
        'Use "danger" sparingly — only for destructive, irreversible actions.',
        'Icon-only buttons must have a tooltip or aria-label.',
      ],
      antiPatterns: [
        'Do not use multiple "brand" buttons in the same area — it dilutes hierarchy.',
        'Do not style a link as a button; use an <a> when navigation is the intent.',
        'Do not disable a button without providing context on why it is disabled.',
      ],
      related: ['Input', 'Select', 'Modal'],
    },
  },

  // ── Badge ────────────────────────────────────────────────────────────────
  {
    id: 'badge',
    name: 'Badge',
    category: 'primitives',
    description: 'Compact label component for status, category, or metadata. Built with class-variance-authority for reliable variant composition.',
    status: 'stable',
    sourceFile: 'src/components/ui/Badge.tsx',
    sourceCode: badgeSrc,
    importExample: "import { Badge } from 'components/ui';",
    tags: ['label', 'status', 'metadata'],
    props: [
      { name: 'variant', type: "'default' | 'brand' | 'success' | 'info' | 'error' | 'soft' | 'outline' | 'ghost'", default: "'default'", description: 'Visual colour style.' },
      { name: 'className', type: 'string', description: 'Extra classes via cn().' },
      { name: 'onClick',  type: '() => void', description: 'Makes the badge interactive (adds cursor-pointer).' },
    ],
    examples: [
      {
        label: 'All Variants',
        code: `<Badge variant="default">Default</Badge>
<Badge variant="brand">Brand</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="info">Info</Badge>
<Badge variant="error">Error</Badge>
<Badge variant="soft">Soft Mono</Badge>
<Badge variant="outline">Outline</Badge>
<Badge variant="ghost">Ghost</Badge>`,
        render: () => React.createElement('div', { className: 'flex flex-wrap gap-2' },
          React.createElement(Badge, { variant: 'default' }, 'Default'),
          React.createElement(Badge, { variant: 'brand' }, 'Brand'),
          React.createElement(Badge, { variant: 'success' }, 'Success'),
          React.createElement(Badge, { variant: 'info' }, 'Info'),
          React.createElement(Badge, { variant: 'error' }, 'Error'),
          React.createElement(Badge, { variant: 'soft' }, 'Soft Mono'),
          React.createElement(Badge, { variant: 'outline' }, 'Outline'),
          React.createElement(Badge, { variant: 'ghost' }, 'Ghost'),
        ),
      },
      {
        label: 'With Icon',
        code: `<Badge variant="success" className="gap-1.5">
  <CheckCircle2 size={12} /> Verified
</Badge>`,
        render: () => React.createElement('div', { className: 'flex flex-wrap gap-2' },
          React.createElement(Badge, { variant: 'success', className: 'gap-1.5 px-3' },
            React.createElement(CheckCircle2, { size: 12 }), 'Verified'),
          React.createElement(Badge, { variant: 'error', className: 'gap-1.5 px-3' },
            React.createElement(AlertTriangle, { size: 12 }), 'Failed'),
          React.createElement(Badge, { variant: 'info', className: 'gap-1.5 px-3' },
            React.createElement(Info, { size: 12 }), 'Processing'),
        ),
      },
      {
        label: 'Custom Sizing',
        code: `<Badge variant="brand" className="text-sm px-4 py-1 rounded-lg">Large Badge</Badge>
<Badge variant="outline" className="text-[10px] px-2 py-0.5">Tiny Badge</Badge>`,
        render: () => React.createElement('div', { className: 'flex flex-wrap items-center gap-3' },
          React.createElement(Badge, { variant: 'brand', className: 'text-sm px-4 py-1 rounded-lg' }, 'Large Badge'),
          React.createElement(Badge, {}, 'Default'),
          React.createElement(Badge, { variant: 'outline', className: 'text-[10px] px-2 py-0.5' }, 'Tiny'),
        ),
      },
    ],
    notes: {
      accessibility: [
        'Badge is rendered as a <div> — it is purely presentational.',
        'Interactive badges (onClick) should be wrapped in a <button> or use role="button" with keyboard handlers.',
        'Do not rely solely on colour to convey meaning; pair with text or icon.',
      ],
      usage: [
        'Use "success/info/error" for status signals with clear semantics.',
        'Use "soft" for code identifiers, IDs, or mono-spaced labels.',
        'Use "outline" for neutral, low-emphasis tags.',
        'Prefer StatusBadge for workflow statuses — it handles icon and label mapping automatically.',
      ],
      antiPatterns: [
        'Avoid using badges as interactive controls — use a Button or Chip pattern instead.',
        'Do not stack more than 3-4 badges in a row without wrapping.',
      ],
      related: ['StatusBadge', 'ConfidenceBadge', 'SysBadge'],
    },
  },

  // ── Typography ────────────────────────────────────────────────────────────
  {
    id: 'typography',
    name: 'Typography',
    category: 'typography',
    description: 'Semantic text component covering all scale levels. Uses the correct font family (serif for headings, sans for body, mono for labels) automatically per variant.',
    status: 'stable',
    sourceFile: 'src/components/ui/Typography.tsx',
    sourceCode: typographySrc,
    importExample: "import { Typography } from 'components/ui';",
    tags: ['text', 'heading', 'label'],
    props: [
      { name: 'variant',  type: "'h1' | 'h2' | 'h3' | 'body' | 'body-sm' | 'label-micro' | 'mono-label' | 'sub'", default: "'body'", description: 'Determines font family, size, weight, and colour.' },
      { name: 'as',       type: 'React.ElementType', description: 'Override the rendered HTML element (e.g. as="p", as="span").' },
      { name: 'className',type: 'string',            description: 'Additional classes via cn().' },
    ],
    examples: [
      {
        label: 'Full Scale',
        code: `<Typography variant="h1">Display / h1 — Frank Ruhl Libre</Typography>
<Typography variant="h2">Section / h2 — Frank Ruhl Libre Medium</Typography>
<Typography variant="h3">Subsection / h3 — Poppins SemiBold</Typography>
<Typography variant="body">Body text for reading. Poppins Regular at 14px.</Typography>
<Typography variant="body-sm">Secondary body. Slightly smaller, secondary colour.</Typography>
<Typography variant="sub">Subtext / meta. Same size as body-sm, used for dates, bylines.</Typography>
<Typography variant="label-micro">MICRO LABEL — 11px, uppercase, tracked</Typography>
<Typography variant="mono-label">mono-label — JetBrains Mono</Typography>`,
        render: () => React.createElement('div', { className: 'space-y-4' },
          React.createElement(Typography, { variant: 'h1' }, 'Display / h1 — Frank Ruhl Libre'),
          React.createElement('div', { className: 'border-t border-divider' }),
          React.createElement(Typography, { variant: 'h2' }, 'Section / h2 — Frank Ruhl Libre Medium'),
          React.createElement(Typography, { variant: 'h3' }, 'Subsection / h3 — Poppins SemiBold'),
          React.createElement(Typography, { variant: 'body' }, 'Body text for regular reading and descriptions. Poppins Regular at 14px, with generous line-height for legibility.'),
          React.createElement(Typography, { variant: 'body-sm' }, 'Small body — secondary colour, 12px. Used for meta, captions, and helper text.'),
          React.createElement(Typography, { variant: 'sub' }, 'Subtext / meta information — dates, bylines, supplemental context.'),
          React.createElement(Typography, { variant: 'label-micro' }, 'MICRO LABEL — 11px, uppercase, wide tracking'),
          React.createElement(Typography, { variant: 'mono-label' }, 'mono-label — JetBrains Mono, 13px'),
        ),
      },
      {
        label: 'Polymorphic "as" prop',
        code: `<Typography variant="h2" as="h1">SEO h1, visual h2</Typography>
<Typography variant="body" as="span">Inline span</Typography>`,
        render: () => React.createElement('div', { className: 'space-y-2' },
          React.createElement(Typography, { variant: 'h2', as: 'h1' }, 'SEO h1, visual h2 — semantic independence from visual hierarchy'),
          React.createElement('p', { className: 'text-sm text-text-secondary' },
            'Next: ', React.createElement(Typography, { variant: 'body', as: 'span', className: 'text-primary font-medium' }, 'inline span element'),
            ' inside prose.'
          ),
        ),
      },
    ],
    notes: {
      accessibility: [
        'Typography does not enforce document heading order — you must ensure h1→h2→h3 hierarchy in the DOM.',
        'Use the "as" prop to decouple visual appearance from semantic HTML when needed.',
        'Never skip heading levels for visual style alone.',
      ],
      usage: [
        'h1 is used once per page for the primary title.',
        'h2 is used for top-level sections.',
        'h3 is used for sub-sections or card titles.',
        '"body" is the default for prose and descriptions.',
        '"label-micro" is ideal for column headers, form labels, and category tags.',
        '"mono-label" is ideal for IDs, codes, and technical identifiers.',
      ],
      antiPatterns: [
        'Do not use h1 variant inside a card or sidebar — it creates false document structure.',
        'Do not style body text with h3 just for visual size — use className for size overrides.',
      ],
      related: ['SectionHeader'],
    },
  },

  // ── Input ────────────────────────────────────────────────────────────────
  {
    id: 'input',
    name: 'Input',
    category: 'inputs',
    description: 'Text input field with consistent focus ring and disabled state. A thin, styled wrapper around <input> that spreads all native HTML attributes.',
    status: 'stable',
    sourceFile: 'src/components/ui/Input.tsx',
    sourceCode: inputSrc,
    importExample: "import { Input } from 'components/ui';",
    tags: ['form', 'text', 'field'],
    props: [
      { name: '...InputHTMLAttributes', type: 'React.InputHTMLAttributes<HTMLInputElement>', description: 'All native <input> attributes are spread through (type, placeholder, value, onChange, etc.).' },
      { name: 'className', type: 'string', description: 'Extra classes via cn().' },
    ],
    examples: [
      {
        label: 'Variants',
        code: `<Input placeholder="Default input" />
<Input placeholder="Disabled input" disabled />
<Input type="password" placeholder="Password" />
<Input type="search" placeholder="Search records…" />`,
        render: () => React.createElement('div', { className: 'space-y-3 max-w-sm' },
          React.createElement(Input, { placeholder: 'Default input' }),
          React.createElement(Input, { placeholder: 'Disabled input', disabled: true }),
          React.createElement(Input, { type: 'password', placeholder: 'Password' }),
          React.createElement(Input, { type: 'search', placeholder: 'Search records…' }),
        ),
      },
      {
        label: 'With Icon Prefix (Compose Pattern)',
        code: `<div className="relative">
  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
  <Input className="pl-9" placeholder="Search clients…" />
</div>`,
        render: () => React.createElement('div', { className: 'relative max-w-sm' },
          React.createElement(Search, { size: 16, className: 'absolute left-3 top-1/2 -translate-y-1/2 text-gray-400' }),
          React.createElement(Input, { className: 'pl-9', placeholder: 'Search clients…' }),
        ),
      },
    ],
    notes: {
      accessibility: [
        'Always pair with a visible <label> or aria-label — a placeholder alone is not sufficient.',
        'Error states should use aria-invalid="true" and aria-describedby pointing to the error message.',
        'Disabled inputs are announced as "dimmed" by screen readers — provide context on why.',
      ],
      keyboard: [
        'Tab — focuses the input',
        'Shift+Tab — moves focus backwards',
        'The input receives all native keyboard interactions (typing, selection, etc.)',
      ],
      aria: [
        'aria-required="true" for required fields',
        'aria-invalid="true" + aria-describedby for error states',
        'aria-autocomplete for inputs with suggestions',
      ],
      usage: [
        'Use for free-text entry — names, emails, search queries.',
        'Compose with a label element above or the Select component for constrained choices.',
      ],
      antiPatterns: [
        'Do not use a plain <input> in new UI — always use this component for consistent focus rings.',
        'Do not use placeholder text as the label — it disappears on input.',
      ],
      related: ['Select', 'Button'],
    },
  },

  // ── Select ───────────────────────────────────────────────────────────────
  {
    id: 'select',
    name: 'Select',
    category: 'inputs',
    description: 'Styled native <select> dropdown with floating label, custom chevron, and focus state matching the Input component.',
    status: 'stable',
    sourceFile: 'src/components/ui/Select.tsx',
    sourceCode: selectSrc,
    importExample: "import { Select } from 'components/ui';",
    tags: ['form', 'dropdown', 'field'],
    props: [
      { name: 'label',   type: 'string',  description: 'Floating label shown above the select border.' },
      { name: '...SelectHTMLAttributes', type: 'React.SelectHTMLAttributes<HTMLSelectElement>', description: 'All native <select> attributes.' },
    ],
    examples: [
      {
        label: 'With Label',
        code: `<Select label="Status">
  <option>Approved</option>
  <option>In Review</option>
  <option>Draft</option>
</Select>`,
        render: () => React.createElement('div', { className: 'max-w-xs' },
          React.createElement(Select, { label: 'Status' },
            React.createElement('option', null, 'Approved'),
            React.createElement('option', null, 'In Review'),
            React.createElement('option', null, 'Draft'),
          ),
        ),
      },
      {
        label: 'Without Label',
        code: `<Select>
  <option>Last 7 Days</option>
  <option>Last 30 Days</option>
  <option>Custom Range</option>
</Select>`,
        render: () => React.createElement('div', { className: 'max-w-xs' },
          React.createElement(Select, null,
            React.createElement('option', null, 'Last 7 Days'),
            React.createElement('option', null, 'Last 30 Days'),
            React.createElement('option', null, 'Custom Range'),
          ),
        ),
      },
    ],
    notes: {
      accessibility: [
        'Uses a native <select> element — fully accessible by default.',
        'The floating label uses a <span>, not a <label> — ensure aria-label is present on the <select> if the label is not associated via htmlFor.',
        'Disabled state is fully supported via the native disabled attribute.',
      ],
      usage: [
        'Use for constrained choices with 3–15 options.',
        'For binary on/off, prefer a toggle or checkbox.',
        'For more than 15 options, consider a searchable combobox pattern.',
      ],
      related: ['Input'],
    },
  },

  // ── Card ─────────────────────────────────────────────────────────────────
  {
    id: 'card',
    name: 'Card',
    category: 'containers',
    description: 'Surface container with three visual depth variants. Ships with composable sub-components: CardHeader, CardTitle, CardDescription, CardContent, CardFooter.',
    status: 'stable',
    sourceFile: 'src/components/ui/Card.tsx',
    sourceCode: cardSrc,
    importExample: "import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from 'components/ui';",
    tags: ['layout', 'surface', 'container'],
    props: [
      { name: 'variant', type: "'default' | 'outline' | 'glass'", default: "'default'", description: 'Visual depth. default has shadow, outline is transparent, glass has backdrop-blur.' },
      { name: 'className', type: 'string', description: 'Extra classes via cn().' },
    ],
    examples: [
      {
        label: 'Variants',
        code: `<Card variant="default" className="p-6">Default (shadow + border)</Card>
<Card variant="outline" className="p-6">Outline (transparent background)</Card>
<Card variant="glass" className="p-6">Glass (backdrop blur)</Card>`,
        render: () => React.createElement('div', { className: 'grid gap-4' },
          React.createElement(Card, { variant: 'default', className: 'p-6' },
            React.createElement(Typography, { variant: 'h3' }, 'Default Card'),
            React.createElement(Typography, { variant: 'body-sm', className: 'mt-1' }, 'Shadow + border. Standard surface for content grouping.'),
          ),
          React.createElement(Card, { variant: 'outline', className: 'p-6' },
            React.createElement(Typography, { variant: 'h3' }, 'Outline Card'),
            React.createElement(Typography, { variant: 'body-sm', className: 'mt-1' }, 'Transparent background, border only. Lightweight grouping.'),
          ),
          React.createElement(Card, { variant: 'glass', className: 'p-6' },
            React.createElement(Typography, { variant: 'h3' }, 'Glass Card'),
            React.createElement(Typography, { variant: 'body-sm', className: 'mt-1' }, 'Backdrop blur. For overlaid panels on rich backgrounds.'),
          ),
        ),
      },
      {
        label: 'Composed with Sub-components',
        code: `<Card>
  <CardHeader>
    <CardTitle>Assessment Overview</CardTitle>
    <CardDescription>Review the clinical signals from Session #1244.</CardDescription>
  </CardHeader>
  <CardContent>
    <p className="text-sm text-text-secondary">12 signals detected. 3 flagged for review.</p>
  </CardContent>
  <CardFooter className="gap-3">
    <Button variant="ghost" size="sm">Dismiss</Button>
    <Button variant="brand" size="sm">Review Now</Button>
  </CardFooter>
</Card>`,
        render: () => React.createElement(Card, { className: 'max-w-md' },
          React.createElement(CardHeader, null,
            React.createElement(CardTitle, null, 'Assessment Overview'),
            React.createElement(CardDescription, null, 'Review the clinical signals from Session #1244.'),
          ),
          React.createElement(CardContent, null,
            React.createElement('p', { className: 'text-sm text-text-secondary' }, '12 signals detected. 3 flagged for review.'),
          ),
          React.createElement(CardFooter, { className: 'gap-3' },
            React.createElement(Button, { variant: 'ghost', size: 'sm' }, 'Dismiss'),
            React.createElement(Button, { variant: 'brand', size: 'sm' }, 'Review Now'),
          ),
        ),
      },
    ],
    notes: {
      usage: [
        'Use "default" for most content cards — dashboards, list items, form sections.',
        'Use "outline" inside already-elevated surfaces to avoid stacked shadows.',
        'Use "glass" sparingly — only where a blurred background makes visual sense.',
      ],
      antiPatterns: [
        'Do not nest cards inside cards more than one level deep.',
        'Do not place cards with different variants side-by-side without intent.',
      ],
      related: ['CollapsibleSection', 'Modal'],
    },
  },

  // ── CollapsibleSection ───────────────────────────────────────────────────
  {
    id: 'collapsible-section',
    name: 'CollapsibleSection',
    category: 'containers',
    description: 'Accordion-style panel with a coloured indicator dot, optional header action slot, and pinnable open state via noCollapse.',
    status: 'stable',
    sourceFile: 'src/components/ui/CollapsibleSection.tsx',
    sourceCode: collapsibleSrc,
    importExample: "import { CollapsibleSection } from 'components/ui/CollapsibleSection';",
    tags: ['accordion', 'disclosure', 'panel'],
    props: [
      { name: 'title',         type: 'string',          required: true,  description: 'Section title shown in the header.' },
      { name: 'defaultOpen',   type: 'boolean',         default: 'true', description: 'Whether the section starts open.' },
      { name: 'noCollapse',    type: 'boolean',         default: 'false',description: 'Pins the section open (removes toggle button).' },
      { name: 'bg',            type: 'string',          default: "'bg-white'", description: 'Tailwind background class for the container.' },
      { name: 'headerAction',  type: 'React.ReactNode',                  description: 'Slot for action buttons in the header.' },
      { name: 'indicatorColor',type: 'string',                            description: 'Override the indicator dot colour.' },
    ],
    examples: [
      {
        label: 'Default',
        code: `<CollapsibleSection title="Clinical Notes">
  <p className="text-sm text-text-secondary">Section content goes here.</p>
</CollapsibleSection>`,
        render: () => React.createElement(CollapsibleSection, { title: 'Clinical Notes' },
          React.createElement('p', { className: 'text-sm text-text-secondary' }, 'Collapsible content goes here. Click the header to collapse.'),
        ),
      },
      {
        label: 'With Header Action',
        code: `<CollapsibleSection
  title="Documents"
  headerAction={<Button variant="ghost" size="sm"><Plus size={14} /> Add</Button>}
>
  <p className="text-sm text-text-secondary">Uploaded documents appear here.</p>
</CollapsibleSection>`,
        render: () => React.createElement(CollapsibleSection, {
          title: 'Documents',
          headerAction: React.createElement(Button, { variant: 'ghost', size: 'sm' }, React.createElement(Plus, { size: 14 }), 'Add'),
        },
          React.createElement('p', { className: 'text-sm text-text-secondary' }, 'Uploaded documents appear here.'),
        ),
      },
      {
        label: 'Non-collapsible',
        code: `<CollapsibleSection title="Required Information" noCollapse>
  <p className="text-sm text-text-secondary">This section cannot be collapsed.</p>
</CollapsibleSection>`,
        render: () => React.createElement(CollapsibleSection, { title: 'Required Information', noCollapse: true },
          React.createElement('p', { className: 'text-sm text-text-secondary' }, 'This section cannot be collapsed.'),
        ),
      },
    ],
    notes: {
      accessibility: [
        'The toggle button has role="button" semantics via a native <button> element.',
        'Consider adding aria-expanded to the trigger for screen reader compatibility.',
      ],
      keyboard: [
        'Enter / Space — toggles open/close state',
        'Tab — moves focus to the header action or next element',
      ],
      related: ['Card', 'Modal'],
    },
  },

  // ── Modal ────────────────────────────────────────────────────────────────
  {
    id: 'modal',
    name: 'Modal',
    category: 'overlays',
    description: 'Animated dialog overlay with backdrop blur. Uses Motion/React for enter/exit animations. Accepts optional title, scrollable body, and a footer action slot.',
    status: 'stable',
    sourceFile: 'src/components/ui/Modal.tsx',
    sourceCode: modalSrc,
    importExample: "import { Modal } from 'components/ui';",
    tags: ['dialog', 'overlay', 'popup'],
    props: [
      { name: 'isOpen',    type: 'boolean',          required: true,  description: 'Controls visibility.' },
      { name: 'onClose',   type: '() => void',       required: true,  description: 'Called when backdrop or X button is clicked.' },
      { name: 'title',     type: 'string',                             description: 'Modal header title. If omitted, no header is rendered.' },
      { name: 'width',     type: 'number | string',  default: '520',  description: 'CSS width of the modal panel.' },
      { name: 'footer',    type: 'React.ReactNode',                   description: 'Footer slot — typically action buttons.' },
      { name: 'className', type: 'string',                             description: 'Extra classes on the modal panel.' },
    ],
    examples: [
      {
        label: 'Standard Dialog',
        code: `const [open, setOpen] = useState(false);

<Button variant="outline" onClick={() => setOpen(true)}>Open Modal</Button>

<Modal
  isOpen={open}
  onClose={() => setOpen(false)}
  title="Confirm Action"
  footer={
    <>
      <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
      <Button variant="brand" onClick={() => setOpen(false)}>Confirm</Button>
    </>
  }
>
  <Typography variant="body">Are you sure you want to proceed?</Typography>
</Modal>`,
        render: () => {
          const [open, setOpen] = React.useState(false);
          return React.createElement('div', null,
            React.createElement(Button, { variant: 'outline', onClick: () => setOpen(true) }, 'Open Modal'),
            React.createElement(Modal, {
              isOpen: open,
              onClose: () => setOpen(false),
              title: 'Confirm Action',
              footer: React.createElement('div', { className: 'flex gap-3' },
                React.createElement(Button, { variant: 'ghost', onClick: () => setOpen(false) }, 'Cancel'),
                React.createElement(Button, { variant: 'brand', onClick: () => setOpen(false) }, 'Confirm'),
              ),
            },
              React.createElement(Typography, { variant: 'body' }, 'Are you sure you want to proceed with this action? This cannot be undone.'),
            ),
          );
        },
      },
    ],
    notes: {
      accessibility: [
        'Add role="dialog" and aria-modal="true" to the modal panel.',
        'Focus should be trapped inside the modal when open.',
        'Focus should return to the trigger element when the modal closes.',
        'Pressing Escape should close the modal — add a keydown listener for this.',
      ],
      aria: [
        'aria-labelledby pointing to the modal title id',
        'aria-describedby pointing to the modal body if it describes the purpose',
      ],
      usage: [
        'Use modals for confirmation dialogs, forms, and focused tasks that interrupt the main flow.',
        'Keep modal content concise — if content requires scrolling, consider a drawer or full page instead.',
        'Always provide a way to dismiss without completing the action (Cancel or close button).',
      ],
      antiPatterns: [
        'Do not nest modals inside other modals.',
        'Do not use a modal for non-critical information that could be inline.',
        'Do not auto-focus destructive buttons — focus Cancel or a neutral element.',
      ],
      related: ['Button', 'Card'],
    },
  },

  // ── Toast ────────────────────────────────────────────────────────────────
  {
    id: 'toast',
    name: 'Toast',
    category: 'feedback',
    description: 'Animated notification that slides up from the bottom. Fixed position, auto-dismisses based on external state. Currently styled for success confirmation.',
    status: 'stable',
    sourceFile: 'src/components/ui/Toast.tsx',
    sourceCode: toastSrc,
    importExample: "import { Toast } from 'components/ui/Toast';",
    tags: ['notification', 'feedback', 'alert'],
    props: [
      { name: 'message',  type: 'string',  required: true, description: 'Text shown in the toast notification.' },
      { name: 'visible',  type: 'boolean', required: true, description: 'Controls visibility with AnimatePresence animation.' },
    ],
    examples: [
      {
        label: 'Interactive Demo',
        code: `const [visible, setVisible] = useState(false);

const show = () => {
  setVisible(true);
  setTimeout(() => setVisible(false), 2500);
};

<Button variant="brand" onClick={show}>Save Record</Button>
<Toast message="Record saved successfully" visible={visible} />`,
        render: () => {
          const [visible, setVisible] = React.useState(false);
          const show = () => {
            setVisible(true);
            setTimeout(() => setVisible(false), 2500);
          };
          return React.createElement('div', { className: 'relative' },
            React.createElement(Button, { variant: 'brand', onClick: show }, 'Save Record'),
            React.createElement('div', { className: 'absolute left-0 bottom-12 pointer-events-none' },
              visible && React.createElement('div', {
                className: 'bg-success text-white px-6 py-3 rounded-lg shadow-xl flex items-center gap-2 text-sm font-medium animate-in fade-in slide-in-from-bottom-2'
              },
                React.createElement(CheckCircle2, { size: 16, strokeWidth: 3 }),
                'Record saved successfully'
              ),
            ),
          );
        },
      },
    ],
    notes: {
      usage: [
        'Use for brief, auto-dismissing success or error confirmations.',
        'Drive visibility via a timer: show on action, hide after ~2.5s.',
        'For persistent or critical errors, use an inline error message instead.',
      ],
      accessibility: [
        'Add role="status" and aria-live="polite" to the toast container for screen reader announcements.',
      ],
      antiPatterns: [
        'Do not show multiple toasts simultaneously.',
        'Do not use toasts for destructive confirmations — use a Modal instead.',
      ],
      related: ['Modal', 'EmptyState'],
    },
  },

  // ── TableFooter ──────────────────────────────────────────────────────────
  {
    id: 'table-footer',
    name: 'TableFooter',
    category: 'data-display',
    description: 'Pagination control bar for data tables. Shows current page range, rows-per-page selector with animated dropdown, and previous/next navigation.',
    status: 'stable',
    sourceFile: 'src/components/ui/TableFooter.tsx',
    sourceCode: tableFooterSrc,
    importExample: "import { TableFooter } from 'components/ui';",
    tags: ['table', 'pagination', 'data'],
    props: [
      { name: 'page',    type: 'number',                          required: true, description: 'Current zero-based page index.' },
      { name: 'setPage', type: '(page: number | ((p: number) => number)) => void', required: true, description: 'Page setter.' },
      { name: 'rpp',     type: 'number',                          required: true, description: 'Current rows-per-page value.' },
      { name: 'setRpp',  type: '(rpp: number) => void',           required: true, description: 'Rows-per-page setter.' },
      { name: 'total',   type: 'number',                          required: true, description: 'Total number of pages.' },
      { name: 's',       type: 'number',                          required: true, description: 'Start row index (1-based, for display).' },
      { name: 'e',       type: 'number',                          required: true, description: 'End row index (for display).' },
      { name: 'count',   type: 'number',                          required: true, description: 'Total row count.' },
    ],
    examples: [
      {
        label: 'Live Pagination',
        code: `const [page, setPage] = useState(0);
const [rpp, setRpp] = useState(10);
const total = Math.ceil(count / rpp);
const s = page * rpp + 1;
const e = Math.min(s + rpp - 1, count);

<TableFooter page={page} setPage={setPage} rpp={rpp} setRpp={setRpp}
  total={total} s={s} e={e} count={count} />`,
        render: () => {
          const [page, setPage] = React.useState(0);
          const [rpp, setRpp] = React.useState(10);
          const count = 47;
          const total = Math.ceil(count / rpp);
          const s = page * rpp + 1;
          const e = Math.min(s + rpp - 1, count);
          return React.createElement('div', { className: 'border border-divider rounded-xl overflow-hidden' },
            React.createElement('div', { className: 'p-6 text-sm text-text-secondary bg-gray-50/50 flex items-center justify-center h-20' },
              `Showing rows ${s}–${e} of ${count} (page ${page + 1} of ${total})`
            ),
            React.createElement(TableFooter, {
              page, setPage, rpp, setRpp, total, s, e, count,
            }),
          );
        },
      },
    ],
    notes: {
      usage: [
        'Place directly below the table, flush with its border.',
        'Compute s and e outside — the component only handles display and navigation.',
        'Options available: 5, 10, 25, 50 rows per page.',
      ],
      related: ['Button', 'Typography'],
    },
  },

  // ── StatusBadge ──────────────────────────────────────────────────────────
  {
    id: 'status-badge',
    name: 'StatusBadge',
    category: 'domain',
    description: 'Domain-aware badge that maps workflow status strings to colours and icons automatically. Covers 15 clinical workflow states.',
    status: 'stable',
    sourceFile: 'src/components/shared/StatusBadge.tsx',
    sourceCode: statusBadgeSrc,
    importExample: "import { StatusBadge } from 'components/shared/StatusBadge';",
    tags: ['status', 'workflow', 'clinical'],
    props: [
      { name: 'status',   type: 'string',   required: true,  description: 'Workflow status key (case-insensitive, hyphenated).' },
      { name: 'label',    type: 'string',                    description: 'Override the default label text.' },
      { name: 'showIcon', type: 'boolean',  default: 'true', description: 'Show or hide the status icon.' },
      { name: 'onClick',  type: '() => void',                description: 'Makes the badge clickable.' },
    ],
    examples: [
      {
        label: 'All Statuses',
        code: `<StatusBadge status="approved" />
<StatusBadge status="in-progress" />
<StatusBadge status="completed" />
<StatusBadge status="conflicts-unresolved" />
<StatusBadge status="missing" />
<StatusBadge status="not-started" />
<StatusBadge status="processing" />
<StatusBadge status="draft" />
<StatusBadge status="deprecated" />`,
        render: () => React.createElement('div', { className: 'flex flex-wrap gap-2' },
          React.createElement(StatusBadge, { status: 'approved' }),
          React.createElement(StatusBadge, { status: 'in-progress' }),
          React.createElement(StatusBadge, { status: 'completed' }),
          React.createElement(StatusBadge, { status: 'conflicts-unresolved' }),
          React.createElement(StatusBadge, { status: 'missing' }),
          React.createElement(StatusBadge, { status: 'not-started' }),
          React.createElement(StatusBadge, { status: 'processing' }),
          React.createElement(StatusBadge, { status: 'draft' }),
          React.createElement(StatusBadge, { status: 'deprecated' }),
          React.createElement(StatusBadge, { status: 'new' }),
          React.createElement(StatusBadge, { status: 'optional' }),
          React.createElement(StatusBadge, { status: 'ready' }),
        ),
      },
      {
        label: 'No Icon / Custom Label',
        code: `<StatusBadge status="approved" showIcon={false} />
<StatusBadge status="in-progress" label="Under Review" />`,
        render: () => React.createElement('div', { className: 'flex flex-wrap gap-2' },
          React.createElement(StatusBadge, { status: 'approved', showIcon: false }),
          React.createElement(StatusBadge, { status: 'in-progress', label: 'Under Review' }),
        ),
      },
    ],
    notes: {
      usage: [
        'Always use StatusBadge for workflow states — never raw Badge with manual colours.',
        'The status string is normalised (lowercased, spaces → hyphens) before lookup.',
        'Unknown status keys fall back to "not-started" styling.',
      ],
      antiPatterns: [
        'Do not hardcode status colours or icons in feature code — centralise in StatusBadge.',
      ],
      related: ['Badge', 'ConfidenceBadge'],
    },
  },

  // ── ConfidenceBadge ──────────────────────────────────────────────────────
  {
    id: 'confidence-badge',
    name: 'ConfidenceBadge',
    category: 'domain',
    description: 'Clinical confidence level indicator (high / medium / low) with semantic colour coding. Compliance-relevant — do not alter colour mapping without updating test protocol S9-B.',
    status: 'stable',
    sourceFile: 'src/components/shared/ConfidenceBadge.tsx',
    sourceCode: confidenceBadgeSrc,
    importExample: "import { ConfidenceBadge, mapScoreToConfidence } from 'components/shared/ConfidenceBadge';",
    tags: ['clinical', 'confidence', 'compliance'],
    props: [
      { name: 'confidence', type: "'high' | 'medium' | 'low'", required: true, description: 'Confidence level.' },
      { name: 'showIcon',   type: 'boolean', default: 'true',              description: 'Show or hide the status icon.' },
      { name: 'className',  type: 'string',                                  description: 'Extra classes.' },
    ],
    examples: [
      {
        label: 'All Levels',
        code: `<ConfidenceBadge confidence="high" />
<ConfidenceBadge confidence="medium" />
<ConfidenceBadge confidence="low" />`,
        render: () => React.createElement('div', { className: 'flex flex-wrap gap-2' },
          React.createElement(ConfidenceBadge, { confidence: 'high' }),
          React.createElement(ConfidenceBadge, { confidence: 'medium' }),
          React.createElement(ConfidenceBadge, { confidence: 'low' }),
        ),
      },
      {
        label: 'mapScoreToConfidence utility',
        code: `import { mapScoreToConfidence } from 'components/shared/ConfidenceBadge';

mapScoreToConfidence(0.85) // → 'high'
mapScoreToConfidence(0.55) // → 'medium'
mapScoreToConfidence(0.2)  // → 'low'`,
        render: () => React.createElement('div', { className: 'space-y-2 font-mono text-sm' },
          ...[0.9, 0.6, 0.15].map(score =>
            React.createElement('div', { key: score, className: 'flex items-center gap-3' },
              React.createElement('span', { className: 'text-text-secondary w-10' }, score),
              React.createElement(ChevronRight, { size: 14, className: 'text-gray-300' }),
              React.createElement(ConfidenceBadge, {
                confidence: score >= 0.75 ? 'high' : score >= 0.4 ? 'medium' : 'low',
              }),
            ),
          ),
        ),
      },
    ],
    notes: {
      accessibility: [
        'Colour alone does not convey confidence — icon + label text ensure accessibility.',
        '⚠️ REGULATORY: Colour mapping is test-basis for Scenario S9-B (RISK-009). Do not change without updating the test protocol.',
      ],
      antiPatterns: [
        'Do not override the variant colours of ConfidenceBadge.',
        'Do not use Badge directly for confidence — always use ConfidenceBadge.',
      ],
      related: ['StatusBadge', 'Badge'],
    },
  },

  // ── EmptyState ───────────────────────────────────────────────────────────
  {
    id: 'empty-state',
    name: 'EmptyState',
    category: 'feedback',
    description: 'Full-width placeholder for empty list or zero-data views. Shows an icon, title, description, and an optional primary CTA button.',
    status: 'stable',
    sourceFile: 'src/components/shared/EmptyState.tsx',
    sourceCode: emptyStateSrc,
    importExample: "import { EmptyState } from 'components/shared/EmptyState';",
    tags: ['empty', 'placeholder', 'zero-state'],
    props: [
      { name: 'icon',        type: 'LucideIcon', required: true, description: 'Lucide icon component (not an instance).' },
      { name: 'title',       type: 'string',     required: true, description: 'Primary heading.' },
      { name: 'description', type: 'string',     required: true, description: 'Supporting text beneath the title.' },
      { name: 'actionLabel', type: 'string',                    description: 'CTA button label. If omitted, no button is rendered.' },
      { name: 'onAction',    type: '() => void',                description: 'CTA button click handler.' },
    ],
    examples: [
      {
        label: 'With Action',
        code: `<EmptyState
  icon={FileText}
  title="No Documents Uploaded"
  description="Drag and drop medical records or click to upload."
  actionLabel="Upload Document"
  onAction={() => openUploader()}
/>`,
        render: () => React.createElement(EmptyState, {
          icon: FileText,
          title: 'No Documents Uploaded',
          description: 'Drag and drop medical records or click to upload your first document.',
          actionLabel: 'Upload Document',
          onAction: () => {},
        }),
      },
      {
        label: 'Without Action (read-only context)',
        code: `<EmptyState
  icon={Inbox}
  title="No Messages"
  description="You're all caught up — no pending messages."
/>`,
        render: () => React.createElement(EmptyState, {
          icon: Inbox,
          title: 'No Messages',
          description: "You're all caught up — no pending messages.",
        }),
      },
    ],
    notes: {
      usage: [
        'Place EmptyState where a list or table would normally render when count === 0.',
        'The icon should metaphorically represent the missing content type.',
        'Only include the CTA if the user can directly add content from this view.',
      ],
      antiPatterns: [
        'Do not use EmptyState for error states — use an inline error banner instead.',
        'Do not use a generic "No data" message without context.',
      ],
      related: ['Card', 'Toast'],
    },
  },

  // ── SectionHeader ────────────────────────────────────────────────────────
  {
    id: 'section-header',
    name: 'SectionHeader',
    category: 'layout',
    description: 'Page or section title row with optional subtitle and right-aligned actions slot. Responsive: stacks vertically on small screens.',
    status: 'stable',
    sourceFile: 'src/components/shared/SectionHeader.tsx',
    sourceCode: sectionHeaderSrc,
    importExample: "import { SectionHeader } from 'components/shared/SectionHeader';",
    tags: ['layout', 'header', 'page-title'],
    props: [
      { name: 'title',    type: 'string',          required: true, description: 'Main heading text.' },
      { name: 'subtitle', type: 'React.ReactNode',                description: 'Supporting text or custom node beneath the title.' },
      { name: 'actions',  type: 'React.ReactNode',                description: 'Right-aligned slot for buttons or controls.' },
      { name: 'small',    type: 'boolean',                        description: 'Uses h3 instead of h2; useful inside cards.' },
    ],
    examples: [
      {
        label: 'Full Header',
        code: `<SectionHeader
  title="Clinical Conditions"
  subtitle="13 guidelines across 8 categories"
  actions={
    <>
      <Button variant="outline" size="sm"><Download size={14} /> Export</Button>
      <Button variant="brand" size="sm"><Plus size={14} /> Add Condition</Button>
    </>
  }
/>`,
        render: () => React.createElement(SectionHeader, {
          title: 'Clinical Conditions',
          subtitle: '13 guidelines across 8 categories',
          actions: React.createElement('div', { className: 'flex gap-2' },
            React.createElement(Button, { variant: 'outline', size: 'sm' }, React.createElement(Download, { size: 14 }), 'Export'),
            React.createElement(Button, { variant: 'brand', size: 'sm' }, React.createElement(Plus, { size: 14 }), 'Add Condition'),
          ),
        }),
      },
      {
        label: 'Small Variant (inside card)',
        code: `<SectionHeader title="Diagnostic Units" small />`,
        render: () => React.createElement(Card, { className: 'p-6' },
          React.createElement(SectionHeader, { title: 'Diagnostic Units', small: true,
            subtitle: 'Within-card section header',
            actions: React.createElement(Button, { variant: 'ghost', size: 'sm' }, React.createElement(Edit2, { size: 14 }), 'Edit'),
          }),
        ),
      },
    ],
    notes: {
      usage: [
        'Use as the top-most element in a workspace or route view.',
        'Keep subtitle to one line — use Typography for longer descriptions.',
        'Actions slot is right-aligned with flex-row; wrap in a flex div if multiple buttons.',
      ],
      related: ['Typography', 'Button'],
    },
  },

  // ── SysBadge ────────────────────────────────────────────────────────────
  {
    id: 'sys-badge',
    name: 'SysBadge',
    category: 'domain',
    description: 'AI Insights indicator badge. Signals that content was generated or enhanced by the AI analysis pipeline.',
    status: 'stable',
    sourceFile: 'src/components/shared/SysBadge.tsx',
    sourceCode: sysBadgeSrc,
    importExample: "import { SysBadge } from 'components/shared/SysBadge';",
    tags: ['ai', 'system', 'indicator'],
    props: [
      { name: 'className', type: 'string', description: 'Extra classes.' },
    ],
    examples: [
      {
        label: 'Default',
        code: `<SysBadge />`,
        render: () => React.createElement('div', { className: 'flex items-center gap-3' },
          React.createElement(Typography, { variant: 'body-sm' }, 'Confidence analysis'),
          React.createElement(SysBadge),
        ),
      },
    ],
    notes: {
      usage: [
        'Place inline next to AI-generated content labels.',
        'Do not use for human-authored content.',
      ],
      related: ['ConfidenceBadge', 'Badge'],
    },
  },
];

// ─── Category Groups ─────────────────────────────────────────────────────────

export const CATEGORIES: CategoryGroup[] = [
  { id: 'foundations', label: 'Foundations',    componentIds: [] },
  { id: 'typography',  label: 'Typography',     componentIds: ['typography'] },
  { id: 'primitives',  label: 'Primitives',     componentIds: ['button', 'badge'] },
  { id: 'inputs',      label: 'Inputs',         componentIds: ['input', 'select'] },
  { id: 'containers',  label: 'Containers',     componentIds: ['card', 'collapsible-section'] },
  { id: 'overlays',    label: 'Overlays',       componentIds: ['modal'] },
  { id: 'feedback',    label: 'Feedback',       componentIds: ['toast', 'empty-state'] },
  { id: 'data-display',label: 'Data Display',   componentIds: ['table-footer'] },
  { id: 'layout',      label: 'Layout',         componentIds: ['section-header'] },
  { id: 'domain',      label: 'Domain / Shared',componentIds: ['status-badge', 'confidence-badge', 'sys-badge'] },
];

// ─── Design Token Definitions ─────────────────────────────────────────────────

export const COLOR_TOKENS: TokenEntry[] = [
  { name: 'primary',          value: '#06302c', cssVar: '--color-primary',        description: 'Brand green — primary actions, focus rings' },
  { name: 'primary-light',    value: '#e8f0ef', cssVar: '--color-primary-light',   description: 'Brand tint — hover states, backgrounds' },
  { name: 'success',          value: '#388e3c', cssVar: '--color-success',         description: 'Positive / confirmed states' },
  { name: 'success-mid',      value: '#8bc34a', cssVar: '--color-success-mid',     description: 'Success accent' },
  { name: 'success-light',    value: '#ecf2eb', cssVar: '--color-success-light',   description: 'Success background tint' },
  { name: 'info',             value: '#03a9f4', cssVar: '--color-info',            description: 'Informational / in-progress states' },
  { name: 'info-light',       value: '#e9f2f9', cssVar: '--color-info-light',      description: 'Info background tint' },
  { name: 'error',            value: '#f44336', cssVar: '--color-error',           description: 'Destructive / failure states' },
  { name: 'error-light',      value: '#ffd9e8', cssVar: '--color-error-light',     description: 'Error background tint' },
  { name: 'warning',          value: '#ff9800', cssVar: '--color-warning',         description: 'Warning / attention states' },
  { name: 'gray-muted',       value: '#b0adad', cssVar: '--color-gray-muted',      description: 'Muted text, disabled icons' },
  { name: 'gray-light',       value: '#f0efef', cssVar: '--color-gray-light',      description: 'Subtle backgrounds, table stripes' },
  { name: 'text-primary',     value: '#0f172a', cssVar: '--color-text-primary',    description: 'Primary text colour' },
  { name: 'text-secondary',   value: 'rgba(15,23,42,0.6)', cssVar: '--color-text-secondary', description: 'Secondary / helper text' },
  { name: 'divider',          value: 'rgba(0,0,0,0.12)', cssVar: '--color-divider', description: 'Borders, dividers, subtle separators' },
  { name: 'workspace-bg',     value: '#fcfcfc', cssVar: '--color-workspace-bg',    description: 'App background' },
  { name: 'surface',          value: '#ffffff', cssVar: '--color-surface',         description: 'Card / panel surfaces' },
  { name: 'avatar-bg',        value: '#e4e0dc', cssVar: '--color-avatar-bg',       description: 'Avatar placeholder background' },
];

export const TYPOGRAPHY_TOKENS: TokenEntry[] = [
  { name: 'font-sans',  value: 'Poppins',          cssVar: '--font-sans',  description: 'Body text, labels, UI elements' },
  { name: 'font-serif', value: 'Frank Ruhl Libre',  cssVar: '--font-serif', description: 'Display headings (h1, h2)' },
  { name: 'font-mono',  value: 'JetBrains Mono',    cssVar: '--font-mono',  description: 'Code, IDs, mono labels' },
];

export const SPACING_TOKENS: Array<{ name: string; value: string; px: number }> = [
  { name: '0.5', value: '0.125rem', px: 2 },
  { name: '1',   value: '0.25rem',  px: 4 },
  { name: '2',   value: '0.5rem',   px: 8 },
  { name: '3',   value: '0.75rem',  px: 12 },
  { name: '4',   value: '1rem',     px: 16 },
  { name: '5',   value: '1.25rem',  px: 20 },
  { name: '6',   value: '1.5rem',   px: 24 },
  { name: '8',   value: '2rem',     px: 32 },
  { name: '10',  value: '2.5rem',   px: 40 },
  { name: '12',  value: '3rem',     px: 48 },
  { name: '16',  value: '4rem',     px: 64 },
  { name: '20',  value: '5rem',     px: 80 },
  { name: '24',  value: '6rem',     px: 96 },
];

export const RADIUS_TOKENS: Array<{ name: string; value: string }> = [
  { name: 'rounded-sm', value: '0.125rem' },
  { name: 'rounded-md', value: '0.375rem' },
  { name: 'rounded-lg', value: '0.5rem' },
  { name: 'rounded-xl', value: '0.75rem' },
  { name: 'rounded-2xl', value: '1rem' },
  { name: 'rounded-full', value: '9999px' },
];

export const SHADOW_TOKENS: Array<{ name: string; value: string }> = [
  { name: 'shadow-sm',  value: '0 1px 2px 0 rgb(0 0 0 / 0.05)' },
  { name: 'shadow',     value: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)' },
  { name: 'shadow-md',  value: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' },
  { name: 'shadow-lg',  value: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)' },
  { name: 'shadow-xl',  value: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)' },
  { name: 'shadow-2xl', value: '0 25px 50px -12px rgb(0 0 0 / 0.25)' },
];

// ─── Registry lookup helpers ─────────────────────────────────────────────────

export function getComponent(id: string): ComponentEntry | undefined {
  return REGISTRY.find(c => c.id === id);
}

export function searchComponents(query: string): ComponentEntry[] {
  if (!query.trim()) return REGISTRY;
  const q = query.toLowerCase();
  return REGISTRY.filter(c =>
    c.name.toLowerCase().includes(q) ||
    c.description.toLowerCase().includes(q) ||
    c.tags?.some(t => t.includes(q)) ||
    c.category.includes(q)
  );
}
