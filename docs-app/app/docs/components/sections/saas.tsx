"use client";
import { ComponentPreview } from "@/components/docs/component-preview";

const SH = { fontSize: '1.75rem', fontWeight: 600, marginTop: '48px', marginBottom: '24px', borderBottom: '1px solid hsl(var(--border))', paddingBottom: '10px', letterSpacing: '-0.02em' } as const;

export function SaaSSection() {
  return (
    <>
      <h2 id="saas-components" style={SH}>SaaS Components</h2>

      <ComponentPreview id="pricingcard" title="PricingCard"
        description="Complete pricing tier card with feature list, CTA, and popular badge. From Executive & Midnight Luxury templates."
        code={`"use client";
import React from "react";

export default function Component() {
  return (
    <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))', gap:'16px', maxWidth:'700px' }}>
  {[{plan:'Starter',price:'$0',desc:'For individuals',features:['3 projects','5GB storage','Community support'],cta:'Get started',popular:false,accent:'hsl(var(--border))'},
    {plan:'Pro',price:'$19',desc:'For professionals',features:['Unlimited projects','50GB storage','Priority support','Custom domain'],cta:'Start free trial',popular:true,accent:'hsl(var(--foreground))'},
    {plan:'Team',price:'$49',desc:'For growing teams',features:['Everything in Pro','Up to 20 seats','SSO & SAML','SLA guarantee'],cta:'Contact sales',popular:false,accent:'hsl(var(--border))'}
  ].map(tier=>(
    <div key={tier.plan} style={{ background:'hsl(var(--card))', border:\`2px solid \${tier.accent}\`, borderRadius:'16px', padding:'1.5rem', position:'relative' }}>
      {tier.popular && <span style={{ position:'absolute', top:'-12px', left:'50%', transform:'translateX(-50%)', background:'hsl(var(--foreground))', color:'hsl(var(--background))', fontSize:'0.7rem', fontWeight:700, padding:'0.2rem 0.75rem', borderRadius:'999px', letterSpacing:'0.05em' }}>POPULAR</span>}
      <div style={{ fontWeight:700, marginBottom:'4px' }}>{tier.plan}</div>
      <div style={{ fontSize:'0.8rem', color:'hsl(var(--muted-foreground))', marginBottom:'1rem' }}>{tier.desc}</div>
      <div style={{ fontSize:'2rem', fontWeight:800, letterSpacing:'-0.03em', marginBottom:'1.25rem' }}>{tier.price}<span style={{ fontSize:'1rem', fontWeight:400, opacity:0.6 }}>/mo</span></div>
      <ul style={{ listStyle:'none', padding:0, marginBottom:'1.5rem', display:'flex', flexDirection:'column', gap:'8px' }}>
        {tier.features.map(f=><li key={f} style={{ fontSize:'0.85rem', display:'flex', gap:'8px', alignItems:'flex-start' }}><span style={{ color:'#22c55e', flexShrink:0 }}>✓</span>{f}</li>)}
      </ul>
      <button style={{ width:'100%', padding:'0.65rem', borderRadius:'8px', background: tier.popular?'hsl(var(--foreground))':'transparent', color: tier.popular?'hsl(var(--background))':'hsl(var(--foreground))', border:'1px solid hsl(var(--foreground))', fontWeight:600, cursor:'pointer', fontSize:'0.875rem', transition:'all 0.2s' }}>{tier.cta}</button>
    </div>
  ))}
</div>
  );
}
`}>
        <PricingDemo />
      </ComponentPreview>

      <ComponentPreview id="featurecard" title="FeatureCard"
        description="Icon + title + description feature block for SaaS landing pages. Responsive grid-ready."
        code={`"use client";
import React from "react";

export default function Component() {
  return (
    <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))', gap:'16px', maxWidth:'640px' }}>
  {[{icon:'⚡',title:'Lightning Fast',desc:'Sub-100ms response times globally with edge caching.'},
    {icon:'🔒',title:'Secure by Default',desc:'SOC2 compliant with end-to-end encryption.'},
    {icon:'🤖',title:'AI-Native',desc:'Built-in agent compatibility for LLM-powered workflows.'},
    {icon:'📊',title:'Deep Analytics',desc:'Real-time dashboards with custom event tracking.'}
  ].map(f=>(
    <div key={f.title} style={{ background:'hsl(var(--card))', border:'1px solid hsl(var(--border))', borderRadius:'14px', padding:'1.5rem', transition:'all 0.25s' }}
      onMouseEnter={e=>{ e.currentTarget.style.borderColor='hsl(var(--foreground))'; e.currentTarget.style.transform='translateY(-4px)'; }}
      onMouseLeave={e=>{ e.currentTarget.style.borderColor='hsl(var(--border))'; e.currentTarget.style.transform='none'; }}>
      <div style={{ fontSize:'2rem', marginBottom:'0.75rem' }}>{f.icon}</div>
      <h3 style={{ fontWeight:700, marginBottom:'0.4rem', fontSize:'1rem' }}>{f.title}</h3>
      <p style={{ fontSize:'0.85rem', color:'hsl(var(--muted-foreground))', margin:0, lineHeight:1.6 }}>{f.desc}</p>
    </div>
  ))}
</div>
  );
}
`}>
        <FeatureCardsDemo />
      </ComponentPreview>

      <ComponentPreview id="neonheading" title="NeonHeading"
        description="Glowing neon headline extracted from Retro Cyberpunk & Holographic Glitch templates."
        code={`"use client";
import React from "react";

export default function Component() {
  return (
    <h2 style={{ fontSize:'2.5rem', fontWeight:900, textTransform:'uppercase', letterSpacing:'4px', color:'#ff0055', textShadow:'0 0 10px #ff0055, 0 0 30px #ff0055, 0 0 60px rgba(255,0,85,0.4)', margin:0 }}>
  CYBER_2077
</h2>
  );
}
`}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '4px', color: '#ff0055', textShadow: '0 0 10px #ff0055, 0 0 30px #ff0055, 0 0 60px rgba(255,0,85,0.4)', margin: 0 }}>CYBER_2077</h2>
      </ComponentPreview>

      <ComponentPreview id="bentocard" title="BentoCard"
        description="Grid-based bento layout for KPI and identity stats. From the Bento & Tech Narrative templates."
        code={`"use client";
import React from "react";

export default function Component() {
  return (
    <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px', maxWidth:'380px' }}>
  <div style={{ gridColumn:'span 2', background:'hsl(var(--card))', border:'1px solid hsl(var(--border))', borderRadius:'14px', padding:'1.5rem' }}>
    <div style={{ fontSize:'0.7rem', opacity:0.45, letterSpacing:'0.12em', textTransform:'uppercase', marginBottom:'6px' }}>Featured</div>
    <div style={{ fontSize:'1.2rem', fontWeight:700 }}>Full-Stack Developer</div>
  </div>
  {[{n:'4+',l:'Years Exp'},{n:'32',l:'Projects'},{n:'98%',l:'Satisfaction'},{n:'12',l:'Open Source'}].map(s=>(
    <div key={s.l} style={{ background:'hsl(var(--card))', border:'1px solid hsl(var(--border))', borderRadius:'14px', padding:'1.25rem' }}>
      <div style={{ fontSize:'1.8rem', fontWeight:800 }}>{s.n}</div>
      <div style={{ fontSize:'0.78rem', opacity:0.6 }}>{s.l}</div>
    </div>
  ))}
</div>
  );
}
`}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', maxWidth: '380px', width: '100%' }}>
          <div style={{ gridColumn: 'span 2', background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '14px', padding: '1.5rem' }}>
            <div style={{ fontSize: '0.7rem', opacity: 0.45, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '6px' }}>Featured</div>
            <div style={{ fontSize: '1.2rem', fontWeight: 700 }}>Full-Stack Developer</div>
          </div>
          {[{ n: '4+', l: 'Years Exp' }, { n: '32', l: 'Projects' }, { n: '98%', l: 'Satisfaction' }, { n: '12', l: 'Open Source' }].map(s => (
            <div key={s.l} style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '14px', padding: '1.25rem' }}>
              <div style={{ fontSize: '1.8rem', fontWeight: 800 }}>{s.n}</div>
              <div style={{ fontSize: '0.78rem', opacity: 0.6 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </ComponentPreview>

      <ComponentPreview id="timelineitem" title="TimelineItem"
        description="Vertical experience or event timeline from Modern & Resume templates."
        code={`"use client";
import React from "react";

export default function Component() {
  return (
    <div style={{ maxWidth:'440px' }}>
  {[{date:'Jan 2022–Present',role:'Senior Engineer',co:'Acme Corp',desc:'Led frontend for core SaaS products, cutting release time by 40%.'},
    {date:'Jun 2019–Dec 2021',role:'Frontend Developer',co:'Startup Co',desc:'Shipped 3 major features used by 50K+ users monthly.'}
  ].map((exp,i,arr)=>(
    <div key={i} style={{ position:'relative', paddingLeft:'2rem', borderLeft:'2px solid hsl(var(--border))', paddingBottom: i<arr.length-1 ? '2rem':'0' }}>
      <div style={{ position:'absolute', left:'-9px', top:'4px', width:'16px', height:'16px', borderRadius:'50%', background: i===0?'hsl(var(--foreground))':'hsl(var(--secondary))', border:'3px solid hsl(var(--background))' }} />
      <div style={{ fontSize:'0.78rem', opacity:0.5, marginBottom:'3px' }}>{exp.date}</div>
      <div style={{ fontWeight:700, marginBottom:'2px' }}>{exp.role}</div>
      <div style={{ fontSize:'0.85rem', color:'hsl(var(--muted-foreground))', marginBottom:'6px' }}>{exp.co}</div>
      <p style={{ fontSize:'0.85rem', opacity:0.75, margin:0, lineHeight:1.6 }}>{exp.desc}</p>
    </div>
  ))}
</div>
  );
}
`}>
        <div style={{ maxWidth: '440px', width: '100%' }}>
          {[{ date: 'Jan 2022–Present', role: 'Senior Engineer', co: 'Acme Corp', desc: 'Led frontend for core SaaS products, cutting release time by 40%.' }, { date: 'Jun 2019–Dec 2021', role: 'Frontend Developer', co: 'Startup Co', desc: 'Shipped 3 major features used by 50K+ users monthly.' }].map((exp, i, arr) => (
            <div key={i} style={{ position: 'relative', paddingLeft: '2rem', borderLeft: '2px solid hsl(var(--border))', paddingBottom: i < arr.length - 1 ? '2rem' : '0' }}>
              <div style={{ position: 'absolute', left: '-9px', top: '4px', width: '16px', height: '16px', borderRadius: '50%', background: i === 0 ? 'hsl(var(--foreground))' : 'hsl(var(--secondary))', border: '3px solid hsl(var(--background))' }} />
              <div style={{ fontSize: '0.78rem', opacity: 0.5, marginBottom: '3px' }}>{exp.date}</div>
              <div style={{ fontWeight: 700, marginBottom: '2px' }}>{exp.role}</div>
              <div style={{ fontSize: '0.85rem', color: 'hsl(var(--muted-foreground))', marginBottom: '6px' }}>{exp.co}</div>
              <p style={{ fontSize: '0.85rem', opacity: 0.75, margin: 0, lineHeight: 1.6 }}>{exp.desc}</p>
            </div>
          ))}
        </div>
      </ComponentPreview>

      <ComponentPreview id="testimonialcard" title="TestimonialCard"
        description="Quote-style social proof card from Modern & Executive templates."
        code={`"use client";
import React from "react";

export default function Component() {
  return (
    <div style={{ background:'hsl(var(--card))', border:'1px solid hsl(var(--border))', borderRadius:'16px', padding:'2rem', maxWidth:'400px', position:'relative' }}>
  <div style={{ position:'absolute', top:'1.25rem', left:'1.25rem', fontSize:'4rem', lineHeight:1, opacity:0.07, fontFamily:'Georgia,serif' }}>"</div>
  <p style={{ fontStyle:'italic', lineHeight:1.7, marginBottom:'1.5rem', position:'relative', zIndex:1, fontSize:'0.95rem' }}>"Working with this developer was an absolute pleasure. Delivered above expectations, on time."</p>
  <div style={{ display:'flex', alignItems:'center', gap:'12px' }}>
    <div style={{ width:'42px', height:'42px', borderRadius:'50%', background:'linear-gradient(135deg,#667eea,#764ba2)', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:700, flexShrink:0 }}>JS</div>
    <div>
      <div style={{ fontWeight:600, fontSize:'0.9rem' }}>Jane Smith</div>
      <div style={{ fontSize:'0.8rem', color:'hsl(var(--muted-foreground))' }}>CTO @ TechCorp</div>
    </div>
  </div>
</div>
  );
}
`}>
        <div style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '16px', padding: '2rem', maxWidth: '400px', position: 'relative' }}>
          <div style={{ position: 'absolute', top: '1.25rem', left: '1.25rem', fontSize: '4rem', lineHeight: 1, opacity: 0.07, fontFamily: 'Georgia,serif' }}>&ldquo;</div>
          <p style={{ fontStyle: 'italic', lineHeight: 1.7, marginBottom: '1.5rem', position: 'relative', zIndex: 1, fontSize: '0.95rem' }}>&ldquo;Working with this developer was an absolute pleasure. Delivered above expectations, on time.&rdquo;</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: 'linear-gradient(135deg,#667eea,#764ba2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, flexShrink: 0 }}>JS</div>
            <div><div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Jane Smith</div><div style={{ fontSize: '0.8rem', color: 'hsl(var(--muted-foreground))' }}>CTO @ TechCorp</div></div>
          </div>
        </div>
      </ComponentPreview>

      <ComponentPreview id="availablebadge" title="AvailableBadge"
        description="Pulsing green availability indicator from Executive & Nordic Minimal templates."
        code={`"use client";
import React from "react";

export default function Component() {
  return (
    <div style={{ display:'inline-flex', alignItems:'center', gap:'8px', padding:'0.4rem 1rem', borderRadius:'999px', border:'1px solid rgba(34,197,94,0.3)', background:'rgba(34,197,94,0.08)', fontSize:'0.85rem', fontWeight:500, color:'#22c55e' }}>
  <span style={{ width:'8px', height:'8px', borderRadius:'50%', background:'#22c55e', display:'inline-block', boxShadow:'0 0 0 4px rgba(34,197,94,0.2)' }} />
  Available for work
</div>
  );
}
`}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '0.4rem 1rem', borderRadius: '999px', border: '1px solid rgba(34,197,94,0.3)', background: 'rgba(34,197,94,0.08)', fontSize: '0.85rem', fontWeight: 500, color: '#22c55e' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22c55e', display: 'inline-block', boxShadow: '0 0 0 4px rgba(34,197,94,0.2)' }} />
          Available for work
        </div>
      </ComponentPreview>
    </>
  );
}

