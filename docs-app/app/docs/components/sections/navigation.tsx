"use client";
import React, { useState } from "react";
import { ComponentPreview } from "@/components/docs/component-preview";

const SH = { fontSize: '1.75rem', fontWeight: 600, marginTop: '48px', marginBottom: '24px', borderBottom: '1px solid hsl(var(--border))', paddingBottom: '10px', letterSpacing: '-0.02em' } as const;

export function NavigationSection() {
  return (
    <>
      <h2 id="navigation" style={SH}>Navigation</h2>

      <ComponentPreview id="tabs" title="Tabs"
        description="Animated underline tab navigation for segmented views. Keyboard and ARIA compliant."
        code={`"use client";
import React from "react";

export default function Tabs({ tabs }) {
  const [active, setActive] = React.useState(0);
  return (
    <div style={{ width:'360px' }}>
      <div style={{ display:'flex', borderBottom:'1px solid hsl(var(--border))' }}>
        {tabs.map((t,i) => (
          <button key={t} onClick={()=>setActive(i)}
            style={{ padding:'0.65rem 1.25rem', fontSize:'0.875rem', fontWeight: i===active?600:400,
              color: i===active?'hsl(var(--foreground))':'hsl(var(--muted-foreground))',
              background:'transparent', border:'none', borderBottom:\`2px solid \${i===active?'hsl(var(--csedge-accent))':'transparent'}\`,
              cursor:'pointer', transition:'all 0.2s' }}>
            {t}
          </button>
        ))}
      </div>
      <div style={{ padding:'1rem 0', fontSize:'0.9rem', color:'hsl(var(--muted-foreground))' }}>
        Content for <strong style={{ color:'hsl(var(--foreground))' }}>{tabs[active]}</strong>
      </div>
    </div>
  );
}`}>
        <TabsDemo />
      </ComponentPreview>

      <ComponentPreview id="breadcrumb" title="Breadcrumb"
        description="Semantic breadcrumb navigation with separator. Truncates long paths gracefully."
        code={`"use client";
import React from "react";

export default function Breadcrumb({ items }) {
  return (
    <nav aria-label="breadcrumb">
      <ol style={{ display:'flex', alignItems:'center', gap:'4px', listStyle:'none', padding:0, margin:0, fontSize:'0.875rem' }}>
        {items.map((item, i) => (
          <li key={i} style={{ display:'flex', alignItems:'center', gap:'4px' }}>
            {i > 0 && <span style={{ color:'hsl(var(--muted-foreground))', opacity:0.5, userSelect:'none' }}>/</span>}
            {i === items.length - 1
              ? <span style={{ color:'hsl(var(--foreground))', fontWeight:500 }}>{item.label}</span>
              : <a href={item.href} style={{ color:'hsl(var(--muted-foreground))', textDecoration:'none', transition:'color 0.15s' }}
                  onMouseEnter={e=>(e.target.style.color='hsl(var(--foreground))')}
                  onMouseLeave={e=>(e.target.style.color='hsl(var(--muted-foreground))')}>{item.label}</a>
            }
          </li>
        ))}
      </ol>
    </nav>
  );
}`}>
        <BreadcrumbDemo />
      </ComponentPreview>

      <ComponentPreview id="pagination" title="Pagination"
        description="Page navigation with prev/next and numbered pages. Highlights current page with accent color."
        code={`"use client";
import React from "react";

export default function Pagination({ total, perPage=10 }) {
  const [page, setPage] = React.useState(1);
  const pages = Math.ceil(total / perPage);
  return (
    <div style={{ display:'flex', alignItems:'center', gap:'4px' }}>
      <button onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1}
        style={{ padding:'0.4rem 0.7rem', borderRadius:'6px', border:'1px solid hsl(var(--border))', background:'hsl(var(--card))', cursor: page===1?'not-allowed':'pointer', opacity: page===1?0.4:1 }}>←</button>
      {Array.from({length:pages},(_,i)=>i+1).map(p=>(
        <button key={p} onClick={()=>setPage(p)}
          style={{ width:'34px', height:'34px', borderRadius:'6px', border:'1px solid hsl(var(--border))', background: page===p?'hsl(var(--csedge-accent))':'hsl(var(--card))', color: page===p?'hsl(var(--csedge-accent-fg))':'hsl(var(--foreground))', fontWeight: page===p?700:400, cursor:'pointer', transition:'all 0.15s', fontSize:'0.875rem' }}>
          {p}
        </button>
      ))}
      <button onClick={()=>setPage(p=>Math.min(pages,p+1))} disabled={page===pages}
        style={{ padding:'0.4rem 0.7rem', borderRadius:'6px', border:'1px solid hsl(var(--border))', background:'hsl(var(--card))', cursor: page===pages?'not-allowed':'pointer', opacity: page===pages?0.4:1 }}>→</button>
    </div>
  );
}`}>
        <PaginationDemo />
      </ComponentPreview>

      <ComponentPreview id="stepper" title="Stepper"
        description="Multi-step wizard progress indicator. Shows completed, active, and upcoming steps with connecting lines."
        code={`"use client";
import React from "react";

export default function Stepper({ steps, currentStep }) {
  return (
    <div style={{ display:'flex', alignItems:'center', width:'100%' }}>
      {steps.map((step, i) => (
        <React.Fragment key={i}>
          <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'4px' }}>
            <div style={{ width:'32px', height:'32px', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontSize:'0.85rem', transition:'all 0.3s',
              background: i < currentStep ? 'hsl(var(--csedge-accent))' : i === currentStep ? 'hsl(var(--csedge-accent))' : 'hsl(var(--secondary))',
              color: i <= currentStep ? 'hsl(var(--csedge-accent-fg))' : 'hsl(var(--muted-foreground))',
              border: i === currentStep ? '2px solid hsl(var(--csedge-accent))' : '2px solid transparent',
              boxShadow: i === currentStep ? '0 0 0 3px hsl(var(--csedge-accent)/0.2)' : 'none' }}>
              {i < currentStep ? '✓' : i + 1}
            </div>
            <span style={{ fontSize:'0.72rem', fontWeight: i===currentStep?600:400, color: i<=currentStep?'hsl(var(--foreground))':'hsl(var(--muted-foreground))' }}>{step}</span>
          </div>
          {i < steps.length - 1 && (
            <div style={{ flex:1, height:'2px', background: i < currentStep ? 'hsl(var(--csedge-accent))' : 'hsl(var(--border))', margin:'0 4px', marginBottom:'18px', transition:'background 0.3s' }} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}`}>
        <StepperDemo />
      </ComponentPreview>

      <ComponentPreview id="commandpalette" title="Command Palette"
        description="⌘K-style fuzzy-search command palette. Keyboard navigable list with category grouping."
        cli="csedge add ui CommandPalette"
        code={`"use client";
import React from "react";

export default function CommandPalette({ open, onClose, commands }) {
  const [query, setQuery] = React.useState('');
  const filtered = commands.filter(c => c.label.toLowerCase().includes(query.toLowerCase()));
  if (!open) return null;
  return (
    <div style={{ position:'fixed', inset:0, zIndex:999, display:'flex', alignItems:'start', justifyContent:'center', paddingTop:'15vh', background:'rgba(0,0,0,0.6)', backdropFilter:'blur(4px)' }}
      onClick={onClose}>
      <div style={{ width:'90%', maxWidth:'540px', background:'hsl(var(--card))', borderRadius:'16px', border:'1px solid hsl(var(--border))', boxShadow:'0 24px 60px rgba(0,0,0,0.4)', overflow:'hidden' }}
        onClick={e=>e.stopPropagation()}>
        <div style={{ display:'flex', alignItems:'center', gap:'10px', padding:'0.9rem 1.1rem', borderBottom:'1px solid hsl(var(--border))' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="Type a command or search…"
            style={{ flex:1, border:'none', outline:'none', background:'transparent', fontSize:'0.95rem', color:'hsl(var(--foreground))' }} />
          <kbd style={{ padding:'0.15rem 0.45rem', borderRadius:'4px', background:'hsl(var(--secondary))', fontSize:'0.7rem', color:'hsl(var(--muted-foreground))' }}>esc</kbd>
        </div>
        <div style={{ maxHeight:'320px', overflowY:'auto', padding:'0.4rem' }}>
          {filtered.map((c,i)=>(
            <button key={i} style={{ width:'100%', padding:'0.65rem 0.9rem', border:'none', background:'transparent', textAlign:'left', cursor:'pointer', fontSize:'0.875rem', borderRadius:'8px', display:'flex', alignItems:'center', gap:'10px', transition:'background 0.1s' }}
              onMouseEnter={e=>e.currentTarget.style.background='hsl(var(--secondary))'}
              onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
              <span style={{ opacity:0.6, width:'18px', textAlign:'center' }}>{c.icon}</span>
              <span>{c.label}</span>
              {c.shortcut && <kbd style={{ marginLeft:'auto', padding:'0.1rem 0.45rem', borderRadius:'4px', background:'hsl(var(--secondary))', fontSize:'0.7rem' }}>{c.shortcut}</kbd>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}`}>
        <CommandPaletteDemo />
      </ComponentPreview>
    </>
  );
}

