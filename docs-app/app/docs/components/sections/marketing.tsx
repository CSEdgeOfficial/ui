"use client";
import React from "react";
import { ComponentPreview } from "@/components/docs/component-preview";

const SH = { fontSize: '1.75rem', fontWeight: 600, marginTop: '48px', marginBottom: '24px', borderBottom: '1px solid hsl(var(--border))', paddingBottom: '10px', letterSpacing: '-0.02em' } as const;

export function MarketingSection() {
  return (
    <>
      <h2 id="marketing" style={SH}>Marketing Components</h2>

      {/* Hero Section Variants */}
      <ComponentPreview id="hero" title="HeroSection"
        description="Three plug-and-play hero variants: centered gradient, split image, and minimal. Just swap text and ship."
        code={`// Variant 1: Centered Gradient Hero
function HeroGradient() {
  return (
    <section style={{ padding:'5rem 2rem', textAlign:'center', background:'radial-gradient(ellipse 80% 60% at 50% -10%, hsl(var(--csedge-accent)/0.25) 0%, transparent 70%)', borderRadius:'20px' }}>
      <div style={{ display:'inline-flex', alignItems:'center', gap:'6px', padding:'0.3rem 0.9rem', borderRadius:'999px', border:'1px solid hsl(var(--csedge-accent)/0.3)', background:'hsl(var(--csedge-accent)/0.08)', fontSize:'0.78rem', fontWeight:600, color:'hsl(var(--csedge-accent))', marginBottom:'1.5rem' }}>
        ✦ Announcing v1.0 — Now Open Source
      </div>
      <h1 style={{ fontSize:'clamp(2.5rem,7vw,4.5rem)', fontWeight:900, letterSpacing:'-0.04em', marginBottom:'1.25rem', lineHeight:1.05 }}>
        Build beautiful UIs<br/><span style={{ color:'hsl(var(--csedge-accent))' }}>10× faster</span>
      </h1>
      <p style={{ fontSize:'1.15rem', color:'hsl(var(--muted-foreground))', maxWidth:'500px', margin:'0 auto 2rem', lineHeight:1.7 }}>
        38+ copy-paste components extracted from 20 production templates. Zero dependencies, full control.
      </p>
      <div style={{ display:'flex', gap:'12px', justifyContent:'center', flexWrap:'wrap' }}>
        <button style={{ padding:'0.8rem 2rem', borderRadius:'var(--radius)', background:'hsl(var(--csedge-accent))', color:'hsl(var(--csedge-accent-fg))', border:'none', fontWeight:700, cursor:'pointer', fontSize:'1rem' }}>Get Started</button>
        <button style={{ padding:'0.8rem 2rem', borderRadius:'var(--radius)', border:'1px solid hsl(var(--border))', background:'transparent', fontWeight:600, cursor:'pointer', fontSize:'1rem' }}>View Components →</button>
      </div>
    </section>
  );
}`}>
        <HeroDemo />
      </ComponentPreview>

      {/* CTA Block */}
      <ComponentPreview id="ctablock" title="CTABlock"
        description="Two CTA block variants: full-width gradient banner and dark card with side layout. Drop at page bottom to convert."
        code={`"use client";
import React from "react";

export default function CTABlock() {
  return (
    <div style={{ padding:'3.5rem 2.5rem', borderRadius:'20px', background:'linear-gradient(135deg, hsl(var(--csedge-accent)/0.15) 0%, hsl(var(--csedge-accent)/0.05) 100%)', border:'1px solid hsl(var(--csedge-accent)/0.2)', textAlign:'center' }}>
      <h2 style={{ fontSize:'2rem', fontWeight:800, letterSpacing:'-0.03em', marginBottom:'0.75rem' }}>Start building today</h2>
      <p style={{ color:'hsl(var(--muted-foreground))', marginBottom:'2rem', fontSize:'1rem', lineHeight:1.65 }}>
        Join thousands of developers who ship faster with CSEdge UI.
      </p>
      <div style={{ display:'flex', gap:'12px', justifyContent:'center', flexWrap:'wrap' }}>
        <button style={{ padding:'0.75rem 1.75rem', borderRadius:'var(--radius)', background:'hsl(var(--csedge-accent))', color:'hsl(var(--csedge-accent-fg))', border:'none', fontWeight:700, cursor:'pointer', fontSize:'0.95rem' }}>
          Start for free
        </button>
        <button style={{ padding:'0.75rem 1.75rem', borderRadius:'var(--radius)', border:'1px solid hsl(var(--border))', background:'transparent', fontWeight:600, cursor:'pointer', fontSize:'0.95rem' }}>
          View on GitHub
        </button>
      </div>
    </div>
  );
}`}>
        <CTABlockDemo />
      </ComponentPreview>

      {/* LogoCloud */}
      <ComponentPreview id="logocloud" title="LogoCloud"
        description="Infinite auto-scrolling logo marquee for social proof. Pause on hover, responsive, and CSS-only animation."
        cli="csedge add ui LogoCloud"
        code={`"use client";
import React from "react";

export default function LogoCloud({ logos }) {
  return (
    <div style={{ overflow:'hidden', position:'relative' }}>
      <div style={{ display:'flex', gap:'40px', animation:'marquee 20s linear infinite', width:'max-content' }}>
        {[...logos,...logos].map((logo, i) => (
          <div key={i} style={{ display:'flex', alignItems:'center', gap:'8px', opacity:0.55, transition:'opacity 0.2s', whiteSpace:'nowrap', fontWeight:700, fontSize:'0.95rem' }}
            onMouseEnter={e=>e.currentTarget.style.opacity='1'}
            onMouseLeave={e=>e.currentTarget.style.opacity='0.55'}>
            <div style={{ width:'28px', height:'28px', borderRadius:'6px', background:'hsl(var(--csedge-accent)/0.15)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1rem' }}>{logo.icon}</div>
            {logo.name}
          </div>
        ))}
      </div>
    </div>
  );
}`}>
        <LogoCloudDemo />
      </ComponentPreview>

      {/* FAQ Section */}
      <ComponentPreview id="faqsection" title="FAQSection"
        description="Full FAQ section with searchable questions, smooth animated answers, and schema markup ready. Drop anywhere."
        code={`"use client";
import React from "react";

export default function FAQSection({ faqs }) {
  const [open, setOpen] = React.useState(null);
  const [q, setQ] = React.useState('');
  const filtered = faqs.filter(f => f.q.toLowerCase().includes(q.toLowerCase()) || f.a.toLowerCase().includes(q.toLowerCase()));
  return (
    <div style={{ maxWidth:'640px' }}>
      <div style={{ textAlign:'center', marginBottom:'2rem' }}>
        <h2 style={{ fontSize:'2rem', fontWeight:800, letterSpacing:'-0.03em' }}>Frequently Asked</h2>
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search questions..."
          style={{ marginTop:'1rem', padding:'0.6rem 1rem', border:'1px solid hsl(var(--border))', borderRadius:'999px', background:'hsl(var(--card))', color:'hsl(var(--foreground))', fontSize:'0.9rem', outline:'none', width:'100%', maxWidth:'320px', display:'block', margin:'1rem auto 0' }}/>
      </div>
      <div style={{ display:'flex', flexDirection:'column', gap:'10px' }}>
        {filtered.map((faq, i) => (
          <div key={i} style={{ border:'1px solid hsl(var(--border))', borderRadius:'12px', overflow:'hidden', background:'hsl(var(--card))' }}>
            <button onClick={()=>setOpen(open===i?null:i)} style={{ width:'100%', padding:'1.1rem 1.25rem', display:'flex', justifyContent:'space-between', gap:'12px', background:'transparent', border:'none', fontWeight:600, fontSize:'0.9rem', cursor:'pointer', textAlign:'left', color:'hsl(var(--foreground))' }}>
              {faq.q}
              <span style={{ transform: open===i?'rotate(45deg)':'rotate(0)', transition:'transform 0.25s', fontSize:'1rem', flexShrink:0, color:'hsl(var(--csedge-accent))' }}>+</span>
            </button>
            {open===i && <div style={{ padding:'0 1.25rem 1.1rem', fontSize:'0.875rem', color:'hsl(var(--muted-foreground))', lineHeight:1.7, borderTop:'1px solid hsl(var(--border))' }}>{faq.a}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}`}>
        <FAQSectionDemo />
      </ComponentPreview>

      {/* Footer */}
      <ComponentPreview id="footer" title="Footer"
        description="Two footer variants: minimal centered and full multi-column with links, social icons, and copyright."
        code={`"use client";
import React from "react";

export default function Footer() {
  const cols = [
    { title:'Product', links:['Components','Templates','CLI','Changelog'] },
    { title:'Docs', links:['Introduction','Installation','Architecture','Contributing'] },
    { title:'Community', links:['GitHub','Discord','Twitter','Blog'] },
  ];
  return (
    <footer style={{ borderTop:'1px solid hsl(var(--border))', paddingTop:'3rem' }}>
      <div style={{ display:'grid', gridTemplateColumns:'2fr repeat(3,1fr)', gap:'2rem', marginBottom:'3rem' }}>
        <div>
          <div style={{ fontWeight:800, fontSize:'1.1rem', marginBottom:'0.75rem' }}>CSEdge UI</div>
          <p style={{ fontSize:'0.875rem', color:'hsl(var(--muted-foreground))', lineHeight:1.7, maxWidth:'220px' }}>
            Platform-first, AI-native UI components for modern web products.
          </p>
        </div>
        {cols.map(col=>(
          <div key={col.title}>
            <div style={{ fontWeight:700, fontSize:'0.8rem', textTransform:'uppercase', letterSpacing:'0.05em', marginBottom:'1rem', color:'hsl(var(--muted-foreground))' }}>{col.title}</div>
            <div style={{ display:'flex', flexDirection:'column', gap:'8px' }}>
              {col.links.map(l=>(
                <a key={l} href="#" style={{ fontSize:'0.875rem', color:'hsl(var(--muted-foreground))', textDecoration:'none', transition:'color 0.2s' }}
                  onMouseEnter={e=>e.target.style.color='hsl(var(--foreground))'}
                  onMouseLeave={e=>e.target.style.color='hsl(var(--muted-foreground))'}>
                  {l}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div style={{ borderTop:'1px solid hsl(var(--border))', paddingTop:'1.5rem', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'12px' }}>
        <span style={{ fontSize:'0.8rem', color:'hsl(var(--muted-foreground))' }}>© 2025 CSEdge. MIT License.</span>
        <span style={{ fontSize:'0.8rem', color:'hsl(var(--muted-foreground))' }}>Built for developers, by developers.</span>
      </div>
    </footer>
  );
}`}>
        <FooterDemo />
      </ComponentPreview>

      {/* Blog Card Grid */}
      <ComponentPreview id="blogcard" title="BlogCardGrid"
        description="Article card layout with category badge, author avatar, read time, and hover lift. Copy-paste for any blog or changelog."
        code={`"use client";
import React from "react";

export default function BlogCard({ post }) {
  return (
    <div style={{ background:'hsl(var(--card))', borderRadius:'16px', overflow:'hidden', border:'1px solid hsl(var(--border))', transition:'all 0.25s', cursor:'pointer' }}
      onMouseEnter={e=>{ e.currentTarget.style.transform='translateY(-6px)'; e.currentTarget.style.boxShadow='0 20px 40px rgba(0,0,0,0.15)'; }}
      onMouseLeave={e=>{ e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='none'; }}>
      <div style={{ height:'160px', background:post.gradient, display:'flex', alignItems:'center', justifyContent:'center', color: 'hsl(var(--csedge-accent))' }}>
        {post.icon}
      </div>
      <div style={{ padding:'1.25rem' }}>
        <span style={{ fontSize:'0.72rem', fontWeight:700, padding:'0.2rem 0.65rem', borderRadius:'999px', background:'hsl(var(--csedge-accent)/0.12)', color:'hsl(var(--csedge-accent))' }}>{post.category}</span>
        <h3 style={{ margin:'0.75rem 0 0.5rem', fontSize:'1rem', fontWeight:700, lineHeight:1.35 }}>{post.title}</h3>
        <p style={{ fontSize:'0.83rem', color:'hsl(var(--muted-foreground))', lineHeight:1.6, margin:'0 0 1rem' }}>{post.excerpt}</p>
        <div style={{ display:'flex', alignItems:'center', gap:'8px', fontSize:'0.78rem', color:'hsl(var(--muted-foreground))' }}>
          <div style={{ width:'24px', height:'24px', borderRadius:'50%', background:'hsl(var(--csedge-accent))', display:'flex', alignItems:'center', justifyContent:'center', color:'hsl(var(--csedge-accent-fg))', fontWeight:700, fontSize:'0.65rem' }}>{post.author[0]}</div>
          {post.author} · {post.readTime}
        </div>
      </div>
    </div>
  );
}`}>
        <BlogCardDemo />
      </ComponentPreview>
    </>
  );
}