function PricingDemo() {
  const tiers = [
    { plan: 'Starter', price: '$0', desc: 'For individuals', features: ['3 projects', '5GB storage', 'Community support'], cta: 'Get started', popular: false },
    { plan: 'Pro', price: '$19', desc: 'For professionals', features: ['Unlimited projects', '50GB storage', 'Priority support', 'Custom domain'], cta: 'Start free trial', popular: true },
    { plan: 'Team', price: '$49', desc: 'For growing teams', features: ['Everything in Pro', 'Up to 20 seats', 'SSO & SAML', 'SLA guarantee'], cta: 'Contact sales', popular: false },
  ];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '14px', maxWidth: '700px', width: '100%' }}>
      {tiers.map(tier => (
        <div key={tier.plan} style={{ background: 'hsl(var(--card))', border: `2px solid ${tier.popular ? 'hsl(var(--foreground))' : 'hsl(var(--border))'}`, borderRadius: '16px', padding: '1.5rem', position: 'relative' }}>
          {tier.popular && <span style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', background: 'hsl(var(--foreground))', color: 'hsl(var(--background))', fontSize: '0.68rem', fontWeight: 700, padding: '0.2rem 0.75rem', borderRadius: '999px', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>POPULAR</span>}
          <div style={{ fontWeight: 700, marginBottom: '3px' }}>{tier.plan}</div>
          <div style={{ fontSize: '0.78rem', color: 'hsl(var(--muted-foreground))', marginBottom: '1rem' }}>{tier.desc}</div>
          <div style={{ fontSize: '1.9rem', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '1.25rem' }}>{tier.price}<span style={{ fontSize: '0.9rem', fontWeight: 400, opacity: 0.6 }}>/mo</span></div>
          <ul style={{ listStyle: 'none', padding: 0, marginBottom: '1.5rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {tier.features.map(f => <li key={f} style={{ fontSize: '0.82rem', display: 'flex', gap: '8px', alignItems: 'flex-start' }}><span style={{ color: '#22c55e', flexShrink: 0 }}>✓</span>{f}</li>)}
          </ul>
          <button style={{ width: '100%', padding: '0.62rem', borderRadius: '8px', background: tier.popular ? 'hsl(var(--csedge-accent))' : 'transparent', color: tier.popular ? 'hsl(var(--csedge-accent-fg))' : 'hsl(var(--foreground))', border: `1px solid ${tier.popular ? 'hsl(var(--csedge-accent))' : 'hsl(var(--foreground))'}`, fontWeight: 600, cursor: 'pointer', fontSize: '0.85rem', transition: 'all 0.3s' }}>{tier.cta}</button>
        </div>
      ))}
    </div>
  );
}

function FeatureCardsDemo() {
  const features = [
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      ),
      title: 'Lightning Fast',
      desc: 'Sub-100ms response times globally via edge caching.',
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      ),
      title: 'Secure by Default',
      desc: 'SOC2 compliant with end-to-end encryption.',
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1H2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a7 7 0 0 1 7-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 0 1 2-2z" />
          <circle cx="9" cy="14" r="1" fill="currentColor" stroke="none" />
          <circle cx="15" cy="14" r="1" fill="currentColor" stroke="none" />
        </svg>
      ),
      title: 'AI-Native',
      desc: 'Built-in compatibility for LLM-powered workflows.',
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      ),
      title: 'Deep Analytics',
      desc: 'Real-time dashboards with custom event tracking.',
    },
  ];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '14px', maxWidth: '620px', width: '100%' }}>
      {features.map(f => (
        <div key={f.title} style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '14px', padding: '1.5rem', transition: 'all 0.25s' }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'hsl(var(--csedge-accent))'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'hsl(var(--border))'; e.currentTarget.style.transform = 'none'; }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '40px', height: '40px', borderRadius: '10px', background: 'hsl(var(--csedge-accent) / 0.1)', color: 'hsl(var(--csedge-accent))', marginBottom: '0.9rem', transition: 'background 0.3s, color 0.3s' }}>{f.icon}</div>
          <h3 style={{ fontWeight: 700, marginBottom: '0.4rem', fontSize: '0.95rem', margin: '0 0 0.4rem' }}>{f.title}</h3>
          <p style={{ fontSize: '0.82rem', color: 'hsl(var(--muted-foreground))', margin: 0, lineHeight: 1.6 }}>{f.desc}</p>
        </div>
      ))}
    </div>
  );
}
