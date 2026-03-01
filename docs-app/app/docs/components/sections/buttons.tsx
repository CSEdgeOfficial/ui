"use client";
import React, { useState } from "react";
import { ComponentPreview } from "@/components/docs/component-preview";
import { Button } from "@/components/ui/button";

const SH = { fontSize: '1.75rem', fontWeight: 600, marginTop: '48px', marginBottom: '24px', borderBottom: '1px solid hsl(var(--border))', paddingBottom: '10px', letterSpacing: '-0.02em' } as const;

export function ButtonsSection() {
  return (
    <>
      <h2 id="buttons" style={SH}>Buttons &amp; Actions</h2>

      <ComponentPreview id="button" title="Button"
        description="Accessible button with primary, outline, ghost and destructive variants. Supports sizes sm / md / lg. Fully keyboard navigable."
        cli="csedge add ui Button"
        code={`"use client";
import React from "react";

export default function Component() {
  return (
    <div style={{ display:'flex', gap:'12px', flexWrap:'wrap', alignItems:'center' }}>
  <Button variant="primary">Primary</Button>
  <Button variant="outline">Outline</Button>
  <Button variant="ghost">Ghost</Button>
  <Button variant="destructive">Destructive</Button>
</div>
  );
}
`}>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
          <Button variant="primary">Primary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
        </div>
      </ComponentPreview>

      <ComponentPreview id="iconbutton" title="Icon Button"
        description="Square icon-only button with tooltip. Used for toolbars, action bars and compact UIs."
        code={`"use client";
import React from "react";

export default function IconButton({ icon, label }) {
  const [show, setShow] = React.useState(false);
  return (
    <div style={{ position:'relative', display:'inline-flex' }}
      onMouseEnter={()=>setShow(true)} onMouseLeave={()=>setShow(false)}>
      <button aria-label={label}
        style={{ width:'38px', height:'38px', borderRadius:'8px', border:'1px solid hsl(var(--border))', background:'hsl(var(--card))', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', transition:'all 0.15s' }}
        onMouseEnter={e=>{e.currentTarget.style.background='hsl(var(--secondary))';}}
        onMouseLeave={e=>{e.currentTarget.style.background='hsl(var(--card))';}}>
        {icon}
      </button>
      {show && <div role="tooltip" style={{ position:'absolute', bottom:'calc(100% + 6px)', left:'50%', transform:'translateX(-50%)', background:'hsl(var(--foreground))', color:'hsl(var(--background))', fontSize:'0.72rem', padding:'0.25rem 0.6rem', borderRadius:'5px', whiteSpace:'nowrap', pointerEvents:'none', zIndex:50 }}>{label}</div>}
    </div>
  );
}`}>
        <div style={{ display: 'flex', gap: '10px' }}>
          {[
            { icon: '⊕', label: 'Add item' },
            { icon: '✎', label: 'Edit' },
            { icon: '⌫', label: 'Delete' },
            { icon: '↗', label: 'Share' },
            { icon: '⋯', label: 'More options' },
          ].map(({ icon, label }) => (
            <IconButtonDemo key={label} icon={icon} label={label} />
          ))}
        </div>
      </ComponentPreview>

      <ComponentPreview id="loadingbutton" title="Loading Button"
        description="Button that displays an inline spinner on async actions. Disables itself while loading to prevent double-submission."
        code={`"use client";
import React from "react";

export default function LoadingButton({ onClick, children }) {
  const [loading, setLoading] = React.useState(false);
  const handle = async () => {
    setLoading(true);
    await onClick();
    setLoading(false);
  };
  return (
    <button onClick={handle} disabled={loading}
      style={{ display:'inline-flex', alignItems:'center', gap:'8px', padding:'0.55rem 1.25rem', borderRadius:'var(--radius)', border:'none', background:'hsl(var(--csedge-accent))', color:'hsl(var(--csedge-accent-fg))', fontWeight:600, fontSize:'0.875rem', cursor: loading?'not-allowed':'pointer', opacity: loading?0.75:1, transition:'opacity 0.2s' }}>
      {loading && <span style={{ width:'14px', height:'14px', borderRadius:'50%', border:'2.5px solid currentColor', borderTopColor:'transparent', display:'inline-block', animation:'spin 0.6s linear infinite' }} />}
      {loading ? 'Loading…' : children}
    </button>
  );
}`}>
        <LoadingButtonDemo />
      </ComponentPreview>

      <ComponentPreview id="cyberbutton" title="Cyber Button"
        description="Cyberpunk-style clipped button with neon hover glow. From the Holographic Glitch and Retro Cyberpunk templates."
        code={`"use client";
import React from "react";

export default function Component() {
  return (
    <button
  style={{ background:'transparent', border:'2px solid #ff0055', color:'#ff0055',
    padding:'10px 24px', textTransform:'uppercase', letterSpacing:'3px', fontWeight:900,
    clipPath:'polygon(10% 0,100% 0,100% 70%,90% 100%,0 100%,0 30%)', cursor:'pointer', transition:'all 0.3s' }}
  onMouseEnter={e=>{ e.currentTarget.style.background='#ff0055'; e.currentTarget.style.color='#fff'; e.currentTarget.style.boxShadow='0 0 20px #ff0055'; }}
  onMouseLeave={e=>{ e.currentTarget.style.background='transparent'; e.currentTarget.style.color='#ff0055'; e.currentTarget.style.boxShadow='none'; }}>
  ENGAGE
</button>
  );
}
`}>
        <button style={{ background: 'transparent', border: '2px solid #ff0055', color: '#ff0055', padding: '10px 24px', textTransform: 'uppercase', letterSpacing: '3px', fontWeight: 900, clipPath: 'polygon(10% 0,100% 0,100% 70%,90% 100%,0 100%,0 30%)', cursor: 'pointer', transition: 'all 0.3s' }}
          onMouseEnter={e => { const b = e.currentTarget; b.style.background = '#ff0055'; b.style.color = '#fff'; b.style.boxShadow = '0 0 20px #ff0055'; }}
          onMouseLeave={e => { const b = e.currentTarget; b.style.background = 'transparent'; b.style.color = '#ff0055'; b.style.boxShadow = 'none'; }}>
          ENGAGE
        </button>
      </ComponentPreview>

      <ComponentPreview id="buttongroup" title="Button Group"
        description="Segmented control / button group for layout toggles and mode switches."
        code={`"use client";
import React from "react";

export default function ButtonGroup({ options }) {
  const [active, setActive] = React.useState(options[0]);
  return (
    <div style={{ display:'inline-flex', border:'1px solid hsl(var(--border))', borderRadius:'var(--radius)', overflow:'hidden' }}>
      {options.map(o => (
        <button key={o} onClick={()=>setActive(o)}
          style={{ padding:'0.45rem 1rem', fontSize:'0.83rem', fontWeight:500, border:'none', borderRight:'1px solid hsl(var(--border))', cursor:'pointer', transition:'all 0.15s', background: active===o ? 'hsl(var(--csedge-accent))' : 'hsl(var(--card))', color: active===o ? 'hsl(var(--csedge-accent-fg))' : 'hsl(var(--foreground))' }}>
          {o}
        </button>
      ))}
    </div>
  );
}`}>
        <ButtonGroupDemo />
      </ComponentPreview>
    </>
  );
}

