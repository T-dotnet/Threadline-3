/**
 * UI Component Playground — Threadline Design System Explorer
 *
 * A fully integrated playground that renders real production components
 * directly from source, with live previews, syntax-highlighted source code,
 * accessibility documentation, and a visual design token reference.
 *
 * Routes: /playground
 */

import React, { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search, X, ChevronRight, ChevronDown, Copy, Check,
  Monitor, Tablet, Smartphone, Sun, Moon, Layers,
  Palette, Type, Box, LayoutGrid, Cpu, Eye, Code2,
  BookOpen, AlertCircle, Info, Tag, Link2,
  Zap, Component, Settings2,
} from 'lucide-react';

import { cn } from '../../lib/utils';
import { Typography } from '../ui/Typography';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Card } from '../ui/Card';
import { CodeBlock } from './CodeBlock';
import {
  REGISTRY, CATEGORIES,
  COLOR_TOKENS, TYPOGRAPHY_TOKENS, SPACING_TOKENS, RADIUS_TOKENS, SHADOW_TOKENS,
  searchComponents, getComponent,
} from './registry';
import type { ComponentEntry, ViewTab, Viewport, CategoryGroup } from './types';

// ─── Constants ────────────────────────────────────────────────────────────────

const STATUS_META = {
  stable:       { label: 'Stable',       className: 'bg-success-light text-success border-0' },
  experimental: { label: 'Experimental', className: 'bg-warning/15 text-warning border-0' },
  deprecated:   { label: 'Deprecated',   className: 'bg-error-light text-error border-0' },
};

const VIEWPORT_WIDTHS: Record<Viewport, number | '100%'> = {
  mobile:  375,
  tablet:  768,
  desktop: '100%',
};

const CATEGORY_ICONS: Record<string, React.FC<any>> = {
  foundations: Palette,
  typography:  Type,
  primitives:  Zap,
  inputs:      Settings2,
  containers:  Box,
  overlays:    Layers,
  feedback:    AlertCircle,
  'data-display': LayoutGrid,
  layout:      Component,
  domain:      Cpu,
};

// ─── Sidebar ──────────────────────────────────────────────────────────────────

interface SidebarProps {
  search: string;
  onSearch: (q: string) => void;
  activeId: string;
  onSelect: (id: string) => void;
  expandedCats: Set<string>;
  onToggleCat: (id: string) => void;
}