/* ── Demos ── */

function HeroDemo() {
  return (
    <section style={{ padding: '4rem 2rem', textAlign: 'center', background: 'radial-gradient(ellipse 90% 70% at 50% -5%, hsl(var(--csedge-accent)/0.22) 0%, transparent 65%)', borderRadius: '20px', position: 'relative', overflow: 'hidden' }}>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '0.3rem 0.9rem', borderRadius: '999px', border: '1px solid hsl(var(--csedge-accent)/0.3)', background: 'hsl(var(--csedge-accent)/0.08)', fontSize: '0.78rem', fontWeight: 600, color: 'hsl(var(--csedge-accent))', marginBottom: '1.5rem' }}>
        ✦ Announcing CSEdge UI v1.0 — Open Source
      </div>
      <h1 style={{ fontSize: 'clamp(2rem, 6vw, 3.8rem)', fontWeight: 900, letterSpacing: '-0.04em', marginBottom: '1.25rem', lineHeight: 1.05 }}>
        Build beautiful UIs<br /><span style={{ color: 'hsl(var(--csedge-accent))' }}>10× faster</span>
      </h1>
      <p style={{ fontSize: '1.05rem', color: 'hsl(var(--muted-foreground))', maxWidth: '480px', margin: '0 auto 2rem', lineHeight: 1.7 }}>
        38+ copy-paste components from 20 production templates. Zero dependencies, full control, dark mode ready.
      </p>
      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <button style={{ padding: '0.75rem 1.75rem', borderRadius: 'var(--radius)', background: 'hsl(var(--csedge-accent))', color: 'hsl(var(--csedge-accent-fg))', border: 'none', fontWeight: 700, cursor: 'pointer', fontSize: '0.95rem', boxShadow: '0 0 20px hsl(var(--csedge-accent)/0.3)' }}>Get Started →</button>
        <button style={{ padding: '0.75rem 1.75rem', borderRadius: 'var(--radius)', border: '1px solid hsl(var(--border))', background: 'transparent', fontWeight: 600, cursor: 'pointer', fontSize: '0.95rem', color: 'hsl(var(--foreground))' }}>Browse Components</button>
      </div>
    </section>
  );
}

