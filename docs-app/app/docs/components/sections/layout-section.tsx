"use client";
import { ComponentPreview } from "@/components/docs/component-preview";

const SH = { fontSize: '1.75rem', fontWeight: 600, marginTop: '48px', marginBottom: '24px', borderBottom: '1px solid hsl(var(--border))', paddingBottom: '10px', letterSpacing: '-0.02em' } as const;

export function LayoutSection() {
    return (
        <>
            <h2 id="layout-structure" style={SH}>Layout & Structure</h2>

            <ComponentPreview id="stack" title="Stack"
                description="Flexbox layout primitive for consistent vertical or horizontal spacing. The most-used layout utility."
                cli="csedge add ui Stack"
                code={`{/* Vertical Stack */}
<div style={{ display:'flex', flexDirection:'column', gap:'12px' }}>
  <div style={{ padding:'12px 16px', background:'hsl(var(--card))', borderRadius:'8px', border:'1px solid hsl(var(--border))' }}>Item 1</div>
  <div style={{ padding:'12px 16px', background:'hsl(var(--card))', borderRadius:'8px', border:'1px solid hsl(var(--border))' }}>Item 2</div>
  <div style={{ padding:'12px 16px', background:'hsl(var(--card))', borderRadius:'8px', border:'1px solid hsl(var(--border))' }}>Item 3</div>
</div>

{/* Horizontal Stack */}
<div style={{ display:'flex', flexDirection:'row', gap:'12px', flexWrap:'wrap' }}>
  <div style={{ padding:'10px 20px', background:'hsl(var(--secondary))', borderRadius:'8px' }}>A</div>
  <div style={{ padding:'10px 20px', background:'hsl(var(--secondary))', borderRadius:'8px' }}>B</div>
  <div style={{ padding:'10px 20px', background:'hsl(var(--secondary))', borderRadius:'8px' }}>C</div>
</div>`}>
                <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap', alignItems: 'flex-start' }}>
                    {/* Vertical */}
                    <div>
                        <p style={{ fontSize: '0.75rem', color: 'hsl(var(--muted-foreground))', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>Vertical</p>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {['Item 1', 'Item 2', 'Item 3'].map(i => (
                                <div key={i} style={{ padding: '10px 20px', background: 'hsl(var(--card))', borderRadius: '8px', border: '1px solid hsl(var(--border))', fontSize: '0.875rem', minWidth: '120px' }}>{i}</div>
                            ))}
                        </div>
                    </div>
                    {/* Horizontal */}
                    <div>
                        <p style={{ fontSize: '0.75rem', color: 'hsl(var(--muted-foreground))', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>Horizontal</p>
                        <div style={{ display: 'flex', flexDirection: 'row', gap: '10px', flexWrap: 'wrap' }}>
                            {['A', 'B', 'C'].map(i => (
                                <div key={i} style={{ padding: '10px 22px', background: 'hsl(var(--secondary))', borderRadius: '8px', fontSize: '0.875rem', fontWeight: 600 }}>{i}</div>
                            ))}
                        </div>
                    </div>
                </div>
            </ComponentPreview>

            <ComponentPreview id="card" title="Card"
                description="Base content surface with consistent border, radius, and padding. Compose with any content."
                cli="csedge add ui Card"
                code={`"use client";
import React from "react";

export default function Component() {
  return (
    <div style={{ background:'hsl(var(--card))', border:'1px solid hsl(var(--border))', borderRadius:'var(--radius)', padding:'1.5rem', maxWidth:'320px' }}>
  <h3 style={{ fontWeight:700, marginBottom:'0.4rem' }}>Card Title</h3>
  <p style={{ fontSize:'0.875rem', color:'hsl(var(--muted-foreground))', lineHeight:1.6 }}>
    A fundamental layout surface. Pair with any content — forms, stats, or media.
  </p>
</div>
  );
}
`}>
                <div style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 'var(--radius)', padding: '1.5rem', maxWidth: '320px' }}>
                    <h3 style={{ fontWeight: 700, marginBottom: '0.4rem', margin: '0 0 0.4rem', fontSize: '1rem' }}>Card Title</h3>
                    <p style={{ fontSize: '0.875rem', color: 'hsl(var(--muted-foreground))', lineHeight: 1.6, margin: 0 }}>A fundamental layout surface. Pair with any content — forms, stats, or media.</p>
                </div>
            </ComponentPreview>

            <ComponentPreview id="grid" title="Grid"
                description="Responsive CSS grid wrapper. Auto-fit columns adjust from 1-4 columns based on container width."
                code={`"use client";
import React from "react";

export default function Component() {
  return (
    <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(140px, 1fr))', gap:'16px', width:'100%' }}>
  {[1,2,3,4].map(i=>(
    <div key={i} style={{ background:'hsl(var(--card))', border:'1px solid hsl(var(--border))', borderRadius:'10px', padding:'1.25rem', textAlign:'center', fontWeight:600 }}>
      Cell {i}
    </div>
  ))}
</div>
  );
}
`}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '14px', width: '100%', maxWidth: '560px' }}>
                    {[1, 2, 3, 4].map(i => (
                        <div key={i} style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '10px', padding: '1.25rem', textAlign: 'center', fontWeight: 600, fontSize: '0.875rem' }}>
                            Cell {i}
                        </div>
                    ))}
                </div>
            </ComponentPreview>

            <ComponentPreview id="divider" title="Divider"
                description="Horizontal rule with optional label. Useful for separating form sections or content blocks."
                cli="csedge add ui Divider"
                code={`{/* Plain divider */}
<hr style={{ border:'none', borderTop:'1px solid hsl(var(--border))', margin:'1.5rem 0' }} />

{/* Labeled divider */}
<div style={{ display:'flex', alignItems:'center', gap:'12px' }}>
  <div style={{ flex:1, height:'1px', background:'hsl(var(--border))' }} />
  <span style={{ fontSize:'0.78rem', color:'hsl(var(--muted-foreground))', fontWeight:500, whiteSpace:'nowrap' }}>or continue with</span>
  <div style={{ flex:1, height:'1px', background:'hsl(var(--border))' }} />
</div>`}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%', maxWidth: '360px' }}>
                    <hr style={{ border: 'none', borderTop: '1px solid hsl(var(--border))', margin: '0', width: '100%' }} />
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ flex: 1, height: '1px', background: 'hsl(var(--border))' }} />
                        <span style={{ fontSize: '0.78rem', color: 'hsl(var(--muted-foreground))', fontWeight: 500, whiteSpace: 'nowrap' }}>or continue with</span>
                        <div style={{ flex: 1, height: '1px', background: 'hsl(var(--border))' }} />
                    </div>
                </div>
            </ComponentPreview>

            <ComponentPreview id="sectiontitle" title="SectionTitle"
                description="Labelled section heading with optional subtitle. Used to divide page content cleanly."
                cli="csedge add ui SectionTitle"
                code={`"use client";
import React from "react";

export default function Component() {
  return (
    <div style={{ marginBottom:'2rem' }}>
  <div style={{ fontSize:'0.75rem', fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', color:'hsl(var(--muted-foreground))', marginBottom:'6px' }}>
    Work Experience
  </div>
  <h2 style={{ fontSize:'2rem', fontWeight:800, letterSpacing:'-0.03em', marginBottom:'8px' }}>
    Building products people love
  </h2>
  <p style={{ color:'hsl(var(--muted-foreground))', fontSize:'1rem', lineHeight:1.6 }}>
    5 years shipping features across SaaS, open-source, and consumer apps.
  </p>
</div>
  );
}
`}>
                <div style={{ maxWidth: '460px' }}>
                    <div style={{ fontSize: '0.73rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'hsl(var(--muted-foreground))', marginBottom: '6px' }}>Work Experience</div>
                    <h2 style={{ fontSize: '1.9rem', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '8px', margin: '0 0 8px' }}>Building products people love</h2>
                    <p style={{ color: 'hsl(var(--muted-foreground))', fontSize: '1rem', lineHeight: 1.6, margin: 0 }}>5 years shipping features across SaaS, open-source, and consumer apps.</p>
                </div>
            </ComponentPreview>

            <ComponentPreview id="pageheader" title="PageHeader"
                description="Hero-style page header with title, description, and action buttons. Top of every major page."
                code={`"use client";
import React from "react";

export default function Component() {
  return (
    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', flexWrap:'wrap', gap:'16px', paddingBottom:'1.5rem', borderBottom:'1px solid hsl(var(--border))' }}>
  <div>
    <h1 style={{ fontSize:'2rem', fontWeight:800, letterSpacing:'-0.03em', marginBottom:'6px' }}>Dashboard</h1>
    <p style={{ color:'hsl(var(--muted-foreground))', fontSize:'0.95rem' }}>Welcome back. Here's what's happening today.</p>
  </div>
  <div style={{ display:'flex', gap:'10px' }}>
    <button style={{ padding:'0.5rem 1.25rem', borderRadius:'8px', border:'1px solid hsl(var(--border))', background:'transparent', fontWeight:600, cursor:'pointer', fontSize:'0.875rem' }}>Export</button>
    <button style={{ padding:'0.5rem 1.25rem', borderRadius:'8px', border:'none', background:'hsl(var(--foreground))', color:'hsl(var(--background))', fontWeight:600, cursor:'pointer', fontSize:'0.875rem' }}>+ New</button>
  </div>
</div>
  );
}
`}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', paddingBottom: '1.5rem', borderBottom: '1px solid hsl(var(--border))', width: '100%', maxWidth: '560px' }}>
                    <div>
                        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '4px', margin: '0 0 4px' }}>Dashboard</h1>
                        <p style={{ color: 'hsl(var(--muted-foreground))', fontSize: '0.9rem', margin: 0 }}>Welcome back. Here&apos;s what&apos;s happening today.</p>
                    </div>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <button style={{ padding: '0.45rem 1.1rem', borderRadius: '8px', border: '1px solid hsl(var(--border))', background: 'transparent', fontWeight: 600, cursor: 'pointer', fontSize: '0.85rem', color: 'hsl(var(--foreground))' }}>Export</button>
                        <button style={{ padding: '0.45rem 1.1rem', borderRadius: '8px', border: 'none', background: 'hsl(var(--foreground))', color: 'hsl(var(--background))', fontWeight: 600, cursor: 'pointer', fontSize: '0.85rem' }}>+ New</button>
                    </div>
                </div>
            </ComponentPreview>
        </>
    );
}