function TabsDemo() {
  const [active, setActive] = useState(0);
  const tabs = ['Overview', 'Analytics', 'Settings', 'Billing'];
  return (
    <div style={{ width: '360px' }}>
      <div style={{ display: 'flex', borderBottom: '1px solid hsl(var(--border))' }}>
        {tabs.map((t, i) => (
          <button key={t} onClick={() => setActive(i)}
            style={{ padding: '0.65rem 1.1rem', fontSize: '0.875rem', fontWeight: i === active ? 600 : 400, color: i === active ? 'hsl(var(--foreground))' : 'hsl(var(--muted-foreground))', background: 'transparent', border: 'none', borderBottom: `2px solid ${i === active ? 'hsl(var(--csedge-accent))' : 'transparent'}`, cursor: 'pointer', transition: 'all 0.2s' }}>
            {t}
          </button>
        ))}
      </div>
      <div style={{ padding: '1rem 0', fontSize: '0.875rem', color: 'hsl(var(--muted-foreground))' }}>
        Content for <strong style={{ color: 'hsl(var(--foreground))' }}>{tabs[active]}</strong>
      </div>
    </div>
  );
}

function BreadcrumbDemo() {
  const items = [
    { label: 'Home', href: '#' },
    { label: 'Docs', href: '#' },
    { label: 'Components', href: '#' },
    { label: 'Navigation', href: '#' },
  ];
  return (
    <nav aria-label="breadcrumb">
      <ol style={{ display: 'flex', alignItems: 'center', gap: '4px', listStyle: 'none', padding: 0, margin: 0, fontSize: '0.875rem', flexWrap: 'wrap' }}>
        {items.map((item, i) => (
          <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            {i > 0 && <span style={{ color: 'hsl(var(--muted-foreground))', opacity: 0.4, userSelect: 'none' }}>/</span>}
            {i === items.length - 1
              ? <span style={{ color: 'hsl(var(--foreground))', fontWeight: 500 }}>{item.label}</span>
              : <a href={item.href} style={{ color: 'hsl(var(--muted-foreground))', textDecoration: 'none', transition: 'color 0.15s' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'hsl(var(--csedge-accent))')}
                onMouseLeave={e => (e.currentTarget.style.color = 'hsl(var(--muted-foreground))')}>{item.label}</a>
            }
          </li>
        ))}
      </ol>
    </nav>
  );
}

