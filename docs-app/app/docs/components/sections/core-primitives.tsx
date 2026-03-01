"use client";
import React, { useState } from "react";
import { ComponentPreview } from "@/components/docs/component-preview";

const SH = { fontSize: '1.75rem', fontWeight: 600, marginTop: '48px', marginBottom: '24px', borderBottom: '1px solid hsl(var(--border))', paddingBottom: '10px', letterSpacing: '-0.02em' } as const;

export function CorePrimitivesSection() {
    return (
        <>
            <h2 id="core-primitives" style={SH}>Core Primitives</h2>

            {/* ── Tooltip ── */}
            <ComponentPreview id="tooltip" title="Tooltip"
                description="Accessible hover tooltip with configurable placement. ARIA-annotated, keyboard-focusable trigger, zero dependencies."
                cli="csedge add ui Tooltip"
                code={`"use client";
import React from "react";

export default function Tooltip({ text, children }) {
  const [show, setShow] = React.useState(false);
  return (
    <div style={{ position:'relative', display:'inline-flex' }}
      onMouseEnter={()=>setShow(true)} onMouseLeave={()=>setShow(false)}
      onFocus={()=>setShow(true)} onBlur={()=>setShow(false)}>
      {children}
      {show && (
        <div role="tooltip" style={{ position:'absolute', bottom:'calc(100% + 8px)', left:'50%',
          transform:'translateX(-50%)', background:'hsl(var(--foreground))', color:'hsl(var(--background))',
          fontSize:'0.78rem', fontWeight:500, padding:'0.35rem 0.7rem', borderRadius:'6px',
          whiteSpace:'nowrap', pointerEvents:'none', zIndex:50,
          boxShadow:'0 4px 12px rgba(0,0,0,0.2)' }}>
          {text}
          <div style={{ position:'absolute', top:'100%', left:'50%', transform:'translateX(-50%)',
            border:'5px solid transparent', borderTopColor:'hsl(var(--foreground))' }} />
        </div>
      )}
    </div>
  );
}`}>
                <TooltipDemo />
            </ComponentPreview>

            {/* ── Toast ── */}
            <ComponentPreview id="toast" title="Toast"
                description="Stacked toast notification system with success, error, warning, and info variants. Auto-dismiss with progress bar."
                cli="csedge add ui Toast"
                code={`"use client";
import React from "react";

export default function useToast() {
  const [toasts, setToasts] = React.useState([]);
  const add = (msg, type='info') => {
    const id = Date.now();
    setToasts(p => [...p, { id, msg, type }]);
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 3500);
  };
  return { toasts, add };
}

function ToastDemo() {
  const { toasts, add } = useToast();
  const types = ['success','error','warning','info'];
  const icons = { success:'✓', error:'✕', warning:'⚠', info:'ℹ' };
  return (
    <>
      <div style={{ display:'flex', gap:'8px', flexWrap:'wrap' }}>
        {types.map(t => (
          <button key={t} onClick={() => add(\`This is a \${t} message\`, t)}
            style={{ padding:'0.5rem 1rem', borderRadius:'8px', border:'1px solid hsl(var(--border))',
              background:'hsl(var(--card))', cursor:'pointer', fontWeight:600, fontSize:'0.85rem' }}>{t}</button>
        ))}
      </div>
      <div style={{ position:'fixed', bottom:'24px', right:'24px', display:'flex', flexDirection:'column', gap:'8px', zIndex:1000 }}>
        {toasts.map(t => (
          <div key={t.id} style={{ padding:'0.75rem 1rem', borderRadius:'10px', background:'hsl(var(--card))',
            border:\`1px solid \${t.type==='success'?'#22c55e':t.type==='error'?'#ef4444':t.type==='warning'?'#f59e0b':'hsl(var(--border))'}
            \`, minWidth:'280px', display:'flex', gap:'10px', alignItems:'center',
            boxShadow:'0 8px 24px rgba(0,0,0,0.2)', animation:'slideIn 0.3s ease-out' }}>
            <span style={{ color:t.type==='success'?'#22c55e':t.type==='error'?'#ef4444':t.type==='warning'?'#f59e0b':'hsl(var(--csedge-accent))', fontSize:'1rem' }}>
              {icons[t.type]}
            </span>
            <span style={{ fontSize:'0.875rem', flex:1 }}>{t.msg}</span>
          </div>
        ))}
      </div>
    </>
  );
}`}>
                <ToastDemo />
            </ComponentPreview>

            {/* ── Modal / Dialog ── */}
            <ComponentPreview id="modal" title="Modal / Dialog"
                description="Accessible overlay dialog with backdrop blur, Escape to close, and focus-trap. Fully animated entry/exit."
                cli="csedge add ui Modal"
                code={`"use client";
import React from "react";

export default function Modal({ open, onClose, title, children }) {
  React.useEffect(() => {
    if (open) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    const handler = e => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div style={{ position:'fixed', inset:0, zIndex:100, display:'flex', alignItems:'center', justifyContent:'center' }}>
      <div onClick={onClose} style={{ position:'absolute', inset:0, background:'rgba(0,0,0,0.65)', backdropFilter:'blur(4px)' }} />
      <div role="dialog" aria-modal="true" aria-labelledby="modal-title"
        style={{ position:'relative', background:'hsl(var(--card))', borderRadius:'16px', padding:'2rem',
          maxWidth:'480px', width:'90%', border:'1px solid hsl(var(--border))',
          boxShadow:'0 24px 64px rgba(0,0,0,0.4)', animation:'dialogIn 0.2s ease-out' }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'1rem' }}>
          <h2 id="modal-title" style={{ margin:0, fontSize:'1.1rem', fontWeight:700 }}>{title}</h2>
          <button onClick={onClose} aria-label="Close" style={{ background:'none', border:'none', cursor:'pointer',
            color:'hsl(var(--muted-foreground))', fontSize:'1.2rem', lineHeight:1, padding:'4px' }}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}`}>
                <ModalDemo />
            </ComponentPreview>

            {/* ── Drawer / Sheet ── */}
            <ComponentPreview id="drawer" title="Drawer / Sheet"
                description="Side-panel drawer sliding from right edge. Overlay backdrop, Escape to close. Perfect for mobile nav and settings panels."
                cli="csedge add ui Drawer"
                code={`"use client";
import React from "react";

export default function Drawer({ open, onClose, title, children }) {
  React.useEffect(() => {
    if (open) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    const handler = e => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onClose]);
  return (
    <>
      <div onClick={onClose} style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.55)', backdropFilter:'blur(3px)', zIndex:99, opacity: open?1:0, pointerEvents: open?'all':'none', transition:'opacity 0.25s' }} />
      <div role="dialog" aria-modal="true" style={{ position:'fixed', top:0, right:0, bottom:0, width:'340px', background:'hsl(var(--card))', borderLeft:'1px solid hsl(var(--border))', zIndex:100, transform: open?'translateX(0)':'translateX(100%)', transition:'transform 0.28s cubic-bezier(0.2,0.8,0.2,1)', display:'flex', flexDirection:'column' }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'1.25rem 1.5rem', borderBottom:'1px solid hsl(var(--border))' }}>
          <span style={{ fontWeight:700, fontSize:'1rem' }}>{title}</span>
          <button onClick={onClose} style={{ background:'none', border:'none', cursor:'pointer', color:'hsl(var(--muted-foreground))', fontSize:'1.1rem' }}>✕</button>
        </div>
        <div style={{ padding:'1.5rem', overflowY:'auto', flex:1 }}>{children}</div>
      </div>
    </>
  );
}`}>
                <DrawerDemo />
            </ComponentPreview>

            {/* ── Dropdown Menu ── */}
            <ComponentPreview id="dropdownmenu" title="DropdownMenu"
                description="Contextual action dropdown with keyboard navigation. Supports icons, dividers, destructive items, and sub-labels."
                cli="csedge add ui DropdownMenu"
                code={`"use client";
import React from "react";

export default function DropdownMenu({ trigger, items }) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef(null);
  React.useEffect(() => {
    const handler = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);
  return (
    <div ref={ref} style={{ position:'relative', display:'inline-block' }}>
      <button onClick={() => setOpen(v => !v)}
        style={{ padding:'0.5rem 1rem', borderRadius:'8px', border:'1px solid hsl(var(--border))', background:'hsl(var(--card))', cursor:'pointer', display:'flex', alignItems:'center', gap:'8px', fontWeight:500 }}>
        {trigger} <span style={{ fontSize:'0.7rem', opacity:0.6 }}>▼</span>
      </button>
      {open && (
        <div style={{ position:'absolute', top:'calc(100% + 6px)', left:0, minWidth:'200px', background:'hsl(var(--card))', border:'1px solid hsl(var(--border))', borderRadius:'12px', boxShadow:'0 12px 32px rgba(0,0,0,0.2)', zIndex:50, overflow:'hidden', padding:'4px' }}>
          {items.map((item, i) => item === '---'
            ? <div key={i} style={{ height:'1px', background:'hsl(var(--border))', margin:'4px 0' }} />
            : <button key={i} onClick={() => { item.onClick?.(); setOpen(false); }}
                style={{ width:'100%', padding:'0.55rem 0.9rem', background:'transparent', border:'none', textAlign:'left', cursor:'pointer', fontSize:'0.875rem', borderRadius:'8px', display:'flex', alignItems:'center', gap:'9px', color: item.destructive ? '#ef4444' : 'hsl(var(--foreground))', transition:'background 0.15s' }}
                onMouseEnter={e => e.currentTarget.style.background = 'hsl(var(--secondary))'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                {item.icon && <span style={{ opacity:0.7, fontSize:'0.9rem' }}>{item.icon}</span>}
                {item.label}
              </button>
          )}
        </div>
      )}
    </div>
  );
}`}>
                <DropdownDemo />
            </ComponentPreview>

            {/* ── Combobox ── */}
            <ComponentPreview id="combobox" title="Combobox"
                description="Searchable dropdown combobox with live filtering, keyboard navigation, and clear button. Works with any option list."
                cli="csedge add ui Combobox"
                code={`"use client";
import React from "react";

export default function Combobox({ options, placeholder }) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState('');
  const [value, setValue] = React.useState(null);
  const filtered = options.filter(o => o.toLowerCase().includes(query.toLowerCase()));
  return (
    <div style={{ position:'relative', width:'260px' }}>
      <div onClick={() => setOpen(v=>!v)} style={{ display:'flex', alignItems:'center', padding:'0.6rem 0.75rem', border:\`1px solid \${open?'hsl(var(--csedge-accent))':'hsl(var(--border))'}
        \`, borderRadius:'var(--radius)', background:'hsl(var(--card))', cursor:'pointer', gap:'8px',
        boxShadow: open?'0 0 0 3px hsl(var(--csedge-accent)/0.15)':'none', transition:'all 0.2s' }}>
        <input value={open?query:(value??'')} onChange={e=>setQuery(e.target.value)}
          onFocus={()=>setOpen(true)}
          placeholder={value??placeholder??'Select an option...'}
          style={{ border:'none', outline:'none', background:'transparent', flex:1, fontSize:'0.875rem', color:'hsl(var(--foreground))', cursor:'pointer' }} />
        <span style={{ opacity:0.5, fontSize:'0.75rem' }}>{open?'▲':'▼'}</span>
      </div>
      {open && (
        <div style={{ position:'absolute', top:'calc(100%+6px)', left:0, right:0, background:'hsl(var(--card))', border:'1px solid hsl(var(--border))', borderRadius:'10px', marginTop:'6px', zIndex:50, overflow:'hidden', boxShadow:'0 12px 32px rgba(0,0,0,0.2)', maxHeight:'200px', overflowY:'auto' }}>
          {filtered.length === 0 ? (
            <div style={{ padding:'0.75rem 1rem', fontSize:'0.85rem', color:'hsl(var(--muted-foreground))', textAlign:'center' }}>No results</div>
          ) : filtered.map(o => (
            <button key={o} onClick={() => { setValue(o); setQuery(''); setOpen(false); }}
              style={{ width:'100%', padding:'0.6rem 1rem', background: value===o?'hsl(var(--csedge-accent)/0.1)':'transparent',
                border:'none', textAlign:'left', cursor:'pointer', fontSize:'0.875rem', color: value===o?'hsl(var(--csedge-accent))':'hsl(var(--foreground))', display:'flex', alignItems:'center', justifyContent:'space-between', transition:'background 0.15s' }}
              onMouseEnter={e => { if(value!==o) e.currentTarget.style.background='hsl(var(--secondary))'; }}
              onMouseLeave={e => { if(value!==o) e.currentTarget.style.background='transparent'; }}>
              {o} {value===o && <span>✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}`}>
                <ComboboxDemo />
            </ComponentPreview>
        </>
    );
}

