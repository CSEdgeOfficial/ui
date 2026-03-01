"use client";
import { ComponentPreview } from "@/components/docs/component-preview";
import { Button } from "@/components/ui/button";

const SH = { fontSize: '1.75rem', fontWeight: 600, marginTop: '48px', marginBottom: '24px', borderBottom: '1px solid hsl(var(--border))', paddingBottom: '10px', letterSpacing: '-0.02em' } as const;

export function BasicInputsSection() {
    return (
        <>
            <h2 id="basic-inputs" style={SH}>Basic Inputs</h2>

            <ComponentPreview id="button" title="Button"
                description="Accessible button with primary, outline, ghost and destructive variants. Fully keyboard navigable."
                cli="csedge add ui Button"
                code={`"use client";
import React from "react";

export default function Component() {
  return (
    <div style={{ display:'flex', gap:'12px', flexWrap:'wrap' }}>
  <Button variant="primary">Primary</Button>
  <Button variant="outline">Outline</Button>
  <Button variant="ghost">Ghost</Button>
</div>
  );
}
`}>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                    <Button variant="primary">Primary</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="ghost">Ghost</Button>
                </div>
            </ComponentPreview>

            <ComponentPreview id="cyberbutton" title="CyberButton"
                description="Cyberpunk-style clipped button with neon hover glow. From the Retro Cyberpunk & Holographic templates."
                code={`"use client";
import React from "react";

export default function Component() {
  return (
    <button style={{ background:'transparent', border:'2px solid #ff0055', color:'#ff0055', padding:'10px 24px', textTransform:'uppercase', letterSpacing:'3px', fontWeight:900, clipPath:'polygon(10% 0,100% 0,100% 70%,90% 100%,0 100%,0 30%)', cursor:'pointer', transition:'all 0.3s' }}
  onMouseEnter={e=>{ const b=e.currentTarget; b.style.background='#ff0055'; b.style.color='#fff'; b.style.boxShadow='0 0 20px #ff0055'; }}
  onMouseLeave={e=>{ const b=e.currentTarget; b.style.background='transparent'; b.style.color='#ff0055'; b.style.boxShadow='none'; }}>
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

            <ComponentPreview id="input" title="Input"
                description="Styled text input with focus ring, label, and optional helper text. Works with any form library."
                cli="csedge add ui Input"
                code={`"use client";
import React from "react";

export default function Component() {
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:'6px', width:'280px' }}>
  <label style={{ fontSize:'0.875rem', fontWeight:500 }}>Email address</label>
  <input type="email" placeholder="you@example.com"
    style={{ width:'100%', padding:'0.6rem 0.75rem', border:'1px solid hsl(var(--border))', background:'hsl(var(--background))', color:'hsl(var(--foreground))', borderRadius:'var(--radius)', fontSize:'0.9rem', outline:'none', transition:'border-color 0.2s' }}
    onFocus={e=>e.target.style.borderColor='hsl(var(--foreground))'}
    onBlur={e=>e.target.style.borderColor='hsl(var(--border))'} />
  <span style={{ fontSize:'0.78rem', color:'hsl(var(--muted-foreground))' }}>We'll never share your email.</span>
</div>
  );
}
`}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '280px' }}>
                    <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Email address</label>
                    <input type="email" placeholder="you@example.com"
                        style={{ width: '100%', padding: '0.6rem 0.75rem', border: '1px solid hsl(var(--border))', background: 'hsl(var(--background))', color: 'hsl(var(--foreground))', borderRadius: 'var(--radius)', fontSize: '0.9rem', outline: 'none', transition: 'border-color 0.2s' }}
                        onFocus={e => e.target.style.borderColor = 'hsl(var(--csedge-accent))'}
                        onBlur={e => e.target.style.borderColor = 'hsl(var(--border))'}
                    />
                    <span style={{ fontSize: '0.78rem', color: 'hsl(var(--muted-foreground))' }}>We&apos;ll never share your email.</span>
                </div>
            </ComponentPreview>

            <ComponentPreview id="textarea" title="Textarea"
                description="Auto-resizable multiline input with character count indicator."
                cli="csedge add ui Textarea"
                code={`"use client";
import React from "react";

export default function Component() {
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:'6px', width:'320px' }}>
  <label style={{ fontSize:'0.875rem', fontWeight:500 }}>Message</label>
  <textarea rows={4} placeholder="Tell us about your project..."
    style={{ width:'100%', padding:'0.6rem 0.75rem', border:'1px solid hsl(var(--border))', background:'hsl(var(--background))', color:'hsl(var(--foreground))', borderRadius:'var(--radius)', fontSize:'0.9rem', resize:'vertical', outline:'none', transition:'border-color 0.2s', fontFamily:'inherit' }}
    onFocus={e=>e.target.style.borderColor='hsl(var(--foreground))'}
    onBlur={e=>e.target.style.borderColor='hsl(var(--border))'} />
</div>
  );
}
`}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '320px' }}>
                    <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Message</label>
                    <textarea rows={4} placeholder="Tell us about your project..."
                        style={{ width: '100%', padding: '0.6rem 0.75rem', border: '1px solid hsl(var(--border))', background: 'hsl(var(--background))', color: 'hsl(var(--foreground))', borderRadius: 'var(--radius)', fontSize: '0.9rem', resize: 'vertical', outline: 'none', transition: 'border-color 0.2s', fontFamily: 'inherit' }}
                        onFocus={e => e.target.style.borderColor = 'hsl(var(--csedge-accent))'}
                        onBlur={e => e.target.style.borderColor = 'hsl(var(--border))'}
                    />
                </div>
            </ComponentPreview>

            <ComponentPreview id="select" title="Select"
                description="Native-enhanced dropdown select with custom styling. Keyboard accessible."
                code={`"use client";
