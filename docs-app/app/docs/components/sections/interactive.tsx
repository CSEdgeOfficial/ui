"use client";
import React, { useState } from "react";
import { ComponentPreview } from "@/components/docs/component-preview";

const SH = { fontSize: '1.75rem', fontWeight: 600, marginTop: '48px', marginBottom: '24px', borderBottom: '1px solid hsl(var(--border))', paddingBottom: '10px', letterSpacing: '-0.02em' } as const;

export function InteractiveSection() {
    return (
        <>
            <h2 id="interactive-modules" style={SH}>Interactive Modules</h2>

            <ComponentPreview id="tabs" title="Tabs"
                description="Animated underline tab navigation for segmented views. Keyboard and ARIA compliant."
                code={`"use client";
import React from "react";

export default function Tabs() {
  const [active, setActive] = React.useState(0);
  const tabs = ['Overview','Analytics','Settings'];
  return (
    <div style={{ width:'360px' }}>
      <div style={{ display:'flex', borderBottom:'1px solid hsl(var(--border))', gap:'0' }}>
        {tabs.map((t,i) => (
          <button key={t} onClick={()=>setActive(i)}
            style={{ padding:'0.6rem 1.25rem', fontSize:'0.875rem', fontWeight: i===active?600:400, color: i===active?'hsl(var(--foreground))':'hsl(var(--muted-foreground))', background:'transparent', border:'none', borderBottom:\`2px solid \${i===active?'hsl(var(--foreground))':'transparent'}\`, cursor:'pointer', transition:'all 0.2s' }}>
            {t}
          </button>
        ))}
      </div>
      <div style={{ padding:'1rem 0', fontSize:'0.9rem', color:'hsl(var(--muted-foreground))' }}>
        Content for <strong>{tabs[active]}</strong>
      </div>
    </div>
  );
}`}>
                <TabsDemo />
            </ComponentPreview>

            <ComponentPreview id="accordion" title="Accordion"
                description="Smooth animated expand/collapse FAQ panels. Single or multi-open modes supported."
                code={`"use client";
import React from "react";

export default function Accordion() {
  const [open, setOpen] = React.useState(null);
  const items = [
    { q:'How does billing work?', a:'Billed monthly or annually. Cancel anytime.' },
    { q:'Is there a free tier?', a:'Yes — free forever with up to 3 projects.' },
    { q:'Can I export my data?', a:'Full CSV and JSON export available on all plans.' },
  ];
  return (
    <div style={{ width:'380px', borderRadius:'8px', border:'1px solid hsl(var(--border))', overflow:'hidden' }}>
      {items.map((item,i) => (
        <div key={i} style={{ borderBottom: i<items.length-1 ? '1px solid hsl(var(--border))' : 'none' }}>
          <button onClick={()=>setOpen(open===i?null:i)}
            style={{ width:'100%', padding:'1rem', display:'flex', justifyContent:'space-between', alignItems:'center', background:'transparent', border:'none', fontWeight:600, fontSize:'0.9rem', cursor:'pointer', textAlign:'left' }}>
            {item.q}
            <span style={{ transform: open===i ? 'rotate(180deg)':'rotate(0)', transition:'transform 0.25s', fontSize:'0.8rem' }}>▼</span>
          </button>
          {open===i && <div style={{ padding:'0 1rem 1rem', fontSize:'0.875rem', color:'hsl(var(--muted-foreground))' }}>{item.a}</div>}
        </div>
      ))}
    </div>
  );
}`}>
                <AccordionDemo />
            </ComponentPreview>

            <ComponentPreview id="glasscard" title="GlassCard"
                description="Frosted glass morphism panel from Abstract Aura & Glassmorphism templates. Best on dark mode."
                code={`"use client";
import React from "react";

export default function Component() {
  return (
    <div style={{ background:'rgba(255,255,255,0.04)', backdropFilter:'blur(16px)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:'20px', padding:'2rem', transition:'all 0.3s', maxWidth:'280px' }}
  onMouseEnter={e=>{ e.currentTarget.style.borderColor='rgba(255,255,255,0.25)'; e.currentTarget.style.transform='translateY(-6px)'; }}
  onMouseLeave={e=>{ e.currentTarget.style.borderColor='rgba(255,255,255,0.1)'; e.currentTarget.style.transform='none'; }}>
  <h3 style={{ color:'#fff', fontSize:'1.2rem', marginBottom:'0.5rem' }}>Glass Panel</h3>
  <p style={{ color:'rgba(255,255,255,0.65)', fontSize:'0.875rem' }}>Frosted translucent surface for dark UI environments.</p>
</div>
  );
}
`}>
                <div style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '20px', padding: '2rem', transition: 'all 0.3s', maxWidth: '280px' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)'; e.currentTarget.style.transform = 'translateY(-6px)'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.transform = 'none'; }}>
                    <h3 style={{ color: '#fff', fontSize: '1.2rem', marginBottom: '0.5rem', margin: '0 0 0.5rem' }}>Glass Panel</h3>
                    <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.875rem', margin: 0 }}>Frosted translucent surface for dark UI environments.</p>
                </div>
            </ComponentPreview>

            <ComponentPreview id="terminalwindow" title="TerminalWindow"
                description="macOS-style terminal block with traffic light buttons. From the Terminal & Dev Narrative templates."
                cli="csedge add ui TerminalWindow"
                code={`"use client";
import React from "react";

export default function Component() {
  return (
    <div style={{ background:'#0D0D0D', borderRadius:'10px', overflow:'hidden', border:'1px solid rgba(255,255,255,0.08)', fontFamily:'monospace', maxWidth:'420px' }}>
  <div style={{ background:'rgba(255,255,255,0.04)', padding:'0.65rem 1rem', display:'flex', alignItems:'center', gap:'6px', borderBottom:'1px solid rgba(255,255,255,0.08)' }}>
    {['#ff5f56','#ffbd2e','#27c93f'].map(c=><div key={c} style={{ width:'12px', height:'12px', borderRadius:'50%', background:c }} />)}
    <span style={{ marginLeft:'auto', marginRight:'auto', fontSize:'0.75rem', opacity:0.4 }}>bash</span>
    <div style={{ width:'36px' }} />
  </div>
  <div style={{ padding:'1.5rem', color:'#cdd6f4', lineHeight:1.8 }}>
    <div><span style={{ color:'#89dceb' }}>~</span> <span style={{ color:'#a6e3a1' }}>whoami</span></div>
    <div style={{ opacity:0.7 }}>csedge-developer</div>
    <div><span style={{ color:'#89dceb' }}>~</span> <span style={{ color:'#a6e3a1' }}>node --version</span></div>
    <div style={{ opacity:0.7 }}>v22.0.0</div>
    <div style={{ display:'flex', alignItems:'center', gap:'6px' }}><span style={{ color:'#89dceb' }}>~</span> <span style={{ animation:'blink 1s infinite', background:'#cdd6f4', width:'8px', height:'1.1em', display:'inline-block' }} /></div>
  </div>
</div>
  );
}
`}>
                <div style={{ background: '#0D0D0D', borderRadius: '10px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.08)', fontFamily: 'monospace', maxWidth: '420px', width: '100%' }}>
                    <div style={{ background: 'rgba(255,255,255,0.04)', padding: '0.65rem 1rem', display: 'flex', alignItems: 'center', gap: '6px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                        {['#ff5f56', '#ffbd2e', '#27c93f'].map(c => <div key={c} style={{ width: '12px', height: '12px', borderRadius: '50%', background: c }} />)}
                        <span style={{ marginLeft: 'auto', marginRight: 'auto', fontSize: '0.75rem', opacity: 0.4 }}>bash</span>
                        <div style={{ width: '36px' }} />
                    </div>
                    <div style={{ padding: '1.5rem', color: '#cdd6f4', lineHeight: 1.8, fontSize: '0.85rem' }}>
                        <div><span style={{ color: '#89dceb' }}>~</span> <span style={{ color: '#a6e3a1' }}>whoami</span></div>
                        <div style={{ opacity: 0.7 }}>csedge-developer</div>
                        <div><span style={{ color: '#89dceb' }}>~</span> <span style={{ color: '#a6e3a1' }}>npx @csedge-foundry/ui</span></div>
                        <div style={{ opacity: 0.7 }}>✔ Scaffolded 21 files in 0.4s</div>
                        <div><span style={{ color: '#89dceb' }}>~</span> <span style={{ display: 'inline-block', width: '8px', height: '1em', background: '#cdd6f4', verticalAlign: 'text-bottom' }} /></div>
                    </div>
                </div>
            </ComponentPreview>

            <ComponentPreview id="skillpill" title="SkillPill"
                description="Animated skill tag with accent dot from Modern & Bento templates. Hover to lift."
                code={`"use client";
import React from "react";

export default function Component() {
  return (
    <div style={{ display:'flex', flexWrap:'wrap', gap:'10px' }}>
  {['React','TypeScript','Next.js','Node.js','Rust','Go'].map(s=>(
    <div key={s}
      style={{ padding:'0.5rem 1rem', borderRadius:'10px', background:'hsl(var(--card))', border:'1px solid hsl(var(--border))', fontWeight:500, fontSize:'0.85rem', display:'flex', alignItems:'center', gap:'7px', cursor:'default', transition:'all 0.2s' }}
      onMouseEnter={e=>{ e.currentTarget.style.borderColor='hsl(var(--foreground))'; e.currentTarget.style.transform='translateY(-2px)'; }}
      onMouseLeave={e=>{ e.currentTarget.style.borderColor='hsl(var(--border))'; e.currentTarget.style.transform='none'; }}>
      <div style={{ width:'7px', height:'7px', borderRadius:'50%', background:'hsl(var(--foreground))' }} />{s}
    </div>
  ))}
</div>
  );
}
`}>
                <SkillPillsDemo />
            </ComponentPreview>

            <ComponentPreview id="projectcard" title="ProjectCard"
                description="Hover-lift project showcase card with gradient image, tags, and link from Modern & Creative templates."
                code={`"use client";
import React from "react";

export default function Component() {
  return (
    <div style={{ background:'hsl(var(--card))', borderRadius:'16px', overflow:'hidden', border:'1px solid hsl(var(--border))', transition:'all 0.3s', maxWidth:'300px' }}
  onMouseEnter={e=>{ e.currentTarget.style.transform='translateY(-8px)'; e.currentTarget.style.boxShadow='0 24px 48px rgba(0,0,0,0.18)'; }}
  onMouseLeave={e=>{ e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='none'; }}>
  <div style={{ height:'140px', background:'linear-gradient(135deg,#667eea,#764ba2)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'2.5rem' }}>🚀</div>
  <div style={{ padding:'1.25rem' }}>
    <h3 style={{ margin:'0 0 0.4rem', fontWeight:700 }}>My SaaS App</h3>
    <p style={{ margin:'0 0 1rem', fontSize:'0.85rem', opacity:0.7 }}>A scalable multi-tenant SaaS platform built with Next.js and Supabase.</p>
    <div style={{ display:'flex', gap:'6px', flexWrap:'wrap' }}>
      {['Next.js','Supabase','Stripe'].map(t=>(
        <span key={t} style={{ fontSize:'0.72rem', padding:'0.2rem 0.6rem', borderRadius:'4px', background:'hsl(var(--secondary))', fontWeight:500 }}>{t}</span>
      ))}
    </div>
  </div>
</div>
  );
}
`}>
                <ProjectCardDemo />
            </ComponentPreview>

            <ComponentPreview id="resumecard" title="ResumeCard"
                description="Professional experience block from the Resume template. Clean white-mode card with hover border."
                code={`"use client";
import React from "react";

export default function Component() {
  return (
    <div style={{ background:'hsl(var(--card))', border:'1px solid hsl(var(--border))', borderRadius:'12px', padding:'1.5rem', transition:'all 0.2s', maxWidth:'380px', cursor:'pointer' }}
  onMouseEnter={e=>{ e.currentTarget.style.borderColor='hsl(var(--foreground))'; e.currentTarget.style.transform='translateY(-3px)'; }}
  onMouseLeave={e=>{ e.currentTarget.style.borderColor='hsl(var(--border))'; e.currentTarget.style.transform='none'; }}>
  <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'0.5rem', flexWrap:'wrap', gap:'4px' }}>
    <span style={{ fontWeight:700 }}>Senior Software Engineer</span>
    <span style={{ fontSize:'0.8rem', color:'hsl(var(--muted-foreground))' }}>2022 – Present</span>
  </div>
  <div style={{ fontSize:'0.875rem', color:'hsl(var(--muted-foreground))', marginBottom:'0.75rem' }}>Acme Corp · San Francisco, CA</div>
  <p style={{ fontSize:'0.875rem', opacity:0.8, lineHeight:1.6, margin:0 }}>Led frontend architecture for core SaaS products, improving release velocity by 40%.</p>
</div>
  );
}
`}>
                <div style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '12px', padding: '1.5rem', transition: 'all 0.2s', maxWidth: '380px', cursor: 'pointer' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'hsl(var(--foreground))'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'hsl(var(--border))'; e.currentTarget.style.transform = 'none'; }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', flexWrap: 'wrap', gap: '4px' }}>
                        <span style={{ fontWeight: 700 }}>Senior Software Engineer</span>
                        <span style={{ fontSize: '0.8rem', color: 'hsl(var(--muted-foreground))' }}>2022 – Present</span>
                    </div>
                    <div style={{ fontSize: '0.875rem', color: 'hsl(var(--muted-foreground))', marginBottom: '0.75rem' }}>Acme Corp · San Francisco, CA</div>
                    <p style={{ fontSize: '0.875rem', opacity: 0.8, lineHeight: 1.6, margin: 0 }}>Led frontend architecture for core SaaS products, improving release velocity by 40%.</p>
                </div>
            </ComponentPreview>
        </>
    );
}