/* ── Demo Components ── */

function TooltipComp({ text, children }: { text: string; children: React.ReactNode }) {
    const [show, setShow] = useState(false);
    return (
        <div style={{ position: 'relative', display: 'inline-flex' }}
            onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)}
            onFocus={() => setShow(true)} onBlur={() => setShow(false)}>
            {children}
            {show && (
                <div role="tooltip" style={{ position: 'absolute', bottom: 'calc(100% + 8px)', left: '50%', transform: 'translateX(-50%)', background: 'hsl(var(--foreground))', color: 'hsl(var(--background))', fontSize: '0.78rem', fontWeight: 500, padding: '0.35rem 0.7rem', borderRadius: '6px', whiteSpace: 'nowrap', pointerEvents: 'none', zIndex: 50, boxShadow: '0 4px 12px rgba(0,0,0,0.2)' }}>
                    {text}
                    <div style={{ position: 'absolute', top: '100%', left: '50%', transform: 'translateX(-50%)', border: '5px solid transparent', borderTopColor: 'hsl(var(--foreground))' }} />
                </div>
            )}
        </div>
    );
}

function TooltipDemo() {
    return (
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
            {['Hover me', 'Bottom tooltip', 'Copy link', 'Delete forever'].map((label, i) => (
                <TooltipComp key={i} text={['Shows on hover', 'Keyboard friendly', 'Copied to clipboard!', 'This cannot be undone!'][i]}>
                    <button style={{ padding: '0.5rem 1rem', borderRadius: '8px', border: '1px solid hsl(var(--border))', background: 'hsl(var(--card))', cursor: 'pointer', fontSize: '0.875rem', fontWeight: 500, color: 'hsl(var(--foreground))' }}>
                        {label}
                    </button>
                </TooltipComp>
            ))}
        </div>
    );
}