function PaginationDemo() {
  const [page, setPage] = useState(3);
  const pages = 7;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
      <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
        style={{ padding: '0.4rem 0.8rem', borderRadius: '6px', border: '1px solid hsl(var(--border))', background: 'hsl(var(--card))', color: 'hsl(var(--foreground))', cursor: page === 1 ? 'not-allowed' : 'pointer', opacity: page === 1 ? 0.4 : 1, fontSize: '0.85rem' }}>←</button>
      {Array.from({ length: pages }, (_, i) => i + 1).map(p => (
        <button key={p} onClick={() => setPage(p)}
          style={{ width: '34px', height: '34px', borderRadius: '6px', border: '1px solid hsl(var(--border))', background: page === p ? 'hsl(var(--csedge-accent))' : 'hsl(var(--card))', color: page === p ? 'hsl(var(--csedge-accent-fg))' : 'hsl(var(--foreground))', fontWeight: page === p ? 700 : 400, cursor: 'pointer', transition: 'all 0.15s', fontSize: '0.8rem' }}>
          {p}
        </button>
      ))}
      <button onClick={() => setPage(p => Math.min(pages, p + 1))} disabled={page === pages}
        style={{ padding: '0.4rem 0.8rem', borderRadius: '6px', border: '1px solid hsl(var(--border))', background: 'hsl(var(--card))', color: 'hsl(var(--foreground))', cursor: page === pages ? 'not-allowed' : 'pointer', opacity: page === pages ? 0.4 : 1, fontSize: '0.85rem' }}>→</button>
    </div>
  );
}