function CTABlockDemo() {
  return (
    <div style={{ padding: '3.5rem 2rem', borderRadius: '20px', background: 'linear-gradient(135deg, hsl(var(--csedge-accent)/0.15) 0%, transparent 100%)', border: '1px solid hsl(var(--csedge-accent)/0.2)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '-60px', right: '-60px', width: '220px', height: '220px', borderRadius: '50%', background: 'hsl(var(--csedge-accent)/0.08)', filter: 'blur(40px)' }} />
      <h2 style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '0.75rem', position: 'relative' }}>Start building today</h2>
      <p style={{ color: 'hsl(var(--muted-foreground))', marginBottom: '2rem', fontSize: '1rem', lineHeight: 1.65, position: 'relative', maxWidth: '400px', margin: '0 auto 2rem' }}>
        Join thousands of developers who ship faster with CSEdge UI. Free forever.
      </p>
      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap', position: 'relative' }}>
        <button style={{ padding: '0.75rem 1.75rem', borderRadius: 'var(--radius)', background: 'hsl(var(--csedge-accent))', color: 'hsl(var(--csedge-accent-fg))', border: 'none', fontWeight: 700, cursor: 'pointer', fontSize: '0.95rem' }}>Start for free</button>
        <button style={{ padding: '0.75rem 1.75rem', borderRadius: 'var(--radius)', border: '1px solid hsl(var(--border))', background: 'transparent', fontWeight: 600, cursor: 'pointer', fontSize: '0.95rem', color: 'hsl(var(--foreground))' }}>View on GitHub</button>
      </div>
    </div>
  );
}