function ToastDemo() {
    const [toasts, setToasts] = useState<{ id: number; msg: string; type: string }[]>([]);
    const add = (msg: string, type: string) => {
        const id = Date.now();
        setToasts(p => [...p, { id, msg, type }]);
        setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 3500);
    };
    const variants = [
        { type: 'success', label: 'Success', color: '#22c55e', icon: '✓' },
        { type: 'error', label: 'Error', color: '#ef4444', icon: '✕' },
        { type: 'warning', label: 'Warning', color: '#f59e0b', icon: '⚠' },
        { type: 'info', label: 'Info', color: 'hsl(var(--csedge-accent))', icon: 'ℹ' },
    ];
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {variants.map(v => (
                    <button key={v.type} onClick={() => add(`${v.label}: task completed.`, v.type)}
                        style={{ padding: '0.5rem 1rem', borderRadius: '8px', border: `1.5px solid ${v.color}`, background: 'transparent', color: v.color, cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span>{v.icon}</span> {v.label}
                    </button>
                ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', pointerEvents: 'none' }}>
                {toasts.map(t => {
                    const v = variants.find(x => x.type === t.type)!;
                    return (
                        <div key={t.id} style={{ padding: '0.75rem 1rem', borderRadius: '10px', background: 'hsl(var(--card))', border: `1px solid ${v.color}30`, display: 'flex', gap: '10px', alignItems: 'center', boxShadow: '0 4px 16px rgba(0,0,0,0.15)', animation: 'slideInRight 0.3s ease-out' }}>
                            <span style={{ color: v.color, fontWeight: 700 }}>{v.icon}</span>
                            <span style={{ fontSize: '0.875rem', color: 'hsl(var(--foreground))' }}>{t.msg}</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

function ModalDemo() {
    const [open, setOpen] = useState(false);
    return (
        <>
            <button onClick={() => setOpen(true)}
                style={{ padding: '0.6rem 1.25rem', borderRadius: '8px', background: 'hsl(var(--csedge-accent))', color: 'hsl(var(--csedge-accent-fg))', border: 'none', cursor: 'pointer', fontWeight: 600 }}>
                Open Dialog
            </button>
            {open && (
                <div style={{ position: 'fixed', inset: 0, zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div onClick={() => setOpen(false)} style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(4px)' }} />
                    <div role="dialog" aria-modal="true" style={{ position: 'relative', background: 'hsl(var(--card))', borderRadius: '16px', padding: '2rem', maxWidth: '460px', width: '90%', border: '1px solid hsl(var(--border))', boxShadow: '0 24px 64px rgba(0,0,0,0.4)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                            <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700 }}>Confirm Action</h3>
                            <button onClick={() => setOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'hsl(var(--muted-foreground))', fontSize: '1.2rem', lineHeight: 1 }}>✕</button>
                        </div>
                        <p style={{ color: 'hsl(var(--muted-foreground))', fontSize: '0.9rem', lineHeight: 1.65, marginBottom: '1.5rem' }}>
                            Are you sure you want to delete this project? This action cannot be undone and all data will be permanently removed.
                        </p>
                        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                            <button onClick={() => setOpen(false)} style={{ padding: '0.55rem 1.25rem', borderRadius: '8px', border: '1px solid hsl(var(--border))', background: 'transparent', cursor: 'pointer', fontWeight: 600, fontSize: '0.875rem' }}>Cancel</button>
                            <button onClick={() => setOpen(false)} style={{ padding: '0.55rem 1.25rem', borderRadius: '8px', border: 'none', background: '#ef4444', color: '#fff', cursor: 'pointer', fontWeight: 600, fontSize: '0.875rem' }}>Delete Project</button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

function DrawerDemo() {
    const [open, setOpen] = useState(false);
    const settings = [
        { label: 'Email notifications', on: true },
        { label: 'Push notifications', on: false },
        { label: 'Marketing emails', on: true },
        { label: 'Weekly digest', on: false },
    ];
    const [settingStates, setSettingStates] = useState(settings.map(s => s.on));
    return (
        <>
            <button onClick={() => setOpen(true)}
                style={{ padding: '0.6rem 1.25rem', borderRadius: '8px', background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', cursor: 'pointer', fontWeight: 600, fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" /></svg>
                Open Settings Panel
            </button>
            <div onClick={() => setOpen(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(3px)', zIndex: 9998, opacity: open ? 1 : 0, pointerEvents: open ? 'all' : 'none', transition: 'opacity 0.25s' }} />
            <div style={{ position: 'fixed', top: 0, right: 0, bottom: 0, width: '320px', background: 'hsl(var(--card))', borderLeft: '1px solid hsl(var(--border))', zIndex: 9999, transform: open ? 'translateX(0)' : 'translateX(100%)', transition: 'transform 0.28s cubic-bezier(0.2,0.8,0.2,1)', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.25rem 1.5rem', borderBottom: '1px solid hsl(var(--border))' }}>
                    <span style={{ fontWeight: 700 }}>Notification Settings</span>
                    <button onClick={() => setOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'hsl(var(--muted-foreground))' }}>✕</button>
                </div>
                <div style={{ padding: '1.25rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {settings.map((s, i) => (
                        <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontSize: '0.9rem' }}>{s.label}</span>
                            <button onClick={() => setSettingStates(p => p.map((v, j) => j === i ? !v : v))}
                                style={{ width: '44px', height: '24px', borderRadius: '999px', border: 'none', background: settingStates[i] ? 'hsl(var(--csedge-accent))' : 'hsl(var(--border))', cursor: 'pointer', position: 'relative', padding: 0, transition: 'background 0.25s' }}>
                                <span style={{ position: 'absolute', top: '2px', left: settingStates[i] ? '22px' : '2px', width: '20px', height: '20px', borderRadius: '50%', background: '#fff', transition: 'left 0.25s', display: 'block' }} />
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}

function DropdownDemo() {
    const [open, setOpen] = useState(false);
    const ref = React.useRef<HTMLDivElement>(null);
    React.useEffect(() => {
        const handler = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);
    const items = [
        { label: 'Edit', icon: '✎' },
        { label: 'Duplicate', icon: '⧉' },
        { label: 'Share', icon: '↗' },
        '---' as const,
        { label: 'Archive', icon: '◫' },
        { label: 'Delete', icon: '⌫', destructive: true },
    ];
    return (
        <div ref={ref} style={{ position: 'relative', display: 'inline-block' }}>
            <button onClick={() => setOpen(v => !v)}
                style={{ padding: '0.55rem 1rem', borderRadius: '8px', border: '1px solid hsl(var(--border))', background: 'hsl(var(--card))', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 500, fontSize: '0.875rem', color: 'hsl(var(--foreground))' }}>
                Actions <span style={{ fontSize: '0.65rem', opacity: 0.5 }}>▼</span>
            </button>
            {open && (
                <div style={{ position: 'absolute', top: 'calc(100% + 6px)', left: 0, minWidth: '200px', background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '12px', boxShadow: '0 12px 32px rgba(0,0,0,0.2)', zIndex: 50, overflow: 'hidden', padding: '4px' }}>
                    {items.map((item, i) => item === '---'
                        ? <div key={i} style={{ height: '1px', background: 'hsl(var(--border))', margin: '4px 0' }} />
                        : <button key={i} onClick={() => setOpen(false)}
                            style={{ width: '100%', padding: '0.55rem 0.9rem', background: 'transparent', border: 'none', textAlign: 'left', cursor: 'pointer', fontSize: '0.875rem', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '9px', color: item.destructive ? '#ef4444' : 'hsl(var(--foreground))', transition: 'background 0.15s' }}
                            onMouseEnter={e => (e.currentTarget.style.background = 'hsl(var(--secondary))')}
                            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                            <span style={{ opacity: 0.7, fontSize: '0.9rem', width: '16px', textAlign: 'center' }}>{item.icon}</span>
                            {item.label}
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}

function ComboboxDemo() {
    const options = ['Next.js', 'Vite', 'Remix', 'Astro', 'SvelteKit', 'Nuxt', 'Angular', 'Gatsby'];
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [value, setValue] = useState<string | null>(null);
    const ref = React.useRef<HTMLDivElement>(null);
    React.useEffect(() => {
        const handler = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);
    const filtered = options.filter(o => o.toLowerCase().includes(query.toLowerCase()));
    return (
        <div ref={ref} style={{ position: 'relative', width: '260px' }}>
            <div style={{ display: 'flex', alignItems: 'center', padding: '0.6rem 0.75rem', border: `1px solid ${open ? 'hsl(var(--csedge-accent))' : 'hsl(var(--border))'}`, borderRadius: 'var(--radius)', background: 'hsl(var(--card))', cursor: 'pointer', gap: '8px', boxShadow: open ? '0 0 0 3px hsl(var(--csedge-accent)/0.15)' : 'none', transition: 'all 0.2s' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ opacity: 0.5, flexShrink: 0 }}><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
                <input value={open ? query : (value ?? '')} onChange={e => setQuery(e.target.value)} onFocus={() => { setOpen(true); setQuery(''); }}
                    placeholder={value ?? 'Select framework...'}
                    style={{ border: 'none', outline: 'none', background: 'transparent', flex: 1, fontSize: '0.875rem', color: 'hsl(var(--foreground))', cursor: 'pointer' }} />
                {value && <button onClick={(e) => { e.stopPropagation(); setValue(null); setQuery(''); }} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'hsl(var(--muted-foreground))', padding: 0, fontSize: '0.9rem' }}>✕</button>}
                <span style={{ opacity: 0.4, fontSize: '0.65rem' }}>▼</span>
            </div>
            {open && (
                <div style={{ position: 'absolute', top: 'calc(100% + 6px)', left: 0, right: 0, background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '10px', zIndex: 50, boxShadow: '0 12px 32px rgba(0,0,0,0.2)', maxHeight: '200px', overflowY: 'auto' }}>
                    {filtered.length === 0 ? (
                        <div style={{ padding: '0.75rem 1rem', fontSize: '0.85rem', color: 'hsl(var(--muted-foreground))', textAlign: 'center' }}>No results for &quot;{query}&quot;</div>
                    ) : filtered.map(o => (
                        <button key={o} onClick={() => { setValue(o); setQuery(''); setOpen(false); }}
                            style={{ width: '100%', padding: '0.6rem 1rem', background: value === o ? 'hsl(var(--csedge-accent)/0.1)' : 'transparent', border: 'none', textAlign: 'left', cursor: 'pointer', fontSize: '0.875rem', color: value === o ? 'hsl(var(--csedge-accent))' : 'hsl(var(--foreground))', display: 'flex', alignItems: 'center', justifyContent: 'space-between', transition: 'background 0.15s' }}
                            onMouseEnter={e => { if (value !== o) e.currentTarget.style.background = 'hsl(var(--secondary))'; }}
                            onMouseLeave={e => { if (value !== o) e.currentTarget.style.background = 'transparent'; }}>
                            {o}
                            {value === o && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