import React from "react";

export default function Component() {
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:'6px', width:'240px' }}>
  <label style={{ fontSize:'0.875rem', fontWeight:500 }}>Framework</label>
  <select style={{ width:'100%', padding:'0.6rem 0.75rem', border:'1px solid hsl(var(--border))', background:'hsl(var(--background))', color:'hsl(var(--foreground))', borderRadius:'var(--radius)', fontSize:'0.9rem', outline:'none', cursor:'pointer' }}>
    <option>Next.js</option><option>Vite</option><option>Remix</option>
  </select>
</div>
  );
}
`}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '240px' }}>
                    <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Framework</label>
                    <select style={{ width: '100%', padding: '0.6rem 0.75rem', border: '1px solid hsl(var(--border))', background: 'hsl(var(--background))', color: 'hsl(var(--foreground))', borderRadius: 'var(--radius)', fontSize: '0.9rem', outline: 'none', cursor: 'pointer' }}>
                        <option>Next.js</option><option>Vite</option><option>Remix</option>
                    </select>
                </div>
            </ComponentPreview>

            <ComponentPreview id="toggle" title="Toggle / Switch"
                description="Animated boolean switch for settings and feature flags. Zero dependencies."
                code={`"use client";
import React from "react";

export default function Toggle() {
  const [on, setOn] = React.useState(false);
  return (
    <button onClick={()=>setOn(v=>!v)} role="switch" aria-checked={on}
      style={{ width:'48px', height:'26px', borderRadius:'999px', border:'none', background: on ? 'hsl(var(--foreground))' : 'hsl(var(--border))', cursor:'pointer', position:'relative', transition:'background 0.25s', padding:0 }}>
      <span style={{ position:'absolute', top:'3px', left: on ? '25px' : '3px', width:'20px', height:'20px', borderRadius:'50%', background:'#fff', transition:'left 0.25s', boxShadow:'0 1px 4px rgba(0,0,0,0.25)' }} />
    </button>
  );
}`}>
                <ToggleDemo />
            </ComponentPreview>

            <ComponentPreview id="checkbox" title="Checkbox"
                description="Custom styled checkbox with animated check mark. Matches your design token theme."
                code={`"use client";
import React from "react";

export default function Checkbox({ label }) {
  const [checked, setChecked] = React.useState(false);
  return (
    <label style={{ display:'flex', alignItems:'center', gap:'10px', cursor:'pointer', userSelect:'none' }}>
      <div onClick={()=>setChecked(v=>!v)}
        style={{ width:'18px', height:'18px', borderRadius:'4px', border:\`2px solid \${checked ? 'hsl(var(--foreground))' : 'hsl(var(--border))'}\`, background: checked ? 'hsl(var(--foreground))' : 'transparent', display:'flex', alignItems:'center', justifyContent:'center', transition:'all 0.2s', flexShrink:0 }}>
        {checked && <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3.5"><polyline points="20 6 9 17 4 12"/></svg>}
      </div>
      <span style={{ fontSize:'0.9rem' }}>{label}</span>
    </label>
  );
}`}>
                <CheckboxDemo />
            </ComponentPreview>
        </>
    );
}

function ToggleDemo() {
    const [on, setOn] = React.useState(false);
    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button onClick={() => setOn(v => !v)} role="switch" aria-checked={on}
                style={{ width: '48px', height: '26px', borderRadius: '999px', border: 'none', background: on ? 'hsl(var(--csedge-accent))' : 'hsl(var(--border))', cursor: 'pointer', position: 'relative', transition: 'background 0.25s', padding: 0, flexShrink: 0 }}>
                <span style={{ position: 'absolute', top: '3px', left: on ? '25px' : '3px', width: '20px', height: '20px', borderRadius: '50%', background: '#fff', transition: 'left 0.25s', boxShadow: '0 1px 4px rgba(0,0,0,0.25)', display: 'block' }} />
            </button>
            <span style={{ fontSize: '0.9rem' }}>{on ? 'Enabled' : 'Disabled'}</span>
        </div>
    );
}

function CheckboxDemo() {
    const [c1, setC1] = React.useState(true);
    const [c2, setC2] = React.useState(false);
    const CB = ({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) => (
        <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', userSelect: 'none' }}>
            <div onClick={onChange} style={{ width: '18px', height: '18px', borderRadius: '4px', border: `2px solid ${checked ? 'hsl(var(--csedge-accent))' : 'hsl(var(--border))'}`, background: checked ? 'hsl(var(--csedge-accent))' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s', flexShrink: 0 }}>
                {checked && <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3.5"><polyline points="20 6 9 17 4 12" /></svg>}
            </div>
            <span style={{ fontSize: '0.9rem' }}>{label}</span>
        </label>
    );
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <CB label="Send me product updates" checked={c1} onChange={() => setC1(v => !v)} />
            <CB label="Marketing & promotions" checked={c2} onChange={() => setC2(v => !v)} />
        </div>
    );
}

import React from "react";