function LogoCloudDemo() {
  const logos = [
    { icon: '▲', name: 'Vercel' }, { icon: '⬡', name: 'Netlify' }, { icon: '⊕', name: 'Supabase' },
    { icon: '◈', name: 'PlanetScale' }, { icon: '⚡', name: 'Cloudflare' }, { icon: '⧖', name: 'Railway' },
    { icon: '◉', name: 'Stripe' }, { icon: '⬧', name: 'Linear' },
  ];
  return (
    <div>
      <div style={{ textAlign: 'center', fontSize: '0.8rem', color: 'hsl(var(--muted-foreground))', fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>Trusted by companies building on</div>
      <div style={{ overflow: 'hidden', position: 'relative' }}>
        <div style={{ display: 'flex', gap: '40px', animation: 'marquee 18s linear infinite', width: 'max-content' }}>
          {[...logos, ...logos].map((logo, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', opacity: 0.5, transition: 'opacity 0.2s', whiteSpace: 'nowrap', fontWeight: 700, fontSize: '0.95rem', cursor: 'default' }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '0.5')}>
              <div style={{ width: '28px', height: '28px', borderRadius: '6px', background: 'hsl(var(--secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem', color: 'hsl(var(--foreground))' }}>{logo.icon}</div>
              {logo.name}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FAQSectionDemo() {
  const faqs = [
    { q: 'Is CSEdge UI free to use?', a: 'Yes, completely free and open source under the MIT license. Copy, modify, and use in any project.' },
    { q: 'Do I need to install any dependencies?', a: 'No runtime dependencies. Components are pure React/HTML/CSS. Just copy the code you need.' },
    { q: 'Does it work with dark mode?', a: 'Yes. Every component uses CSS variables that automatically respond to your theme tokens.' },
    { q: 'Can I customize the accent color?', a: 'Absolutely. Click "Customize" in the docs to change accent color, border radius, and font live.' },
    { q: 'Is it accessible (ARIA)?', a: 'Core primitives (Buttons, Inputs, Modals, Dialogs) include ARIA roles and keyboard navigation.' },
  ];
  const [open, setOpen] = React.useState<number | null>(0);
  const [q, setQ] = React.useState('');
  const filtered = faqs.filter(f => f.q.toLowerCase().includes(q.toLowerCase()) || f.a.toLowerCase().includes(q.toLowerCase()));
  return (
    <div style={{ maxWidth: '580px' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <div style={{ position: 'relative' }}>
          <svg style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', opacity: 0.4 }} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search questions..."
            style={{ width: '100%', paddingLeft: '36px', padding: '0.6rem 1rem 0.6rem 36px', border: '1px solid hsl(var(--border))', borderRadius: '999px', background: 'hsl(var(--card))', color: 'hsl(var(--foreground))', fontSize: '0.875rem', outline: 'none' }} />
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {filtered.map((faq, i) => (
          <div key={i} style={{ border: '1px solid hsl(var(--border))', borderRadius: '12px', overflow: 'hidden', background: 'hsl(var(--card))' }}>
            <button onClick={() => setOpen(open === i ? null : i)}
              style={{ width: '100%', padding: '1rem 1.25rem', display: 'flex', justifyContent: 'space-between', gap: '12px', background: 'transparent', border: 'none', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer', textAlign: 'left', color: 'hsl(var(--foreground))' }}>
              {faq.q}
              <span style={{ transform: open === i ? 'rotate(45deg)' : 'rotate(0)', transition: 'transform 0.25s', fontSize: '1.2rem', flexShrink: 0, color: 'hsl(var(--csedge-accent))', lineHeight: 1 }}>+</span>
            </button>
            {open === i && <div style={{ padding: '0 1.25rem 1rem', fontSize: '0.875rem', color: 'hsl(var(--muted-foreground))', lineHeight: 1.7, borderTop: '1px solid hsl(var(--border)/0.5)' }}>{faq.a}</div>}
          </div>
        ))}
        {filtered.length === 0 && <div style={{ textAlign: 'center', padding: '2rem', color: 'hsl(var(--muted-foreground))' }}>No results for &quot;{q}&quot;</div>}
      </div>
    </div>
  );
}

function FooterDemo() {
  const cols = [
    { title: 'Product', links: ['Components', 'Templates', 'CLI', 'Changelog'] },
    { title: 'Docs', links: ['Introduction', 'Installation', 'Architecture', 'Contributing'] },
    { title: 'Connect', links: ['GitHub', 'Discord', 'Twitter', 'Blog'] },
  ];
  return (
    <footer style={{ borderTop: '1px solid hsl(var(--border))', paddingTop: '2.5rem', width: '100%' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr repeat(3, 1fr)', gap: '2rem', marginBottom: '2.5rem' }}>
        <div>
          <div style={{ fontWeight: 800, fontSize: '1.05rem', marginBottom: '0.7rem', letterSpacing: '-0.02em' }}>CSEdge UI</div>
          <p style={{ fontSize: '0.85rem', color: 'hsl(var(--muted-foreground))', lineHeight: 1.7, maxWidth: '200px', margin: 0 }}>
            Platform-first, AI-native UI components for modern web products.
          </p>
        </div>
        {cols.map(col => (
          <div key={col.title}>
            <div style={{ fontWeight: 700, fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '0.85rem', color: 'hsl(var(--muted-foreground))' }}>{col.title}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
              {col.links.map(l => (
                <a key={l} href="#" style={{ fontSize: '0.875rem', color: 'hsl(var(--muted-foreground))', textDecoration: 'none', transition: 'color 0.2s' }}
                  onMouseEnter={e => ((e.target as HTMLElement).style.color = 'hsl(var(--foreground))')}
                  onMouseLeave={e => ((e.target as HTMLElement).style.color = 'hsl(var(--muted-foreground))')}>
                  {l}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div style={{ borderTop: '1px solid hsl(var(--border))', paddingTop: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
        <span style={{ fontSize: '0.8rem', color: 'hsl(var(--muted-foreground))' }}>© 2025 CSEdge. MIT License.</span>
        <span style={{ fontSize: '0.8rem', color: 'hsl(var(--muted-foreground))' }}>Made with ♥ for developers</span>
      </div>
    </footer>
  );
}

function BlogCardDemo() {
  const posts = [
    { category: 'Release', gradient: 'linear-gradient(135deg,#667eea,#764ba2)', icon: <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M4 14v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7" /><path d="M9 3v8l3-3 3 3V3" /></svg>, title: 'Introducing CSEdge UI v1.0', excerpt: 'Our biggest release yet — 38+ components, 6 categories, full theming.', author: 'Durgesh V', readTime: '4 min read' },
    { category: 'Tutorial', gradient: 'linear-gradient(135deg,#f093fb,#f5576c)', icon: <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" /></svg>, title: 'Building a SaaS Dashboard', excerpt: 'End-to-end guide using DataTable, StatCards, and CommandPalette.', author: 'CSEdge Team', readTime: '8 min read' },
    { category: 'Design', gradient: 'linear-gradient(135deg,#4facfe,#00f2fe)', icon: <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z" /></svg>, title: 'Theming with CSS Variables', excerpt: 'How the --csedge-accent token powers your entire UI in one change.', author: 'Durgesh V', readTime: '3 min read' },
  ];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', width: '100%' }}>
      {posts.map((post, i) => (
        <div key={i} style={{ background: 'hsl(var(--card))', borderRadius: '16px', overflow: 'hidden', border: '1px solid hsl(var(--border))', transition: 'all 0.25s', cursor: 'pointer' }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
          <div style={{ height: '140px', background: post.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {post.icon}
          </div>
          <div style={{ padding: '1.1rem' }}>
            <span style={{ fontSize: '0.7rem', fontWeight: 700, padding: '0.2rem 0.6rem', borderRadius: '999px', background: 'hsl(var(--csedge-accent)/0.12)', color: 'hsl(var(--csedge-accent))' }}>{post.category}</span>
            <h3 style={{ margin: '0.65rem 0 0.4rem', fontSize: '0.95rem', fontWeight: 700, lineHeight: 1.35 }}>{post.title}</h3>
            <p style={{ fontSize: '0.82rem', color: 'hsl(var(--muted-foreground))', lineHeight: 1.6, margin: '0 0 0.85rem' }}>{post.excerpt}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '0.75rem', color: 'hsl(var(--muted-foreground))' }}>
              <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: 'hsl(var(--csedge-accent))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'hsl(var(--csedge-accent-fg))', fontWeight: 700, fontSize: '0.62rem' }}>{post.author[0]}</div>
              {post.author} · {post.readTime}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
