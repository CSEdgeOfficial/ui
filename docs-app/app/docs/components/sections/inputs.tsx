"use client";
import React from "react";
import { ComponentPreview } from "@/components/docs/component-preview";

const SH = { fontSize: '1.75rem', fontWeight: 600, marginTop: '48px', marginBottom: '24px', borderBottom: '1px solid hsl(var(--border))', paddingBottom: '10px', letterSpacing: '-0.02em' } as const;

export function InputsSection() {
    return (
        <>
            <h2 id="inputs" style={SH}>Inputs &amp; Controls</h2>

            <ComponentPreview id="textinput" title="Text Input"
                description="Styled text input with focus ring, label, and helper text. Works with any form library."
                cli="csedge add ui Input"
                code={`"use client";
import React from "react";

export default function TextInput({ label, type = "text", placeholder, hint }) {
  const [focused, setFocused] = React.useState(false);
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:'6px', width:'280px' }}>
      {label && <label style={{ fontSize:'0.875rem', fontWeight:500 }}>{label}</label>}
      <input 
        type={type} 
        placeholder={placeholder}
        style={{ 
          width:'100%', 
          padding:'0.6rem 0.75rem', 
          border:'1px solid',
          borderColor: focused ? 'hsl(var(--csedge-accent))' : 'hsl(var(--border))', 
          background:'hsl(var(--card))', 
          color:'hsl(var(--foreground))', 
          borderRadius:'var(--radius)', 
          fontSize:'0.9rem', 
          outline:'none', 
          transition:'border-color 0.2s',
          boxShadow: focused ? '0 0 0 1px hsl(var(--csedge-accent))' : 'none'
        }}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)} 
      />
      {hint && <span style={{ fontSize:'0.78rem', color:'hsl(var(--muted-foreground))' }}>{hint}</span>}
    </div>
  );
}`}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '280px' }}>
                    <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Email address</label>
                    <input type="email" placeholder="you@example.com"
                        style={{ width: '100%', padding: '0.6rem 0.75rem', border: '1px solid hsl(var(--border))', background: 'hsl(var(--card))', color: 'hsl(var(--foreground))', borderRadius: 'var(--radius)', fontSize: '0.9rem', outline: 'none', transition: 'border-color 0.2s' }}
                        onFocus={e => e.target.style.borderColor = 'hsl(var(--csedge-accent))'}
                        onBlur={e => e.target.style.borderColor = 'hsl(var(--border))'}
                    />
                    <span style={{ fontSize: '0.78rem', color: 'hsl(var(--muted-foreground))' }}>We&apos;ll never share your email.</span>
                </div>
            </ComponentPreview>

            <ComponentPreview id="textarea" title="Textarea"
                description="Multiline input with resize handle. Commonly used for messages and bio fields."
                cli="csedge add ui Textarea"
                code={`"use client";
import React from "react";

export default function Textarea({ label, placeholder, rows = 4 }) {
  const [focused, setFocused] = React.useState(false);
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:'6px', width:'320px' }}>
      {label && <label style={{ fontSize:'0.875rem', fontWeight:500 }}>{label}</label>}
      <textarea 
        rows={rows} 
        placeholder={placeholder}
        style={{ 
          width:'100%', 
          padding:'0.6rem 0.75rem', 
          border:'1px solid',
          borderColor: focused ? 'hsl(var(--csedge-accent))' : 'hsl(var(--border))', 
          background:'hsl(var(--card))', 
          color:'hsl(var(--foreground))', 
          borderRadius:'var(--radius)', 
          fontSize:'0.9rem', 
          resize:'vertical', 
          outline:'none', 
          transition:'border-color 0.2s', 
          fontFamily:'inherit',
          boxShadow: focused ? '0 0 0 1px hsl(var(--csedge-accent))' : 'none'
        }}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)} 
      />
    </div>
  );
}`}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '300px' }}>
                    <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Message</label>
                    <textarea rows={4} placeholder="Tell us about your project..."
                        style={{ width: '100%', padding: '0.6rem 0.75rem', border: '1px solid hsl(var(--border))', background: 'hsl(var(--card))', color: 'hsl(var(--foreground))', borderRadius: 'var(--radius)', fontSize: '0.9rem', resize: 'vertical', outline: 'none', transition: 'border-color 0.2s' }}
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
    <option>Next.js</option><option>Vite</option><option>Remix</option><option>Astro</option>
  </select>
</div>
  );
}
`}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '240px' }}>
                    <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Framework</label>
                    <select style={{ width: '100%', padding: '0.6rem 0.75rem', border: '1px solid hsl(var(--border))', background: 'hsl(var(--card))', color: 'hsl(var(--foreground))', borderRadius: 'var(--radius)', fontSize: '0.9rem', outline: 'none', cursor: 'pointer' }}>
                        <option>Next.js</option><option>Vite</option><option>Remix</option><option>Astro</option>
                    </select>
                </div>
            </ComponentPreview>

            <ComponentPreview id="switch" title="Toggle / Switch"
                description="Animated boolean switch for settings and feature flags. Labels adapt to state."
                code={`"use client";
import React from "react";

