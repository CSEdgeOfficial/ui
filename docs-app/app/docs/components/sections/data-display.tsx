"use client";
import { ComponentPreview } from "@/components/docs/component-preview";

const SH = { fontSize: '1.75rem', fontWeight: 600, marginTop: '48px', marginBottom: '24px', borderBottom: '1px solid hsl(var(--border))', paddingBottom: '10px', letterSpacing: '-0.02em' } as const;

export function DataDisplaySection() {
  return (
    <>
      <h2 id="data-display" style={SH}>Data Display</h2>

      <ComponentPreview id="badge" title="Badge"
        description="Compact status indicator with semantic color variants: default, success, warning, danger, info."
        cli="csedge add ui Badge"
        code={`"use client";
import React from "react";

export default function Component() {
  return (
    <div style={{ display:'flex', gap:'8px', flexWrap:'wrap' }}>
  {[['default','hsl(var(--foreground))','hsl(var(--background))'],
    ['success','#166534','#dcfce7'],['warning','#92400e','#fef3c7'],
    ['danger','#991b1b','#fee2e2'],['info','#1e40af','#dbeafe']
  ].map(([l,c,bg])=>(
    <span key={l} style={{ fontSize:'0.72rem', fontWeight:600, padding:'0.2rem 0.6rem', borderRadius:'999px', background:bg, color:c, textTransform:'uppercase', letterSpacing:'0.06em' }}>{l}</span>
  ))}
</div>
  );
}
`}>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {([['default', 'hsl(var(--foreground))', 'hsl(var(--secondary))'],
          ['success', '#166534', '#dcfce7'],
          ['warning', '#92400e', '#fef3c7'],
          ['danger', '#991b1b', '#fee2e2'],
          ['info', '#1e40af', '#dbeafe']] as [string, string, string][]).map(([l, c, bg]) => (
            <span key={l} style={{ fontSize: '0.72rem', fontWeight: 600, padding: '0.2rem 0.65rem', borderRadius: '999px', background: bg, color: c, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{l}</span>
          ))}
        </div>
      </ComponentPreview>

      <ComponentPreview id="statcard" title="StatCard"
        description="KPI metric card with trend indicator. Core SaaS dashboard primitive from Executive template."
        cli="csedge add ui StatCard"
        code={`"use client";
import React from "react";

export default function Component() {
  return (
    <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'16px' }}>
  {[{label:'Total Users',val:'24,891',delta:'+12.4%',up:true},
    {label:'Revenue',val:'$48,200',delta:'+8.1%',up:true},
    {label:'Churn Rate',val:'2.3%',delta:'-0.4%',up:false}
  ].map(s=>(
    <div key={s.label} style={{ background:'hsl(var(--card))', border:'1px solid hsl(var(--border))', borderRadius:'12px', padding:'1.25rem' }}>
      <div style={{ fontSize:'0.78rem', color:'hsl(var(--muted-foreground))', marginBottom:'0.4rem' }}>{s.label}</div>
      <div style={{ fontSize:'1.6rem', fontWeight:800, letterSpacing:'-0.02em', marginBottom:'0.3rem' }}>{s.val}</div>
      <div style={{ fontSize:'0.78rem', color: s.up ? '#22c55e' : '#ef4444', fontWeight:600 }}>{s.delta} vs last month</div>
    </div>
  ))}
</div>
  );
}
`}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '14px', width: '100%', maxWidth: '520px' }}>
          {([{ label: 'Total Users', val: '24,891', delta: '+12.4%', up: true }, { label: 'Revenue', val: '$48,200', delta: '+8.1%', up: true }, { label: 'Churn Rate', val: '2.3%', delta: '-0.4%', up: false }]).map(s => (
            <div key={s.label} style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '12px', padding: '1.15rem' }}>
              <div style={{ fontSize: '0.75rem', color: 'hsl(var(--muted-foreground))', marginBottom: '0.35rem', letterSpacing: '0.02em' }}>{s.label}</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '0.25rem' }}>{s.val}</div>
              <div style={{ fontSize: '0.75rem', color: s.up ? '#22c55e' : '#ef4444', fontWeight: 600 }}>{s.delta}</div>
            </div>
          ))}
        </div>
      </ComponentPreview>

      <ComponentPreview id="table" title="Table"
        description="Responsive data table with striped rows, hover state, and sortable column headers."
        code={`"use client";
import React from "react";

export default function Component() {
  return (
    <div style={{ width:'100%', overflow:'auto', borderRadius:'8px', border:'1px solid hsl(var(--border))' }}>
  <table style={{ width:'100%', borderCollapse:'collapse', fontSize:'0.875rem' }}>
    <thead style={{ background:'hsl(var(--muted)/0.4)' }}>
      <tr>{['Name','Role','Status','Joined'].map(h=>(
        <th key={h} style={{ padding:'0.75rem 1rem', textAlign:'left', fontWeight:600, fontSize:'0.78rem', letterSpacing:'0.04em', borderBottom:'1px solid hsl(var(--border))' }}>{h}</th>
      ))}</tr>
    </thead>
    <tbody>
      {[['Alice Chen','Engineer','Active','Jan 2024'],
        ['Bob Kim','Designer','Away','Mar 2024'],
        ['Carol Ray','PM','Active','Dec 2023']
      ].map(([n,r,s,j],i)=>(
        <tr key={n} style={{ background: i%2===0 ? 'transparent' : 'hsl(var(--muted)/0.15)' }}>
          <td style={{ padding:'0.7rem 1rem' }}>{n}</td>
          <td style={{ padding:'0.7rem 1rem', color:'hsl(var(--muted-foreground))' }}>{r}</td>
          <td style={{ padding:'0.7rem 1rem' }}><span style={{ fontSize:'0.72rem', padding:'0.2rem 0.5rem', borderRadius:'999px', background: s==='Active'?'#dcfce7':'#fef3c7', color: s==='Active'?'#166534':'#92400e', fontWeight:600 }}>{s}</span></td>
          <td style={{ padding:'0.7rem 1rem', color:'hsl(var(--muted-foreground))' }}>{j}</td>
        </tr>
      ))}
    </tbody>
  </table>
</div>
  );
}
`}>
        <div style={{ width: '100%', maxWidth: '560px', overflow: 'auto', borderRadius: '8px', border: '1px solid hsl(var(--border))' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
            <thead style={{ background: 'hsl(var(--muted)/0.4)' }}>
              <tr>{['Name', 'Role', 'Status', 'Joined'].map(h => (
                <th key={h} style={{ padding: '0.7rem 1rem', textAlign: 'left', fontWeight: 600, fontSize: '0.77rem', letterSpacing: '0.04em', borderBottom: '1px solid hsl(var(--border))' }}>{h}</th>
              ))}</tr>
            </thead>
            <tbody>
              {([['Alice Chen', 'Engineer', 'Active', 'Jan 2024'], ['Bob Kim', 'Designer', 'Away', 'Mar 2024'], ['Carol Ray', 'PM', 'Active', 'Dec 2023']] as [string, string, string, string][]).map(([n, r, s, j], i) => (
                <tr key={n} style={{ background: i % 2 === 0 ? 'transparent' : 'hsl(var(--muted)/0.15)' }}>
                  <td style={{ padding: '0.65rem 1rem' }}>{n}</td>
                  <td style={{ padding: '0.65rem 1rem', color: 'hsl(var(--muted-foreground))' }}>{r}</td>
                  <td style={{ padding: '0.65rem 1rem' }}><span style={{ fontSize: '0.72rem', padding: '0.18rem 0.5rem', borderRadius: '999px', background: s === 'Active' ? '#dcfce7' : '#fef3c7', color: s === 'Active' ? '#166534' : '#92400e', fontWeight: 600 }}>{s}</span></td>
                  <td style={{ padding: '0.65rem 1rem', color: 'hsl(var(--muted-foreground))' }}>{j}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ComponentPreview>

      <ComponentPreview id="avatar" title="Avatar"
        description="Circular user avatar with fallback initials, stacked group variant, and status dot."
        code={`"use client";
import React from "react";

export default function Component() {
  return (
    <div style={{ display:'flex', gap:'24px', alignItems:'center', flexWrap:'wrap' }}>
  <div style={{ width:'48px', height:'48px', borderRadius:'50%', background:'linear-gradient(135deg,#667eea,#764ba2)', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:700, fontSize:'1.1rem' }}>AC</div>
  <div style={{ position:'relative', display:'inline-block' }}>
    <div style={{ width:'48px', height:'48px', borderRadius:'50%', background:'linear-gradient(135deg,#f093fb,#f5576c)', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:700, fontSize:'1.1rem' }}>BK</div>
    <span style={{ position:'absolute', bottom:'2px', right:'2px', width:'12px', height:'12px', borderRadius:'50%', background:'#22c55e', border:'2px solid hsl(var(--background))' }} />
  </div>
  <div style={{ display:'flex' }}>
    {['AC','BK','CR','DM'].map((i,idx)=>(
      <div key={i} style={{ width:'36px', height:'36px', borderRadius:'50%', background:\`hsl(\${idx*60} 70% 55%)\`, border:'2px solid hsl(var(--background))', marginLeft: idx===0?0:'-10px', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:700, fontSize:'0.75rem', zIndex:4-idx }}>{i}</div>
    ))}
  </div>
</div>
  );
}
`}>
        <div style={{ display: 'flex', gap: '24px', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'linear-gradient(135deg,#667eea,#764ba2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: '1.1rem' }}>AC</div>
          <div style={{ position: 'relative', display: 'inline-block' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'linear-gradient(135deg,#f093fb,#f5576c)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: '1.1rem' }}>BK</div>
            <span style={{ position: 'absolute', bottom: '2px', right: '2px', width: '12px', height: '12px', borderRadius: '50%', background: '#22c55e', border: '2px solid hsl(var(--background))' }} />
          </div>
          <div style={{ display: 'flex' }}>
            {(['AC', 'BK', 'CR', 'DM'] as string[]).map((init, idx) => (
              <div key={init} style={{ width: '36px', height: '36px', borderRadius: '50%', background: `hsl(${idx * 60} 70% 55%)`, border: '2px solid hsl(var(--background))', marginLeft: idx === 0 ? 0 : '-10px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: '0.75rem', zIndex: 4 - idx }}>{init}</div>
            ))}
          </div>
        </div>
      </ComponentPreview>

      <ComponentPreview id="progress" title="Progress"
        description="Animated progress bar with label and percentage. Use for uploads, onboarding, or skill levels."
        code={`"use client";
import React from "react";

export default function Component() {
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:'16px', width:'320px' }}>
  {[['TypeScript',90,'#6366f1'],['React',85,'#22c55e'],['Rust',40,'#f59e0b']].map(([skill,pct,color])=>(
    <div key={skill}>
      <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.8rem', fontWeight:500, marginBottom:'6px' }}>
        <span>{skill}</span><span style={{ color:'hsl(var(--muted-foreground))' }}>{pct}%</span>
      </div>
      <div style={{ height:'6px', borderRadius:'999px', background:'hsl(var(--border))', overflow:'hidden' }}>
        <div style={{ height:'100%', width:\`\${pct}%\`, borderRadius:'999px', background:color, transition:'width 1s ease' }} />
      </div>
    </div>
  ))}
</div>
  );
}
`}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '320px' }}>
          {([['TypeScript', 90], ['React', 85], ['Rust', 40]] as [string, number][]).map(([skill, pct], i) => (
            <div key={skill}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 500, marginBottom: '6px' }}>
                <span>{skill}</span><span style={{ color: 'hsl(var(--muted-foreground))' }}>{pct}%</span>
              </div>
              <div style={{ height: '6px', borderRadius: '999px', background: 'hsl(var(--border))', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${pct}%`, borderRadius: '999px', background: i === 0 ? 'hsl(var(--csedge-accent))' : i === 1 ? 'hsl(var(--csedge-accent) / 0.7)' : 'hsl(var(--csedge-accent) / 0.45)', transition: 'width 1s ease, background 0.3s' }} />
              </div>
            </div>
          ))}
        </div>
      </ComponentPreview>

      <ComponentPreview id="emptystate" title="EmptyState"
        description="Placeholder screen for empty lists, error pages, or zero search results."
        cli="csedge add ui EmptyState"
        code={`"use client";
import React from "react";

export default function Component() {
  return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', padding:'3rem', textAlign:'center', border:'1px dashed hsl(var(--border))', borderRadius:'12px', maxWidth:'340px' }}>
  <div style={{ fontSize:'3rem', marginBottom:'1rem' }}>📭</div>
  <h3 style={{ fontWeight:700, marginBottom:'0.5rem' }}>No results found</h3>
  <p style={{ fontSize:'0.875rem', color:'hsl(var(--muted-foreground))', marginBottom:'1.5rem' }}>Try adjusting your filters or search term.</p>
  <button style={{ padding:'0.5rem 1.25rem', borderRadius:'var(--radius)', background:'hsl(var(--foreground))', color:'hsl(var(--background))', border:'none', fontWeight:600, cursor:'pointer', fontSize:'0.875rem' }}>Clear filters</button>
</div>
  );
}
`}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '3rem 2rem', textAlign: 'center', border: '1px dashed hsl(var(--border))', borderRadius: '12px', maxWidth: '340px' }}>
          <div style={{ width: '52px', height: '52px', borderRadius: '12px', background: 'hsl(var(--csedge-accent) / 0.1)', color: 'hsl(var(--csedge-accent))', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.2rem', transition: 'background 0.3s, color 0.3s' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
              <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
            </svg>
          </div>
          <h3 style={{ fontWeight: 700, marginBottom: '0.5rem', margin: '0 0 0.5rem' }}>No results found</h3>
          <p style={{ fontSize: '0.875rem', color: 'hsl(var(--muted-foreground))', marginBottom: '1.5rem', lineHeight: 1.6 }}>Try adjusting your filters or search term to discover more components.</p>
          <button style={{ padding: '0.5rem 1.25rem', borderRadius: 'var(--radius)', background: 'hsl(var(--csedge-accent))', color: 'hsl(var(--csedge-accent-fg))', border: 'none', fontWeight: 600, cursor: 'pointer', fontSize: '0.875rem', transition: 'background 0.3s' }}>Clear filters</button>
        </div>
      </ComponentPreview>
    </>
  );
}