function IconButtonDemo({ icon, label }: { icon: string; label: string }) {
  const [show, setShow] = useState(false);
  return (
    <div style={{ position: 'relative', display: 'inline-flex' }}
      onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)}>
      <button aria-label={label}
        style={{ width: '38px', height: '38px', borderRadius: '8px', border: '1px solid hsl(var(--border))', background: 'hsl(var(--card))', color: 'hsl(var(--foreground))', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.15s', fontSize: '1.2rem' }}
        onMouseEnter={e => { e.currentTarget.style.background = 'hsl(var(--secondary))'; e.currentTarget.style.borderColor = 'hsl(var(--csedge-accent))'; }}
        onMouseLeave={e => { e.currentTarget.style.background = 'hsl(var(--card))'; e.currentTarget.style.borderColor = 'hsl(var(--border))'; }}>
        {icon}
      </button>
      {show && <div role="tooltip" style={{ position: 'absolute', bottom: 'calc(100% + 6px)', left: '50%', transform: 'translateX(-50%)', background: 'hsl(var(--foreground))', color: 'hsl(var(--background))', fontSize: '0.72rem', padding: '0.25rem 0.6rem', borderRadius: '5px', whiteSpace: 'nowrap', pointerEvents: 'none', zIndex: 50 }}>{label}</div>}
    </div>
  );
}

function LoadingButtonDemo() {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const handle = async () => {
    setLoading(true); setDone(false);
    await new Promise(r => setTimeout(r, 2000));
    setLoading(false); setDone(true);
    setTimeout(() => setDone(false), 2000);
  };
  return (
    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
      <button onClick={handle} disabled={loading}
        style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '0.55rem 1.25rem', borderRadius: 'var(--radius)', border: 'none', background: done ? '#22c55e' : 'hsl(var(--csedge-accent))', color: 'hsl(var(--csedge-accent-fg))', fontWeight: 600, fontSize: '0.875rem', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.8 : 1, transition: 'all 0.2s' }}>
        {loading && <span style={{ width: '13px', height: '13px', borderRadius: '50%', border: '2px solid rgba(255,255,255,0.4)', borderTopColor: '#fff', display: 'inline-block', animation: 'spin 0.6s linear infinite' }} />}
        {loading ? 'Processing…' : done ? '✓ Done!' : 'Save Changes'}
      </button>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

function ButtonGroupDemo() {
  const [active, setActive] = useState('List');
  const options = ['List', 'Grid', 'Table'];
  return (
    <div style={{ display: 'inline-flex', border: '1px solid hsl(var(--border))', borderRadius: 'var(--radius)', overflow: 'hidden' }}>
      {options.map((o, i) => (
        <button key={o} onClick={() => setActive(o)}
          style={{ padding: '0.45rem 1rem', fontSize: '0.83rem', fontWeight: 500, border: 'none', borderRight: i < options.length - 1 ? '1px solid hsl(var(--border))' : 'none', cursor: 'pointer', transition: 'all 0.15s', background: active === o ? 'hsl(var(--csedge-accent))' : 'hsl(var(--card))', color: active === o ? 'hsl(var(--csedge-accent-fg))' : 'hsl(var(--foreground))' }}>
          {o}
        </button>
      ))}
    </div>
  );
}