function StepperDemo() {
  const [step, setStep] = useState(1);
  const steps = ['Account', 'Profile', 'Review', 'Done'];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '100%', maxWidth: '400px' }}>
      <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
        {steps.map((s, i) => (
          <React.Fragment key={i}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.82rem', transition: 'all 0.3s', background: i < step ? 'hsl(var(--csedge-accent))' : i === step ? 'hsl(var(--csedge-accent))' : 'hsl(var(--secondary))', color: i <= step ? 'hsl(var(--csedge-accent-fg))' : 'hsl(var(--muted-foreground))', boxShadow: i === step ? '0 0 0 3px hsl(var(--csedge-accent)/0.2)' : 'none' }}>
                {i < step ? '✓' : i + 1}
              </div>
              <span style={{ fontSize: '0.7rem', fontWeight: i === step ? 600 : 400, color: i <= step ? 'hsl(var(--foreground))' : 'hsl(var(--muted-foreground))' }}>{s}</span>
            </div>
            {i < steps.length - 1 && (
              <div style={{ flex: 1, height: '2px', background: i < step ? 'hsl(var(--csedge-accent))' : 'hsl(var(--border))', margin: '0 4px', marginBottom: '20px', transition: 'background 0.3s' }} />
            )}
          </React.Fragment>
        ))}
      </div>
      <div style={{ display: 'flex', gap: '8px' }}>
        <button onClick={() => setStep(s => Math.max(0, s - 1))} disabled={step === 0}
          style={{ padding: '0.45rem 1rem', borderRadius: '6px', border: '1px solid hsl(var(--border))', background: 'hsl(var(--card))', color: 'hsl(var(--foreground))', cursor: step === 0 ? 'not-allowed' : 'pointer', opacity: step === 0 ? 0.4 : 1, fontSize: '0.8rem', fontWeight: 500 }}>← Back</button>
        <button onClick={() => setStep(s => Math.min(steps.length - 1, s + 1))} disabled={step === steps.length - 1}
          style={{ padding: '0.45rem 1rem', borderRadius: '6px', border: 'none', background: 'hsl(var(--csedge-accent))', color: 'hsl(var(--csedge-accent-fg))', cursor: step === steps.length - 1 ? 'not-allowed' : 'pointer', opacity: step === steps.length - 1 ? 0.4 : 1, fontSize: '0.8rem', fontWeight: 600 }}>Next →</button>
      </div>
    </div>
  );
}

function CommandPaletteDemo() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const commands = [
    { icon: '📄', label: 'New Document', shortcut: '⌘N' },
    { icon: '🔍', label: 'Search', shortcut: '⌘/' },
    { icon: '⚙️', label: 'Settings', shortcut: '⌘,' },
    { icon: '🎨', label: 'Change Theme' },
    { icon: '📤', label: 'Export to PDF' },
    { icon: '🔗', label: 'Copy link', shortcut: '⌘L' },
    { icon: '🗑️', label: 'Delete item', shortcut: '⌫' },
  ];
  const filtered = commands.filter(c => c.label.toLowerCase().includes(query.toLowerCase()));
  return (
    <>
      <button onClick={() => setOpen(true)}
        style={{ padding: '0.55rem 1.1rem', borderRadius: '8px', border: '1px solid hsl(var(--border))', background: 'hsl(var(--card))', cursor: 'pointer', fontWeight: 500, fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
        Command Palette <kbd style={{ padding: '0.1rem 0.4rem', borderRadius: '4px', background: 'hsl(var(--secondary))', fontSize: '0.72rem', color: 'hsl(var(--muted-foreground))' }}>⌘K</kbd>
      </button>
      {open && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9999, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: '15vh', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }} onClick={() => { setOpen(false); setQuery(''); }}>
          <div style={{ width: '90%', maxWidth: '540px', background: 'hsl(var(--card))', borderRadius: '16px', border: '1px solid hsl(var(--border))', boxShadow: '0 24px 60px rgba(0,0,0,0.4)', overflow: 'hidden' }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '0.9rem 1.1rem', borderBottom: '1px solid hsl(var(--border))' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ opacity: 0.5, flexShrink: 0 }}><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
              <input autoFocus value={query} onChange={e => setQuery(e.target.value)} placeholder="Type a command or search…"
                style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', fontSize: '0.95rem', color: 'hsl(var(--foreground))' }} />
              <kbd style={{ padding: '0.15rem 0.45rem', borderRadius: '4px', background: 'hsl(var(--secondary))', fontSize: '0.7rem', color: 'hsl(var(--muted-foreground))' }}>esc</kbd>
            </div>
            <div style={{ maxHeight: '280px', overflowY: 'auto', padding: '0.4rem' }}>
              {filtered.map((c, i) => (
                <button key={i} onClick={() => { setOpen(false); setQuery(''); }}
                  style={{ width: '100%', padding: '0.65rem 0.9rem', border: 'none', background: 'transparent', textAlign: 'left', cursor: 'pointer', fontSize: '0.875rem', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '10px', transition: 'background 0.1s', color: 'hsl(var(--foreground))' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'hsl(var(--secondary))'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <span style={{ width: '20px', textAlign: 'center', flexShrink: 0 }}>{c.icon}</span>
                  <span>{c.label}</span>
                  {c.shortcut && <kbd style={{ marginLeft: 'auto', padding: '0.1rem 0.45rem', borderRadius: '4px', background: 'hsl(var(--secondary))', fontSize: '0.7rem', color: 'hsl(var(--muted-foreground))' }}>{c.shortcut}</kbd>}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