function Sidebar({ search, onSearch, activeId, onSelect, expandedCats, onToggleCat }: SidebarProps) {
  const filtered = useMemo(() => searchComponents(search), [search]);
  const filteredIds = new Set(filtered.map(c => c.id));

  const isSearching = search.trim().length > 0;

  return (
    <aside className="w-64 shrink-0 border-r border-divider bg-white flex flex-col h-full">
      {/* Logo / Heading */}
      <div className="px-4 py-4 border-b border-divider shrink-0">
        <div className="flex items-center gap-2.5 mb-3">
          <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center shrink-0">
            <Layers size={14} className="text-white" />
          </div>
          <div>
            <p className="text-[13px] font-semibold text-text-primary leading-none">UI Playground</p>
            <p className="text-[10px] text-text-secondary mt-0.5">Threadline Design System</p>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={e => onSearch(e.target.value)}
            placeholder="Search components…"
            className="w-full pl-7 pr-7 py-1.5 text-[12px] rounded-lg border border-divider bg-gray-50 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all placeholder:text-gray-400"
          />
          {search && (
            <button onClick={() => onSearch('')} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700">
              <X size={12} />
            </button>
          )}
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-2 px-2">

        {/* Foundations link */}
        <button
          onClick={() => onSelect('foundations')}
          className={cn(
            'w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-[12px] transition-colors mb-0.5',
            activeId === 'foundations'
              ? 'bg-primary-light text-primary font-semibold'
              : 'text-text-secondary hover:bg-gray-50 hover:text-text-primary'
          )}
        >
          <Palette size={13} />
          Foundations & Tokens
        </button>

        <div className="my-2 border-t border-divider" />

        {/* Component categories */}
        {CATEGORIES.filter(cat => cat.id !== 'foundations').map(cat => {
          const catComponents = isSearching
            ? cat.componentIds.filter(id => filteredIds.has(id)).map(id => getComponent(id)!).filter(Boolean)
            : cat.componentIds.map(id => getComponent(id)!).filter(Boolean);

          if (catComponents.length === 0) return null;

          const Icon = CATEGORY_ICONS[cat.id] || Box;
          const isExpanded = isSearching || expandedCats.has(cat.id);

          return (
            <div key={cat.id} className="mb-0.5">
              <button
                onClick={() => onToggleCat(cat.id)}
                className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider text-text-secondary hover:text-text-primary transition-colors"
              >
                <Icon size={12} />
                <span className="flex-1 text-left">{cat.label}</span>
                {isExpanded ? <ChevronDown size={11} /> : <ChevronRight size={11} />}
              </button>

              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="overflow-hidden pl-3"
                  >
                    {catComponents.map(comp => (
                      <button
                        key={comp.id}
                        onClick={() => onSelect(comp.id)}
                        className={cn(
                          'w-full flex items-center justify-between px-2 py-1.5 rounded-lg text-[12px] transition-colors mb-0.5',
                          activeId === comp.id
                            ? 'bg-primary-light text-primary font-semibold'
                            : 'text-text-secondary hover:bg-gray-50 hover:text-text-primary'
                        )}
                      >
                        <span>{comp.name}</span>
                        <span className={cn(
                          'text-[9px] px-1.5 py-0.5 rounded-full font-bold uppercase tracking-wide',
                          comp.status === 'stable' ? 'hidden' :
                          comp.status === 'experimental' ? 'bg-warning/15 text-warning' :
                          'bg-error-light text-error'
                        )}>
                          {comp.status !== 'stable' && comp.status}
                        </span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}

        {isSearching && filtered.length === 0 && (
          <p className="text-[12px] text-text-secondary text-center py-8">No components found.</p>
        )}
      </nav>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-divider shrink-0">
        <p className="text-[10px] text-text-secondary">
          {REGISTRY.length} components · {REGISTRY.filter(c => c.status === 'stable').length} stable
        </p>
      </div>
    </aside>
  );
}

// ─── Preview Frame ────────────────────────────────────────────────────────────

function PreviewFrame({ component, viewport }: { component: ComponentEntry; viewport: Viewport }) {
  const [activeTab, setActiveTab] = useState<ViewTab>('preview');
  const [activeExampleIdx, setActiveExampleIdx] = useState(0);

  // Reset to preview + first example when component changes
  useEffect(() => {
    setActiveTab('preview');
    setActiveExampleIdx(0);
  }, [component.id]);

  const example = component.examples[activeExampleIdx];

  return (
    <div className="space-y-6">
      {/* Component header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <Typography variant="h2" className="text-2xl">{component.name}</Typography>
            <span className={cn(
              'text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider',
              STATUS_META[component.status].className
            )}>
              {STATUS_META[component.status].label}
            </span>
          </div>
          <Typography variant="body-sm" className="max-w-2xl leading-relaxed">
            {component.description}
          </Typography>
        </div>
      </div>

      {/* Source file label */}
      <div className="flex items-center gap-2 text-[11px] text-text-secondary font-mono">
        <Link2 size={11} />
        <span>{component.sourceFile}</span>
        <span className="text-divider">·</span>
        <code className="bg-gray-100 px-2 py-0.5 rounded text-primary text-[11px]">
          {component.importExample}
        </code>
      </div>

      {/* Tab bar */}
      <div className="border-b border-divider flex items-center gap-1">
        {(['preview', 'code', 'docs'] as ViewTab[]).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              'flex items-center gap-1.5 px-4 py-2 text-[12px] font-medium border-b-2 -mb-px transition-colors',
              activeTab === tab
                ? 'border-primary text-primary'
                : 'border-transparent text-text-secondary hover:text-text-primary'
            )}
          >
            {tab === 'preview' && <Eye size={13} />}
            {tab === 'code' && <Code2 size={13} />}
            {tab === 'docs' && <BookOpen size={13} />}
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.15 }}
        >
          {/* ─── Preview ─── */}
          {activeTab === 'preview' && (
            <div className="space-y-4">
              {/* Example selector */}
              {component.examples.length > 1 && (
                <div className="flex flex-wrap gap-2">
                  {component.examples.map((ex, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveExampleIdx(idx)}
                      className={cn(
                        'px-3 py-1 rounded-full text-[11px] font-medium border transition-colors',
                        idx === activeExampleIdx
                          ? 'bg-primary text-white border-primary'
                          : 'border-divider text-text-secondary hover:border-gray-300 hover:text-text-primary'
                      )}
                    >
                      {ex.label}
                    </button>
                  ))}
                </div>
              )}

              {/* Example description */}
              {example.description && (
                <Typography variant="body-sm" className="text-text-secondary">
                  {example.description}
                </Typography>
              )}

              {/* Rendered component */}
              <div
                className="rounded-xl border border-divider bg-[#fafafa] overflow-auto transition-all"
                style={{
                  maxWidth: VIEWPORT_WIDTHS[viewport] === '100%' ? undefined : VIEWPORT_WIDTHS[viewport],
                }}
              >
                <div className="p-8 min-h-[140px] flex items-start">
                  <div className="w-full">
                    <ExampleRenderer example={example} />
                  </div>
                </div>
              </div>

              {/* Usage code for this example */}
              <CodeBlock
                code={example.code}
                label="Usage"
                maxHeight={300}
              />

              {/* Props table */}
              {component.props && component.props.length > 0 && (
                <div className="space-y-3">
                  <Typography variant="label-micro" className="pt-2">Props</Typography>
                  <div className="border border-divider rounded-xl overflow-hidden">
                    <table className="w-full text-[12px]">
                      <thead className="bg-gray-50/70 border-b border-divider">
                        <tr>
                          <th className="text-left px-4 py-2.5 font-semibold text-text-secondary w-1/4">Name</th>
                          <th className="text-left px-4 py-2.5 font-semibold text-text-secondary w-2/5">Type</th>
                          <th className="text-left px-4 py-2.5 font-semibold text-text-secondary w-1/5">Default</th>
                          <th className="text-left px-4 py-2.5 font-semibold text-text-secondary">Description</th>
                        </tr>
                      </thead>
                      <tbody>
                        {component.props.map((p, i) => (
                          <tr key={p.name} className={cn('border-t border-divider', i % 2 === 0 ? 'bg-white' : 'bg-gray-50/30')}>
                            <td className="px-4 py-2.5 font-mono text-primary font-medium">
                              {p.name}
                              {p.required && <span className="text-error ml-1">*</span>}
                            </td>
                            <td className="px-4 py-2.5 font-mono text-text-secondary text-[11px] break-all">{p.type}</td>
                            <td className="px-4 py-2.5 font-mono text-text-secondary">{p.default ?? '—'}</td>
                            <td className="px-4 py-2.5 text-text-secondary">{p.description}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ─── Code (full source) ─── */}
          {activeTab === 'code' && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-[11px] text-text-secondary">
                <Info size={12} />
                Source imported directly from{' '}
                <code className="font-mono text-text-primary">{component.sourceFile}</code>
                {' '}via Vite — always in sync with the codebase.
              </div>
              <CodeBlock
                code={component.sourceCode}
                label={component.sourceFile}
                maxHeight={600}
              />
            </div>
          )}

          {/* ─── Docs ─── */}
          {activeTab === 'docs' && (
            <DocsPanel component={component} />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// ─── Example renderer (isolated) ─────────────────────────────────────────────

function ExampleRenderer({ example }: { example: { render: () => unknown } }) {
  let content: React.ReactNode;
  try {
    content = example.render() as React.ReactNode;
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    content = (
      <div className="flex items-center gap-2 text-error text-sm p-4 bg-error-light rounded-lg">
        <AlertCircle size={16} />
        <span>Render error: {msg}</span>
      </div>
    );
  }
  return <>{content}</>;
}

// ─── Docs Panel ──────────────────────────────────────────────────────────────

function DocsPanel({ component }: { component: ComponentEntry }) {
  const { notes } = component;
  if (!notes) {
    return (
      <div className="text-center py-12 text-text-secondary text-sm">
        No documentation available for this component yet.
      </div>
    );
  }

  const sections = [
    { id: 'accessibility', icon: Eye,         label: 'Accessibility',      items: notes.accessibility },
    { id: 'keyboard',      icon: Settings2,   label: 'Keyboard Navigation', items: notes.keyboard },
    { id: 'aria',          icon: Info,        label: 'ARIA Usage',         items: notes.aria },
    { id: 'usage',         icon: BookOpen,    label: 'Usage Guidelines',   items: notes.usage },
    { id: 'antiPatterns',  icon: AlertCircle, label: 'Anti-patterns',      items: notes.antiPatterns },
    { id: 'dependencies',  icon: Link2,       label: 'Dependencies',       items: notes.dependencies },
    { id: 'related',       icon: Component,   label: 'Related Components', items: notes.related },
  ].filter(s => s.items && s.items.length > 0);

  if (sections.length === 0) {
    return (
      <div className="text-center py-12 text-text-secondary text-sm">
        No documentation sections available.
      </div>
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-2">
      {sections.map(section => {
        const Icon = section.icon;
        return (
          <Card
            key={section.id}
            className={cn(
              'p-5 space-y-3',
              section.id === 'antiPatterns' && 'border-error/20 bg-error-light/20',
              section.id === 'accessibility' && 'border-info/20 bg-info-light/20',
            )}
          >
            <div className="flex items-center gap-2">
              <Icon size={14} className={cn(
                section.id === 'antiPatterns' ? 'text-error' :
                section.id === 'accessibility' ? 'text-info' : 'text-text-secondary'
              )} />
              <Typography variant="label-micro">{section.label}</Typography>
            </div>
            <ul className="space-y-2">
              {section.items!.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-[12px] text-text-secondary">
                  <span className={cn(
                    'w-1 h-1 rounded-full mt-1.5 shrink-0',
                    section.id === 'antiPatterns' ? 'bg-error' : 'bg-primary'
                  )} />
                  {item}
                </li>
              ))}
            </ul>
          </Card>
        );
      })}
    </div>
  );
}

// ─── Foundations / Tokens Page ───────────────────────────────────────────────

function FoundationsPage() {
  return (
    <div className="space-y-12">
      <div>
        <Typography variant="h2" className="text-2xl mb-1">Foundations & Design Tokens</Typography>
        <Typography variant="body-sm" className="text-text-secondary">
          All design decisions codified as CSS custom properties in{' '}
          <code className="font-mono text-primary text-[11px] bg-gray-100 px-1.5 py-0.5 rounded">src/index.css</code>.
          Tokens are consumed via Tailwind utilities throughout the codebase.
        </Typography>
      </div>

      {/* Colors */}
      <section className="space-y-4">
        <div className="border-b border-divider pb-2">
          <Typography variant="label-micro">Color System</Typography>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {COLOR_TOKENS.map(token => (
            <div key={token.name} className="group">
              <div
                className="w-full h-16 rounded-xl border border-black/5 shadow-sm mb-2 transition-transform group-hover:scale-105"
                style={{ backgroundColor: token.value }}
              />
              <p className="text-[11px] font-mono font-semibold text-text-primary truncate">{token.name}</p>
              <p className="text-[10px] font-mono text-text-secondary truncate">{token.value}</p>
              {token.cssVar && (
                <p className="text-[9px] font-mono text-gray-400 truncate mt-0.5">{token.cssVar}</p>
              )}
              {token.description && (
                <p className="text-[10px] text-text-secondary mt-1 leading-tight opacity-0 group-hover:opacity-100 transition-opacity">
                  {token.description}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Typography Tokens */}
      <section className="space-y-4">
        <div className="border-b border-divider pb-2">
          <Typography variant="label-micro">Font Families</Typography>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {TYPOGRAPHY_TOKENS.map(token => (
            <Card key={token.name} className="p-5">
              <p
                className="text-2xl mb-3 text-text-primary"
                style={{ fontFamily: token.value }}
              >
                Aa Bb Cc 012
              </p>
              <p className="text-[11px] font-mono font-semibold text-primary">{token.name}</p>
              <p className="text-[11px] text-text-secondary">{token.value}</p>
              <p className="text-[10px] text-gray-400 font-mono mt-0.5">{token.cssVar}</p>
              <p className="text-[11px] text-text-secondary mt-2">{token.description}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Typography Scale */}
      <section className="space-y-4">
        <div className="border-b border-divider pb-2">
          <Typography variant="label-micro">Typography Scale</Typography>
        </div>
        <Card className="p-6 space-y-5">
          {[
            { variant: 'h1' as const, label: 'h1', spec: 'Frank Ruhl Libre · 30px · medium', sample: 'Display Headline' },
            { variant: 'h2' as const, label: 'h2', spec: 'Frank Ruhl Libre · 24px · medium', sample: 'Section Heading' },
            { variant: 'h3' as const, label: 'h3', spec: 'Poppins · 18px · semibold', sample: 'Subsection Title' },
            { variant: 'body' as const, label: 'body', spec: 'Poppins · 14px · regular', sample: 'Body text for reading and descriptions. Used for prose content throughout the UI.' },
            { variant: 'body-sm' as const, label: 'body-sm', spec: 'Poppins · 12px · regular · secondary colour', sample: 'Small body — meta, captions, helper text.' },
            { variant: 'sub' as const, label: 'sub', spec: 'Poppins · 14px · regular · secondary colour', sample: 'Subtext, bylines, dates, supplemental context.' },
            { variant: 'label-micro' as const, label: 'label-micro', spec: 'Poppins · 11px · bold · uppercase · tracked', sample: 'MICRO LABEL — COLUMN HEADERS, CATEGORY TAGS' },
            { variant: 'mono-label' as const, label: 'mono-label', spec: 'JetBrains Mono · 13px', sample: 'ICD-11/F44.0 · Session #1244 · ID-4892-ZX' },
          ].map(row => (
            <div key={row.variant} className="flex items-baseline gap-4 border-b border-divider/50 pb-4 last:border-0 last:pb-0">
              <div className="w-24 shrink-0">
                <code className="text-[10px] font-mono bg-gray-100 text-primary px-2 py-0.5 rounded">{row.label}</code>
              </div>
              <div className="flex-1">
                <Typography variant={row.variant}>{row.sample}</Typography>
              </div>
              <div className="w-64 shrink-0 hidden lg:block">
                <p className="text-[10px] text-gray-400 font-mono">{row.spec}</p>
              </div>
            </div>
          ))}
        </Card>
      </section>

      {/* Spacing */}
      <section className="space-y-4">
        <div className="border-b border-divider pb-2">
          <Typography variant="label-micro">Spacing Scale (Tailwind default)</Typography>
        </div>
        <div className="space-y-2">
          {SPACING_TOKENS.map(token => (
            <div key={token.name} className="flex items-center gap-4">
              <code className="text-[11px] font-mono text-primary w-8 text-right shrink-0">{token.name}</code>
              <div
                className="bg-primary/20 rounded-sm shrink-0"
                style={{ width: `${Math.min(token.px * 2, 400)}px`, height: '20px' }}
              />
              <span className="text-[11px] font-mono text-text-secondary">{token.value} ({token.px}px)</span>
            </div>
          ))}
        </div>
      </section>

      {/* Border Radius */}
      <section className="space-y-4">
        <div className="border-b border-divider pb-2">
          <Typography variant="label-micro">Border Radius</Typography>
        </div>
        <div className="flex flex-wrap gap-6 items-end">
          {RADIUS_TOKENS.map(token => (
            <div key={token.name} className="text-center space-y-2">
              <div
                className="w-16 h-16 bg-primary/15 border-2 border-primary/30 mx-auto"
                style={{ borderRadius: token.value }}
              />
              <p className="text-[10px] font-mono font-semibold">{token.name}</p>
              <p className="text-[10px] font-mono text-text-secondary">{token.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Shadows */}
      <section className="space-y-4">
        <div className="border-b border-divider pb-2">
          <Typography variant="label-micro">Shadows</Typography>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {SHADOW_TOKENS.map(token => (
            <div key={token.name} className="text-center space-y-3">
              <div
                className="w-full aspect-square bg-white rounded-xl"
                style={{ boxShadow: token.value }}
              />
              <p className="text-[10px] font-mono font-semibold">{token.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Z-index */}
      <section className="space-y-4">
        <div className="border-b border-divider pb-2">
          <Typography variant="label-micro">Z-Index Scale</Typography>
        </div>
        <div className="border border-divider rounded-xl overflow-hidden">
          <table className="w-full text-[12px]">
            <thead className="bg-gray-50 border-b border-divider">
              <tr>
                <th className="text-left px-4 py-2.5 font-semibold text-text-secondary">Layer</th>
                <th className="text-left px-4 py-2.5 font-semibold text-text-secondary">Value</th>
                <th className="text-left px-4 py-2.5 font-semibold text-text-secondary">Usage</th>
              </tr>
            </thead>
            <tbody>
              {[
                { layer: 'Base',        z: 0,    usage: 'Default document flow' },
                { layer: 'Elevated',    z: 10,   usage: 'Dropdown backdrops, row-level overlays' },
                { layer: 'Dropdown',    z: 20,   usage: 'Dropdown menus, popovers' },
                { layer: 'Sticky',      z: 30,   usage: 'Sticky headers, frozen table columns' },
                { layer: 'Drawer',      z: 100,  usage: 'Side drawers, panels' },
                { layer: 'Modal',       z: 1000, usage: 'Modal dialogs (applied in Modal.tsx)' },
                { layer: 'Toast',       z: 2000, usage: 'Toast notifications, global alerts' },
                { layer: 'Tooltip',     z: 9999, usage: 'Tooltips, top-layer content' },
              ].map((row, i) => (
                <tr key={row.layer} className={cn('border-t border-divider', i % 2 === 0 ? 'bg-white' : 'bg-gray-50/30')}>
                  <td className="px-4 py-2.5 font-medium">{row.layer}</td>
                  <td className="px-4 py-2.5 font-mono text-primary">{row.z}</td>
                  <td className="px-4 py-2.5 text-text-secondary">{row.usage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

// ─── Viewport Switcher ────────────────────────────────────────────────────────

function ViewportSwitcher({ viewport, onChange }: { viewport: Viewport; onChange: (v: Viewport) => void }) {
  return (
    <div className="flex items-center gap-1 p-1 rounded-lg border border-divider bg-white">
      {([
        { id: 'mobile' as const,  icon: Smartphone, label: '375px' },
        { id: 'tablet' as const,  icon: Tablet,     label: '768px' },
        { id: 'desktop' as const, icon: Monitor,    label: 'Full' },
      ] as const).map(({ id, icon: Icon, label }) => (
        <button
          key={id}
          onClick={() => onChange(id)}
          title={label}
          className={cn(
            'flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[11px] font-medium transition-colors',
            viewport === id
              ? 'bg-primary text-white'
              : 'text-text-secondary hover:text-text-primary hover:bg-gray-50'
          )}
        >
          <Icon size={13} />
          <span className="hidden sm:inline">{label}</span>
        </button>
      ))}
    </div>
  );
}

// ─── Main Playground ──────────────────────────────────────────────────────────

export function StyleGuide() {
  const [search, setSearch]           = useState('');
  const [activeId, setActiveId]       = useState('foundations');
  const [viewport, setViewport]       = useState<Viewport>('desktop');
  const [expandedCats, setExpandedCats] = useState<Set<string>>(
    () => new Set(CATEGORIES.map(c => c.id))
  );

  const handleToggleCat = useCallback((id: string) => {
    setExpandedCats(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const handleSelect = useCallback((id: string) => {
    setActiveId(id);
    setSearch('');
  }, []);

  const activeComponent = useMemo(() =>
    activeId === 'foundations' ? null : getComponent(activeId),
    [activeId]
  );

  return (
    <div className="-mx-6 md:-mx-[60px] -mt-8 flex h-screen overflow-hidden bg-workspace-bg">

      {/* Sidebar */}
      <Sidebar
        search={search}
        onSearch={setSearch}
        activeId={activeId}
        onSelect={handleSelect}
        expandedCats={expandedCats}
        onToggleCat={handleToggleCat}
      />

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* Top bar */}
        <header className="h-12 border-b border-divider bg-white shrink-0 flex items-center justify-between px-5">
          <div className="flex items-center gap-2 text-[12px] text-text-secondary">
            <span>Playground</span>
            {activeId !== 'foundations' && activeComponent && (
              <>
                <ChevronRight size={12} />
                <span className="text-text-primary font-medium">{activeComponent.name}</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-3">
            <ViewportSwitcher viewport={viewport} onChange={setViewport} />
            <div className="h-5 w-px bg-divider" />
            <span className="text-[11px] font-mono text-text-secondary">
              React {React.version}
            </span>
          </div>
        </header>

        {/* Scrollable content */}
        <main className="flex-1 overflow-y-auto p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeId}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.15 }}
              className="max-w-5xl"
            >
              {activeId === 'foundations' || !activeComponent ? (
                <FoundationsPage />
              ) : (
                <PreviewFrame component={activeComponent} viewport={viewport} />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