export default function Switch({ label }) {
  const [on, setOn] = React.useState(false);
  return (
    <label style={{ display:'flex', alignItems:'center', gap:'12px', cursor:'pointer', userSelect:'none' }}>
      <button onClick={()=>setOn(v=>!v)} role="switch" aria-checked={on}
        style={{ width:'48px', height:'26px', borderRadius:'999px', border:'none', background: on ? 'hsl(var(--csedge-accent))' : 'hsl(var(--border))', cursor:'pointer', position:'relative', transition:'background 0.25s', padding:0 }}>
        <span style={{ position:'absolute', top:'3px', left: on ? '25px' : '3px', width:'20px', height:'20px', borderRadius:'50%', background:'#fff', transition:'left 0.25s', boxShadow:'0 1px 4px rgba(0,0,0,0.25)', display:'block' }} />
      </button>
      <span style={{ fontSize:'0.9rem' }}>{label}: {on ? 'ON' : 'OFF'}</span>
    </label>
  );
}`}>
                <SwitchDemo />
            </ComponentPreview>

            <ComponentPreview id="checkbox" title="Checkbox"
                description="Custom styled checkbox with animated checkmark. Matches your design token theme."
                code={`"use client";
import React from "react";

export default function Checkbox({ label }) {
  const [checked, setChecked] = React.useState(false);
  return (
    <label style={{ display:'flex', alignItems:'center', gap:'10px', cursor:'pointer', userSelect:'none' }}>
      <div onClick={()=>setChecked(v=>!v)}
        style={{ width:'18px', height:'18px', borderRadius:'4px', border:\`2px solid \${checked ? 'hsl(var(--csedge-accent))' : 'hsl(var(--border))'}\`, background: checked ? 'hsl(var(--csedge-accent))' : 'transparent', display:'flex', alignItems:'center', justifyContent:'center', transition:'all 0.2s', flexShrink:0, cursor:'pointer' }}>
        {checked && <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3.5"><polyline points="20 6 9 17 4 12"/></svg>}
      </div>
      <span style={{ fontSize:'0.9rem' }}>{label}</span>
    </label>
  );
}`}>
                <CheckboxDemo />
            </ComponentPreview>

            <ComponentPreview id="rangeSlider" title="Range Slider"
                description="Styled HTML range slider with live value display. Uses CSS accent color tokens."
                code={`"use client";
import React from "react";

export default function RangeSlider({ min=0, max=100, defaultValue=50 }) {
  const [val, setVal] = React.useState(defaultValue);
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:'8px', width:'280px' }}>
      <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.85rem' }}>
        <span>Volume</span>
        <span style={{ fontWeight:700, color:'hsl(var(--csedge-accent))' }}>{val}%</span>
      </div>
      <input type="range" min={min} max={max} value={val} onChange={e=>setVal(+e.target.value)}
        style={{ width:'100%', accentColor:'hsl(var(--csedge-accent))', cursor:'pointer' }} />
    </div>
  );
}`}>
                <RangeSliderDemo />
            </ComponentPreview>
        </>
    );
}

function SwitchDemo() {
    const [states, setStates] = React.useState([true, false, true]);
    const labels = ['Dark Mode', 'Notifications', 'Analytics'];
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {labels.map((l, i) => (
                <label key={l} style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', userSelect: 'none' }}>
                    <button onClick={() => setStates(p => p.map((v, j) => j === i ? !v : v))} role="switch" aria-checked={states[i]}
                        style={{ width: '44px', height: '24px', borderRadius: '999px', border: 'none', background: states[i] ? 'hsl(var(--csedge-accent))' : 'hsl(var(--border))', cursor: 'pointer', position: 'relative', transition: 'background 0.25s', padding: 0, flexShrink: 0 }}>
                        <span style={{ position: 'absolute', top: '2px', left: states[i] ? '22px' : '2px', width: '20px', height: '20px', borderRadius: '50%', background: '#fff', transition: 'left 0.25s', boxShadow: '0 1px 4px rgba(0,0,0,0.25)', display: 'block' }} />
                    </button>
                    <span style={{ fontSize: '0.875rem' }}>{l}</span>
                </label>
            ))}
        </div>
    );
}

function CheckboxDemo() {
    const [c, setC] = React.useState([true, false, false]);
    const labels = ['Send product updates', 'Marketing emails', 'Weekly digest'];
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {labels.map((l, i) => (
                <label key={l} style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', userSelect: 'none' }}>
                    <div onClick={() => setC(p => p.map((v, j) => j === i ? !v : v))}
                        style={{ width: '18px', height: '18px', borderRadius: '4px', border: `2px solid ${c[i] ? 'hsl(var(--csedge-accent))' : 'hsl(var(--border))'}`, background: c[i] ? 'hsl(var(--csedge-accent))' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s', flexShrink: 0, cursor: 'pointer' }}>
                        {c[i] && <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3.5"><polyline points="20 6 9 17 4 12" /></svg>}
                    </div>
                    <span style={{ fontSize: '0.875rem' }}>{l}</span>
                </label>
            ))}
        </div>
    );
}

function RangeSliderDemo() {
    const [val, setVal] = React.useState(65);
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '280px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                <span>Volume</span>
                <span style={{ fontWeight: 700, color: 'hsl(var(--csedge-accent))' }}>{val}%</span>
            </div>
            <input type="range" min={0} max={100} value={val} onChange={e => setVal(+e.target.value)}
                style={{ width: '100%', accentColor: 'hsl(var(--csedge-accent))', cursor: 'pointer' }} />
        </div>
    );
}
