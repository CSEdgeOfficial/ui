"use client";
import React, { useState } from "react";
import { ComponentPreview } from "@/components/docs/component-preview";

const SH = { fontSize: '1.75rem', fontWeight: 600, marginTop: '48px', marginBottom: '24px', borderBottom: '1px solid hsl(var(--border))', paddingBottom: '10px', letterSpacing: '-0.02em' } as const;

export function FeedbackSection() {
    return (
        <>
            <h2 id="feedback" style={SH}>Feedback &amp; Status</h2>

            <ComponentPreview id="toast" title="Toast / Notification"
                description="Stacked toast notification system with success, error, warning, and info variants. Auto-dismiss with animation."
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
}`}>
                <ToastDemo />
            </ComponentPreview>

            <ComponentPreview id="alert" title="Alert / Banner"
                description="Inline alert banner for errors, warnings, info, and success states. Dismissible with optional action button."
                code={`"use client";
import React from "react";

export default function Alert({ type='info', title, message, onDismiss }) {
  const colors = { success:'#22c55e', error:'#ef4444', warning:'#f59e0b', info:'hsl(var(--csedge-accent))' };
  const icons  = { success:'✓', error:'✕', warning:'⚠', info:'ℹ' };
  const color = colors[type];
  return (
    <div style={{ display:'flex', alignItems:'flex-start', gap:'12px', padding:'1rem', borderRadius:'10px',
      background:\`\${color}18\`, border:\`1px solid \${color}40\` }}>
      <span style={{ color, fontWeight:700, fontSize:'1rem', flexShrink:0 }}>{icons[type]}</span>
      <div style={{ flex:1 }}>
        <div style={{ fontWeight:600, fontSize:'0.9rem', marginBottom:'2px' }}>{title}</div>
        <div style={{ fontSize:'0.83rem', opacity:0.8 }}>{message}</div>
      </div>
      {onDismiss && <button onClick={onDismiss} style={{ background:'none', border:'none', cursor:'pointer', color:'inherit', opacity:0.5, fontSize:'1rem', lineHeight:1 }}>✕</button>}
    </div>
  );
}`}>
                <AlertDemo />
            </ComponentPreview>

            <ComponentPreview id="progressbar" title="Progress Bar"
                description="Animated linear progress bar with label. Supports indeterminate state for unknown durations."
                code={`"use client";
import React from "react";

export default function ProgressBar({ value, label, color }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:'6px', width:'100%' }}>
      <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.85rem' }}>
        <span>{label}</span>
        <span style={{ fontWeight:700, color:'hsl(var(--csedge-accent))' }}>{value}%</span>
      </div>
      <div style={{ height:'8px', borderRadius:'999px', background:'hsl(var(--secondary))', overflow:'hidden' }}>
        <div style={{ height:'100%', borderRadius:'999px', width:\`\${value}%\`, background:'hsl(var(--csedge-accent))', transition:'width 0.4s ease' }} />
      </div>
    </div>
  );
}`}>
                <ProgressBarDemo />
            </ComponentPreview>

            <ComponentPreview id="skeleton" title="Skeleton Loader"
                description="Shimmer placeholder that mimics the shape of loading content. Drop-in replacement for any loading state."
                code={`"use client";
import React from "react";

export default function Skeleton({ width='100%', height='1rem', rounded='6px' }) {
  return (
    <div style={{ width, height, borderRadius:rounded, background:'linear-gradient(90deg, hsl(var(--secondary)) 25%, hsl(var(--muted)) 50%, hsl(var(--secondary)) 75%)', backgroundSize:'200% 100%', animation:'shimmer 1.4s infinite linear' }} />
  );
}
/* CSS: @keyframes shimmer { from { backgroundPosition: 200% 0; } to { backgroundPosition: -200% 0; } } */`}>
                <SkeletonDemo />
            </ComponentPreview>

            <ComponentPreview id="badge" title="Badge"
                description="Status and count badges. Variants: default, success, warning, error, info. Supports dot-only mode."
                code={`"use client";
import React from "react";

export default function Badge({ children, variant='default' }) {
  const colors = {
    default: 'hsl(var(--secondary))',
    success: '#22c55e22',
    warning: '#f59e0b22',
    error:   '#ef444422',
    info:    'hsl(var(--csedge-accent)/0.12)',
  };
  const textColors = {
    default: 'hsl(var(--foreground))',
    success: '#16a34a',
    warning: '#b45309',
    error:   '#dc2626',
    info:    'hsl(var(--csedge-accent))',
  };
  return (
    <span style={{ padding:'0.2rem 0.6rem', borderRadius:'999px', fontSize:'0.72rem', fontWeight:700, background:colors[variant], color:textColors[variant], display:'inline-flex', alignItems:'center', gap:'4px' }}>
      {children}
    </span>
  );
}`}>
                <BadgeDemo />
            </ComponentPreview>
        </>
    );
}

function ToastDemo() {
    const [toasts, setToasts] = useState<{ id: number; msg: string; type: string }[]>([]);
    const variants = [
        { type: 'success', label: 'Success', color: '#22c55e', icon: '✓' },
        { type: 'error', label: 'Error', color: '#ef4444', icon: '✕' },
        { type: 'warning', label: 'Warning', color: '#f59e0b', icon: '⚠' },
        { type: 'info', label: 'Info', color: 'hsl(var(--csedge-accent))', icon: 'ℹ' },
    ];
    const add = (msg: string, type: string) => {
        const id = Date.now();
        setToasts(p => [...p, { id, msg, type }]);
        setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 3500);
    };
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%' }}>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {variants.map(v => (
                    <button key={v.type} onClick={() => add(`${v.label}: operation completed.`, v.type)}
                        style={{ padding: '0.45rem 0.9rem', borderRadius: '8px', border: `1.5px solid ${v.color}`, background: 'transparent', color: v.color, cursor: 'pointer', fontWeight: 600, fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span>{v.icon}</span> {v.label}
                    </button>
                ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {toasts.map(t => {
                    const v = variants.find(x => x.type === t.type)!;
                    return (
                        <div key={t.id} style={{ padding: '0.75rem 1rem', borderRadius: '10px', background: 'hsl(var(--card))', border: `1px solid ${v.color}30`, display: 'flex', gap: '10px', alignItems: 'center', boxShadow: '0 4px 16px rgba(0,0,0,0.15)', animation: 'slideInRight 0.3s ease-out' }}>
                            <span style={{ color: v.color, fontWeight: 700 }}>{v.icon}</span>
                            <span style={{ fontSize: '0.875rem' }}>{t.msg}</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

function AlertDemo() {
    const [dismissed, setDismissed] = useState<string[]>([]);
    const alerts = [
        { type: 'success', title: 'Deployed successfully', message: 'Your changes are now live on production.' },
        { type: 'error', title: 'Build failed', message: 'TypeScript error in src/components/Header.tsx:24' },
        { type: 'warning', title: 'Deprecation notice', message: 'This API will be removed in v3.0. Migrate to the new SDK.' },
        { type: 'info', title: 'New template available', message: 'Check out the new SaaS Dashboard template.' },
    ] as const;
    const colors = { success: '#22c55e', error: '#ef4444', warning: '#f59e0b', info: 'hsl(var(--csedge-accent))' };
    const icons = { success: '✓', error: '✕', warning: '⚠', info: 'ℹ' };
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%', maxWidth: '500px' }}>
            {alerts.filter(a => !dismissed.includes(a.title)).map(a => {
                const color = colors[a.type];
                return (
                    <div key={a.title} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', padding: '0.875rem 1rem', borderRadius: '10px', background: `${color}18`, border: `1px solid ${color}40` }}>
                        <span style={{ color, fontWeight: 700, flexShrink: 0 }}>{icons[a.type]}</span>
                        <div style={{ flex: 1 }}>
                            <div style={{ fontWeight: 600, fontSize: '0.875rem', marginBottom: '2px' }}>{a.title}</div>
                            <div style={{ fontSize: '0.8rem', opacity: 0.8 }}>{a.message}</div>
                        </div>
                        <button onClick={() => setDismissed(d => [...d, a.title])} style={{ background: 'none', border: 'none', cursor: 'pointer', opacity: 0.5, fontSize: '0.9rem', lineHeight: 1, padding: 0 }}>✕</button>
                    </div>
                );
            })}
            {dismissed.length > 0 && (
                <button onClick={() => setDismissed([])} style={{ padding: '0.4rem 0.8rem', borderRadius: '6px', border: '1px solid hsl(var(--border))', background: 'transparent', cursor: 'pointer', fontSize: '0.8rem', color: 'hsl(var(--muted-foreground))' }}>Reset</button>
            )}
        </div>
    );
}

function ProgressBarDemo() {
    const [vals, setVals] = useState([72, 45, 91]);
    const labels = ['Storage used', 'Monthly quota', 'API rate limit'];
    const colors = ['hsl(var(--csedge-accent))', '#22c55e', '#f59e0b'];
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%', maxWidth: '340px' }}>
            {labels.map((l, i) => (
                <div key={l} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem' }}>
                        <span>{l}</span>
                        <span style={{ fontWeight: 700, color: colors[i] }}>{vals[i]}%</span>
                    </div>
                    <div style={{ height: '7px', borderRadius: '999px', background: 'hsl(var(--secondary))', overflow: 'hidden' }}>
                        <div style={{ height: '100%', borderRadius: '999px', width: `${vals[i]}%`, background: colors[i], transition: 'width 0.4s ease' }} />
                    </div>
                </div>
            ))}
        </div>
    );
}

function SkeletonDemo() {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '300px' }}>
            <style>{`@keyframes shimmer { from { background-position: 200% 0; } to { background-position: -200% 0; } }`}</style>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '50%', flexShrink: 0, background: 'linear-gradient(90deg, hsl(var(--secondary)) 25%, hsl(var(--muted)) 50%, hsl(var(--secondary)) 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.4s infinite linear' }} />
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <div style={{ height: '12px', borderRadius: '6px', width: '70%', background: 'linear-gradient(90deg, hsl(var(--secondary)) 25%, hsl(var(--muted)) 50%, hsl(var(--secondary)) 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.4s infinite linear' }} />
                    <div style={{ height: '10px', borderRadius: '6px', width: '45%', background: 'linear-gradient(90deg, hsl(var(--secondary)) 25%, hsl(var(--muted)) 50%, hsl(var(--secondary)) 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.4s infinite linear' }} />
                </div>
            </div>
            {[100, 85, 60].map((w, i) => (
                <div key={i} style={{ height: '12px', borderRadius: '6px', width: `${w}%`, background: 'linear-gradient(90deg, hsl(var(--secondary)) 25%, hsl(var(--muted)) 50%, hsl(var(--secondary)) 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.4s infinite linear' }} />
            ))}
        </div>
    );
}

function BadgeDemo() {
    const items = [
        { label: 'Default', variant: 'default' },
        { label: 'Active', variant: 'success' },
        { label: 'Pending', variant: 'warning' },
        { label: 'Failed', variant: 'error' },
        { label: 'New', variant: 'info' },
        { label: '99+', variant: 'error' },
    ] as const;
    const colors = { default: 'hsl(var(--secondary))', success: '#22c55e22', warning: '#f59e0b22', error: '#ef444422', info: 'hsl(var(--csedge-accent)/0.12)' };
    const textColors = { default: 'hsl(var(--foreground))', success: '#16a34a', warning: '#b45309', error: '#dc2626', info: 'hsl(var(--csedge-accent))' };
    return (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
            {items.map(({ label, variant }) => (
                <span key={label} style={{ padding: '0.2rem 0.65rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: 700, background: colors[variant], color: textColors[variant], display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    {label}
                </span>
            ))}
        </div>
    );
}