function TabsDemo() {
    const [active, setActive] = useState(0);
    const tabs = ['Overview', 'Analytics', 'Settings'];
    return (
        <div style={{ width: '360px' }}>
            <div style={{ display: 'flex', borderBottom: '1px solid hsl(var(--border))' }}>
                {tabs.map((t, i) => (
                    <button key={t} onClick={() => setActive(i)}
                        style={{ padding: '0.65rem 1.25rem', fontSize: '0.875rem', fontWeight: i === active ? 600 : 400, color: i === active ? 'hsl(var(--foreground))' : 'hsl(var(--muted-foreground))', background: 'transparent', border: 'none', borderBottom: `2px solid ${i === active ? 'hsl(var(--foreground))' : 'transparent'}`, cursor: 'pointer', transition: 'all 0.2s' }}>
                        {t}
                    </button>
                ))}
            </div>
            <div style={{ padding: '1.25rem 0', fontSize: '0.9rem', color: 'hsl(var(--muted-foreground))' }}>Content for <strong style={{ color: 'hsl(var(--foreground))' }}>{tabs[active]}</strong></div>
        </div>
    );
}

function AccordionDemo() {
    const [open, setOpen] = useState<number | null>(0);
    const items = [
        { q: 'How does billing work?', a: 'Billed monthly or annually. Cancel anytime with no penalty.' },
        { q: 'Is there a free tier?', a: 'Yes — free forever with up to 3 projects and 5 team members.' },
        { q: 'Can I export my data?', a: 'Full CSV and JSON export available on all plans, including free.' },
    ];
    return (
        <div style={{ width: '380px', borderRadius: '10px', border: '1px solid hsl(var(--border))', overflow: 'hidden' }}>
            {items.map((item, i) => (
                <div key={i} style={{ borderBottom: i < items.length - 1 ? '1px solid hsl(var(--border))' : 'none' }}>
                    <button onClick={() => setOpen(open === i ? null : i)}
                        style={{ width: '100%', padding: '1rem 1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'transparent', border: 'none', fontWeight: 600, fontSize: '0.875rem', cursor: 'pointer', textAlign: 'left', color: 'hsl(var(--foreground))' }}>
                        {item.q}
                        <span style={{ transform: open === i ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.25s', fontSize: '0.7rem', color: 'hsl(var(--muted-foreground))', flexShrink: 0 }}>▼</span>
                    </button>
                    {open === i && <div style={{ padding: '0 1.25rem 1rem', fontSize: '0.875rem', color: 'hsl(var(--muted-foreground))', lineHeight: 1.6 }}>{item.a}</div>}
                </div>
            ))}
        </div>
    );
}

function SkillPillsDemo() {
    return (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', maxWidth: '380px' }}>
            {['React', 'TypeScript', 'Next.js', 'Node.js', 'Rust', 'Go'].map(s => (
                <div key={s} style={{ padding: '0.5rem 1rem', borderRadius: '10px', background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', fontWeight: 500, fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '7px', cursor: 'default', transition: 'all 0.2s' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'hsl(var(--foreground))'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'hsl(var(--border))'; e.currentTarget.style.transform = 'none'; }}>
                    <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'hsl(var(--foreground))', flexShrink: 0 }} />{s}
                </div>
            ))}
        </div>
    );
}

function ProjectCardDemo() {
    return (
        <div style={{ background: 'hsl(var(--card))', borderRadius: '16px', overflow: 'hidden', border: '1px solid hsl(var(--border))', transition: 'all 0.3s', maxWidth: '300px' }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.boxShadow = '0 24px 48px rgba(0,0,0,0.18)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
            <div style={{ height: '140px', background: 'linear-gradient(135deg,#667eea,#764ba2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem' }}>🚀</div>
            <div style={{ padding: '1.25rem' }}>
                <h3 style={{ margin: '0 0 0.4rem', fontWeight: 700, fontSize: '1rem' }}>My SaaS App</h3>
                <p style={{ margin: '0 0 1rem', fontSize: '0.83rem', opacity: 0.7, lineHeight: 1.5 }}>A scalable multi-tenant SaaS platform built with Next.js and Supabase.</p>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {['Next.js', 'Supabase', 'Stripe'].map(t => (
                        <span key={t} style={{ fontSize: '0.72rem', padding: '0.2rem 0.6rem', borderRadius: '4px', background: 'hsl(var(--secondary))', fontWeight: 500 }}>{t}</span>
                    ))}
                </div>
            </div>
        </div>
    );
}
