"use client";
import React, { useState } from "react";
import { ComponentPreview } from "@/components/docs/component-preview";

const SH = { fontSize: '1.75rem', fontWeight: 600, marginTop: '48px', marginBottom: '24px', borderBottom: '1px solid hsl(var(--border))', paddingBottom: '10px', letterSpacing: '-0.02em' } as const;

export function DashboardSection() {
  return (
    <>
      <h2 id="dashboard" style={SH}>Dashboard &amp; App</h2>

      {/* ── DataTable ── */}
      <ComponentPreview id="datatable" title="DataTable"
        description="Sortable, filterable data table with column headers, search, and row hover. Copy-paste for any admin dashboard."
        cli="csedge add ui DataTable"
        code={`"use client";
import React from "react";

export default function DataTable({ columns, rows }) {
  const [sort, setSort] = React.useState({ col: null, dir: 'asc' });
  const [q, setQ] = React.useState('');
  const filtered = rows.filter(r => Object.values(r).some(v => String(v).toLowerCase().includes(q.toLowerCase())));
  const sorted = !sort.col ? filtered : [...filtered].sort((a,b)=>{
    const av = a[sort.col], bv = b[sort.col];
    return sort.dir==='asc' ? (av>bv?1:-1) : (av<bv?1:-1);
  });
  return (
    <div style={{ width:'100%', border:'1px solid hsl(var(--border))', borderRadius:'12px', overflow:'hidden' }}>
      <div style={{ padding:'0.75rem 1rem', borderBottom:'1px solid hsl(var(--border))', display:'flex', alignItems:'center', gap:'8px', background:'hsl(var(--card))' }}>
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search..." style={{ flex:1, padding:'0.45rem 0.75rem', border:'1px solid hsl(var(--border))', borderRadius:'8px', background:'hsl(var(--background))', color:'hsl(var(--foreground))', fontSize:'0.875rem', outline:'none' }} />
        <span style={{ fontSize:'0.78rem', color:'hsl(var(--muted-foreground))' }}>{sorted.length} rows</span>
      </div>
      <table style={{ width:'100%', borderCollapse:'collapse', fontSize:'0.875rem' }}>
        <thead>
          <tr style={{ background:'hsl(var(--secondary)/0.5)' }}>
            {columns.map(c=>(
              <th key={c.key} onClick={()=>setSort(s=>({ col:c.key, dir:s.col===c.key&&s.dir==='asc'?'desc':'asc' }))}
                style={{ padding:'0.75rem 1rem', textAlign:'left', fontWeight:600, cursor:'pointer', userSelect:'none', color:'hsl(var(--muted-foreground))', fontSize:'0.78rem', textTransform:'uppercase', letterSpacing:'0.05em', whiteSpace:'nowrap' }}>
                {c.label} {sort.col===c.key ? (sort.dir==='asc'?'↑':'↓') : '↕'}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map((row,i)=>(
            <tr key={i} style={{ borderTop:'1px solid hsl(var(--border))', transition:'background 0.15s' }}
              onMouseEnter={e=>e.currentTarget.style.background='hsl(var(--secondary)/0.3)'}
              onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
              {columns.map(c=><td key={c.key} style={{ padding:'0.75rem 1rem', color:'hsl(var(--foreground))' }}>{row[c.key]}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}`}>
        <DataTableDemo />
      </ComponentPreview>

      <ComponentPreview id="pagination" title="Pagination"
        description="Numeric page navigator with prev/next arrows, ellipsis for large ranges, and accessible active state."
        cli="csedge add ui Pagination"
        code={`"use client";
import React from "react";

export default function Pagination({ total, perPage }) {
  const [page, setPage] = React.useState(1);
  const pages = Math.ceil(total / perPage);
  const getPages = () => {
    if (pages <= 7) return Array.from({length:pages},(_,i)=>i+1);
    if (page <= 4) return [1,2,3,4,5,'...',pages];
    if (page >= pages-3) return [1,'...',pages-4,pages-3,pages-2,pages-1,pages];
    return [1,'...',page-1,page,page+1,'...',pages];
  };
  return (
    <div style={{ display:'flex', alignItems:'center', gap:'6px' }}>
      <button onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1}
        style={{ padding:'0.45rem 0.75rem', borderRadius:'8px', border:'1px solid hsl(var(--border))', background:'hsl(var(--card))', cursor: page===1?'default':'pointer', opacity: page===1?0.4:1, color:'hsl(var(--foreground))', fontSize:'0.85rem' }}>
        ← Prev
      </button>
      {getPages().map((p,i)=>(
        p === '...' ? <span key={i} style={{ padding:'0 6px', color:'hsl(var(--muted-foreground))' }}>…</span>
        : <button key={i} onClick={()=>setPage(p)}
            style={{ width:'36px', height:'36px', borderRadius:'8px', border:'1px solid', borderColor: p===page?'hsl(var(--csedge-accent))':'hsl(var(--border))', background: p===page?'hsl(var(--csedge-accent))':'hsl(var(--card))', color: p===page?'hsl(var(--csedge-accent-fg))':'hsl(var(--foreground))', cursor:'pointer', fontWeight: p===page?700:400, fontSize:'0.875rem', transition:'all 0.2s' }}>{p}</button>
      ))}
      <button onClick={()=>setPage(p=>Math.min(pages,p+1))} disabled={page===pages}
        style={{ padding:'0.45rem 0.75rem', borderRadius:'8px', border:'1px solid hsl(var(--border))', background:'hsl(var(--card))', cursor: page===pages?'default':'pointer', opacity: page===pages?0.4:1, color:'hsl(var(--foreground))', fontSize:'0.85rem' }}>
        Next →
      </button>
    </div>
  );
}`}>
        <PaginationDemo />
      </ComponentPreview>

      {/* ── ActivityFeed ── */}
      <ComponentPreview id="activityfeed" title="ActivityFeed"
        description="Timestamped event timeline with avatar, action type, and relative time. Used in GitHub-style dashboards and audit logs."
        code={`"use client";
import React from "react";

export default function ActivityFeed({ events }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:0 }}>
      {events.map((ev, i) => (
        <div key={i} style={{ display:'flex', gap:'14px', paddingBottom:'16px', position:'relative' }}>
          {i < events.length-1 && <div style={{ position:'absolute', left:'16px', top:'34px', bottom:0, width:'2px', background:'hsl(var(--border))' }}/>}
          <div style={{ width:'32px', height:'32px', borderRadius:'50%', background:ev.color??'hsl(var(--csedge-accent))', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, fontSize:'0.75rem', fontWeight:700, color:'#fff', zIndex:1 }}>
            {ev.avatar}
          </div>
          <div style={{ flex:1, paddingTop:'4px' }}>
            <div style={{ fontSize:'0.875rem' }}>
              <strong>{ev.user}</strong> <span style={{ color:'hsl(var(--muted-foreground))' }}>{ev.action}</span>
            </div>
            <div style={{ fontSize:'0.78rem', color:'hsl(var(--muted-foreground))', marginTop:'2px' }}>{ev.time}</div>
          </div>
        </div>
      ))}
    </div>
  );
}`}>
        <ActivityFeedDemo />
      </ComponentPreview>

      {/* ── NotificationPanel ── */}
      <ComponentPreview id="notificationpanel" title="NotificationPanel"
        description="Grouped notification panel with unread count, mark-all-read, and categorized notification types."
        code={`"use client";
import React from "react";

export default function NotificationPanel({ notifications }) {
  const [items, setItems] = React.useState(notifications);
  const unread = items.filter(n=>!n.read).length;
  const markAll = () => setItems(p=>p.map(n=>({...n,read:true})));
  return (
    <div style={{ width:'320px', border:'1px solid hsl(var(--border))', borderRadius:'14px', overflow:'hidden', background:'hsl(var(--card))' }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'1rem 1.25rem', borderBottom:'1px solid hsl(var(--border))' }}>
        <div style={{ display:'flex', alignItems:'center', gap:'8px' }}>
          <span style={{ fontWeight:700 }}>Notifications</span>
          {unread > 0 && <span style={{ background:'hsl(var(--csedge-accent))', color:'hsl(var(--csedge-accent-fg))', fontSize:'0.7rem', fontWeight:700, padding:'1px 7px', borderRadius:'999px' }}>{unread}</span>}
        </div>
        {unread > 0 && <button onClick={markAll} style={{ background:'none', border:'none', cursor:'pointer', fontSize:'0.78rem', color:'hsl(var(--csedge-accent))', fontWeight:600 }}>Mark all read</button>}
      </div>
      {items.map((n,i)=>(
        <div key={i} onClick={()=>setItems(p=>p.map((x,j)=>j===i?{...x,read:true}:x))}
          style={{ padding:'0.9rem 1.25rem', borderBottom: i<items.length-1?'1px solid hsl(var(--border))':'none', display:'flex', gap:'12px', cursor:'pointer', background: n.read?'transparent':'hsl(var(--csedge-accent)/0.04)', transition:'background 0.15s' }}
          onMouseEnter={e=>e.currentTarget.style.background='hsl(var(--secondary)/0.5)'}
          onMouseLeave={e=>e.currentTarget.style.background=n.read?'transparent':'hsl(var(--csedge-accent)/0.04)'}>
          <div style={{ width:'8px', height:'8px', borderRadius:'50%', background: n.read?'transparent':'hsl(var(--csedge-accent))', marginTop:'6px', flexShrink:0 }}/>
          <div>
            <div style={{ fontSize:'0.875rem', fontWeight: n.read?400:600 }}>{n.title}</div>
            <div style={{ fontSize:'0.78rem', color:'hsl(var(--muted-foreground))', marginTop:'2px' }}>{n.time}</div>
          </div>
        </div>
      ))}
    </div>
  );
}`}>
        <NotificationPanelDemo />
      </ComponentPreview>

      {/* ── UserMenu ── */}
      <ComponentPreview id="usermenu" title="UserMenu"
        description="Avatar-triggered user menu with profile info, navigation links, and sign out. Common in app headers."
        cli="csedge add ui UserMenu"
        code={`"use client";
import React from "react";

export default function UserMenu({ user }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div style={{ position:'relative' }}>
      <button onClick={()=>setOpen(v=>!v)} style={{ display:'flex', alignItems:'center', gap:'8px', padding:'6px 10px', borderRadius:'999px', border:'1px solid hsl(var(--border))', background:'hsl(var(--card))', cursor:'pointer' }}>
        <div style={{ width:'30px', height:'30px', borderRadius:'50%', background:'hsl(var(--csedge-accent))', display:'flex', alignItems:'center', justifyContent:'center', color:'hsl(var(--csedge-accent-fg))', fontWeight:700, fontSize:'0.8rem' }}>{user.name[0]}</div>
        <span style={{ fontSize:'0.875rem', fontWeight:500 }}>{user.name}</span>
        <span style={{ fontSize:'0.65rem', opacity:0.5 }}>▼</span>
      </button>
      {open && (
        <div style={{ position:'absolute', top:'calc(100%+8px)', right:0, width:'220px', background:'hsl(var(--card))', border:'1px solid hsl(var(--border))', borderRadius:'14px', boxShadow:'0 12px 32px rgba(0,0,0,0.2)', zIndex:50, overflow:'hidden', marginTop:'6px' }}>
          <div style={{ padding:'1rem 1.1rem', borderBottom:'1px solid hsl(var(--border))' }}>
            <div style={{ fontWeight:700, fontSize:'0.9rem' }}>{user.name}</div>
            <div style={{ fontSize:'0.78rem', color:'hsl(var(--muted-foreground))' }}>{user.email}</div>
          </div>
          {[['Profile','👤'],['Settings','⚙'],['Billing','💳']].map(([l,ic])=>(
            <button key={l} onClick={()=>setOpen(false)} style={{ width:'100%', padding:'0.65rem 1.1rem', background:'transparent', border:'none', textAlign:'left', cursor:'pointer', fontSize:'0.875rem', display:'flex', gap:'10px', alignItems:'center', color:'hsl(var(--foreground))', transition:'background 0.15s' }}
              onMouseEnter={e=>e.currentTarget.style.background='hsl(var(--secondary))'}
              onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
              <span>{ic}</span>{l}
            </button>
          ))}
          <div style={{ height:'1px', background:'hsl(var(--border))' }}/>
          <button onClick={()=>setOpen(false)} style={{ width:'100%', padding:'0.65rem 1.1rem', background:'transparent', border:'none', textAlign:'left', cursor:'pointer', fontSize:'0.875rem', color:'#ef4444', display:'flex', gap:'10px', alignItems:'center', transition:'background 0.15s' }}
            onMouseEnter={e=>e.currentTarget.style.background='rgba(239,68,68,0.06)'}
            onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
            <span>⎋</span> Sign out
          </button>
        </div>
      )}
    </div>
  );
}`}>
        <UserMenuDemo />
      </ComponentPreview>

      {/* ── CommandPalette ── */}
      <ComponentPreview id="commandpalette" title="CommandPalette"
        description="⌘K command palette with fuzzy search, categorized commands, and keyboard navigation. Inspiration from Linear, Vercel, and Raycast."
        cli="csedge add ui CommandPalette"
        code={`"use client";
import React from "react";

export default function CommandPalette() {
  const [open, setOpen] = React.useState(false);
  const [q, setQ] = React.useState('');
  React.useEffect(() => {
    const h = e => { if((e.metaKey||e.ctrlKey)&&e.key==='k'){ e.preventDefault(); setOpen(v=>!v); } if(e.key==='Escape') setOpen(false); };
    window.addEventListener('keydown', h);
    return ()=>window.removeEventListener('keydown', h);
  }, []);
  const commands = [
    { group:'Navigation', items:[{icon:'🏠',label:'Go Home',shortcut:'G H'},{icon:'📦',label:'Components',shortcut:'G C'},{icon:'📖',label:'Documentation',shortcut:'G D'}]},
    { group:'Actions', items:[{icon:'✨',label:'New Project'},{icon:'⚙',label:'Settings'},{icon:'🎨',label:'Change Theme'}]},
    { group:'Theme', items:[{icon:'🌙',label:'Dark Mode'},{icon:'☀',label:'Light Mode'}]},
  ];
  const filtered = commands.map(g=>({...g,items:g.items.filter(i=>i.label.toLowerCase().includes(q.toLowerCase()))})).filter(g=>g.items.length>0);
  return (
    <>
      <button onClick={()=>setOpen(true)} style={{ padding:'0.5rem 1rem', borderRadius:'8px', border:'1px solid hsl(var(--border))', background:'hsl(var(--card))', cursor:'pointer', display:'flex', alignItems:'center', gap:'10px', fontSize:'0.875rem', color:'hsl(var(--muted-foreground))', minWidth:'200px' }}>
        Search commands...
        <kbd style={{ marginLeft:'auto', fontSize:'0.7rem', padding:'0.1rem 0.4rem', borderRadius:'4px', border:'1px solid hsl(var(--border))', background:'hsl(var(--secondary))' }}>⌘K</kbd>
      </button>
      {open && (
        <div style={{ position:'fixed', inset:0, zIndex:9999, display:'flex', alignItems:'flex-start', justifyContent:'center', padding:'10vh 1rem' }}>
          <div onClick={()=>setOpen(false)} style={{ position:'absolute', inset:0, background:'rgba(0,0,0,0.6)', backdropFilter:'blur(4px)' }}/>
          <div style={{ position:'relative', width:'100%', maxWidth:'560px', background:'hsl(var(--card))', border:'1px solid hsl(var(--border))', borderRadius:'16px', overflow:'hidden', boxShadow:'0 24px 64px rgba(0,0,0,0.4)' }}>
            <div style={{ display:'flex', alignItems:'center', borderBottom:'1px solid hsl(var(--border))', padding:'0 1rem' }}>
              <span style={{ opacity:0.5, marginRight:'8px' }}>🔍</span>
              <input autoFocus value={q} onChange={e=>setQ(e.target.value)} placeholder="Search commands..."
                style={{ flex:1, padding:'1rem 0', border:'none', outline:'none', background:'transparent', fontSize:'1rem', color:'hsl(var(--foreground))' }}/>
              <kbd onClick={()=>setOpen(false)} style={{ cursor:'pointer', fontSize:'0.72rem', padding:'0.1rem 0.4rem', borderRadius:'4px', border:'1px solid hsl(var(--border))', background:'hsl(var(--secondary))', color:'hsl(var(--muted-foreground))' }}>Esc</kbd>
            </div>
            <div style={{ maxHeight:'360px', overflowY:'auto', padding:'8px' }}>
              {filtered.length === 0 ? (
                <div style={{ padding:'2rem', textAlign:'center', color:'hsl(var(--muted-foreground))', fontSize:'0.9rem' }}>No commands found</div>
              ) : filtered.map(g=>(
                <div key={g.group}>
                  <div style={{ padding:'0.5rem 0.75rem', fontSize:'0.72rem', fontWeight:700, color:'hsl(var(--muted-foreground))', textTransform:'uppercase', letterSpacing:'0.06em' }}>{g.group}</div>
                  {g.items.map((item: any)=>(
                    <button key={item.label} onClick={()=>setOpen(false)} style={{ width:'100%', padding:'0.65rem 0.75rem', background:'transparent', border:'none', textAlign:'left', cursor:'pointer', borderRadius:'8px', display:'flex', alignItems:'center', gap:'10px', fontSize:'0.9rem', color:'hsl(var(--foreground))', transition:'background 0.15s' }}
                      onMouseEnter={e=>e.currentTarget.style.background='hsl(var(--csedge-accent)/0.08)'}
                      onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
                      <span>{item.icon}</span>
                      <span style={{ flex:1 }}>{item.label}</span>
                      {item.shortcut && <kbd style={{ fontSize:'0.7rem', padding:'0.1rem 0.4rem', borderRadius:'4px', border:'1px solid hsl(var(--border))', background:'hsl(var(--secondary))', color:'hsl(var(--muted-foreground))' }}>{item.shortcut}</kbd>}
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}`}>
        <CommandPaletteDemo />
      </ComponentPreview>
    </>
  );
}

/* ── Demos ── */

function DataTableDemo() {
  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'role', label: 'Role' },
    { key: 'status', label: 'Status' },
    { key: 'joined', label: 'Joined' },
  ];
  const allRows = [
    { name: 'Alice Chen', role: 'Engineer', status: 'Active', joined: '2023-01' },
    { name: 'Bob Kumar', role: 'Designer', status: 'Active', joined: '2023-03' },
    { name: 'Carol Dev', role: 'PM', status: 'Trial', joined: '2024-02' },
    { name: 'David Park', role: 'Engineer', status: 'Active', joined: '2022-11' },
    { name: 'Eva Smith', role: 'Marketing', status: 'Inactive', joined: '2023-07' },
  ];
  const [sort, setSort] = useState<{ col: string | null; dir: 'asc' | 'desc' }>({ col: null, dir: 'asc' });
  const [q, setQ] = useState('');
  const statusColor: Record<string, string> = { Active: '#22c55e', Trial: '#f59e0b', Inactive: '#6b7280' };
  const filtered = allRows.filter(r => Object.values(r).some(v => v.toLowerCase().includes(q.toLowerCase())));
  const sorted = !sort.col ? filtered : [...filtered].sort((a, b) => {
    const k = sort.col as keyof typeof a;
    return sort.dir === 'asc' ? a[k] > b[k] ? 1 : -1 : a[k] < b[k] ? 1 : -1;
  });
  return (
    <div style={{ width: '100%', border: '1px solid hsl(var(--border))', borderRadius: '12px', overflow: 'hidden' }}>
      <div style={{ padding: '0.75rem 1rem', borderBottom: '1px solid hsl(var(--border))', display: 'flex', alignItems: 'center', gap: '8px', background: 'hsl(var(--card))' }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <svg style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', opacity: 0.4 }} width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search..."
            style={{ width: '100%', paddingLeft: '30px', padding: '0.45rem 0.75rem 0.45rem 30px', border: '1px solid hsl(var(--border))', borderRadius: '8px', background: 'hsl(var(--background))', color: 'hsl(var(--foreground))', fontSize: '0.875rem', outline: 'none' }} />
        </div>
        <span style={{ fontSize: '0.78rem', color: 'hsl(var(--muted-foreground))', whiteSpace: 'nowrap' }}>{sorted.length} of {allRows.length}</span>
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
          <thead>
            <tr style={{ background: 'hsl(var(--secondary)/0.4)' }}>
              {columns.map(c => (
                <th key={c.key} onClick={() => setSort(s => ({ col: c.key, dir: s.col === c.key && s.dir === 'asc' ? 'desc' : 'asc' }))}
                  style={{ padding: '0.75rem 1rem', textAlign: 'left', fontWeight: 600, cursor: 'pointer', userSelect: 'none', color: 'hsl(var(--muted-foreground))', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>
                  {c.label} <span style={{ opacity: 0.4 }}>{sort.col === c.key ? (sort.dir === 'asc' ? '↑' : '↓') : '↕'}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map((row, i) => (
              <tr key={i} style={{ borderTop: '1px solid hsl(var(--border))', transition: 'background 0.15s', cursor: 'pointer' }}
                onMouseEnter={e => (e.currentTarget.style.background = 'hsl(var(--secondary)/0.3)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                <td style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>{row.name}</td>
                <td style={{ padding: '0.75rem 1rem', color: 'hsl(var(--muted-foreground))' }}>{row.role}</td>
                <td style={{ padding: '0.75rem 1rem' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '0.2rem 0.6rem', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 600, background: `${statusColor[row.status]}15`, color: statusColor[row.status] }}>
                    <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: statusColor[row.status], display: 'inline-block' }} />
                    {row.status}
                  </span>
                </td>
                <td style={{ padding: '0.75rem 1rem', color: 'hsl(var(--muted-foreground))' }}>{row.joined}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function PaginationDemo() {
  const total = 248; const perPage = 10;
  const [page, setPage] = useState(1);
  const pages = Math.ceil(total / perPage);
  const getPages = (): (number | string)[] => {
    if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1);
    if (page <= 4) return [1, 2, 3, 4, 5, '...', pages];
    if (page >= pages - 3) return [1, '...', pages - 4, pages - 3, pages - 2, pages - 1, pages];
    return [1, '...', page - 1, page, page + 1, '...', pages];
  };
  const Btn = ({ children, active, disabled, onClick }: { children: React.ReactNode; active?: boolean; disabled?: boolean; onClick: () => void }) => (
    <button onClick={onClick} disabled={disabled}
      style={{ minWidth: '36px', height: '36px', padding: '0 8px', borderRadius: '8px', border: '1px solid', borderColor: active ? 'hsl(var(--csedge-accent))' : 'hsl(var(--border))', background: active ? 'hsl(var(--csedge-accent))' : 'hsl(var(--card))', color: active ? 'hsl(var(--csedge-accent-fg))' : 'hsl(var(--foreground))', cursor: disabled ? 'default' : 'pointer', opacity: disabled ? 0.4 : 1, fontWeight: active ? 700 : 400, fontSize: '0.875rem', transition: 'all 0.2s' }}>
      {children}
    </button>
  );
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <div style={{ fontSize: '0.82rem', color: 'hsl(var(--muted-foreground))' }}>
        Showing {(page - 1) * perPage + 1}–{Math.min(page * perPage, total)} of {total} results
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
        <Btn disabled={page === 1} onClick={() => setPage(p => Math.max(1, p - 1))}>← Prev</Btn>
        {getPages().map((p, i) => p === '...'
          ? <span key={i} style={{ padding: '0 4px', color: 'hsl(var(--muted-foreground))' }}>…</span>
          : <Btn key={i} active={p === page} onClick={() => setPage(p as number)}>{p}</Btn>
        )}
        <Btn disabled={page === pages} onClick={() => setPage(p => Math.min(pages, p + 1))}>Next →</Btn>
      </div>
    </div>
  );
}

function ActivityFeedDemo() {
  const events = [
    { avatar: 'AC', color: '#3b82f6', user: 'Alice Chen', action: 'deployed v2.1.0 to production', time: '2 minutes ago' },
    { avatar: 'BK', color: '#8b5cf6', user: 'Bob Kumar', action: 'opened PR #142: feat/command-palette', time: '18 minutes ago' },
    { avatar: 'CD', color: '#f59e0b', user: 'Carol Dev', action: 'closed issue #89: dark mode flicker', time: '1 hour ago' },
    { avatar: 'DP', color: '#22c55e', user: 'David Park', action: 'merged branch feature/datatable', time: '3 hours ago' },
    { avatar: 'ES', color: '#ef4444', user: 'Eva Smith', action: 'updated team billing plan to Team Pro', time: '1 day ago' },
  ];
  return (
    <div style={{ maxWidth: '420px', display: 'flex', flexDirection: 'column', gap: 0 }}>
      {events.map((ev, i) => (
        <div key={i} style={{ display: 'flex', gap: '14px', paddingBottom: '16px', position: 'relative' }}>
          {i < events.length - 1 && <div style={{ position: 'absolute', left: '15px', top: '34px', bottom: 0, width: '2px', background: 'hsl(var(--border))' }} />}
          <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: ev.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: '0.7rem', fontWeight: 700, color: '#fff', zIndex: 1 }}>
            {ev.avatar}
          </div>
          <div style={{ flex: 1, paddingTop: '4px' }}>
            <div style={{ fontSize: '0.875rem', lineHeight: 1.5 }}>
              <strong style={{ color: 'hsl(var(--foreground))' }}>{ev.user}</strong> <span style={{ color: 'hsl(var(--muted-foreground))' }}>{ev.action}</span>
            </div>
            <div style={{ fontSize: '0.75rem', color: 'hsl(var(--muted-foreground))', marginTop: '2px' }}>{ev.time}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function NotificationPanelDemo() {
  const initial = [
    { title: 'Alice deployed v2.1.0 to production', time: '2m ago', read: false },
    { title: 'Your free trial ends in 3 days', time: '1h ago', read: false },
    { title: 'PR #142 approved by 2 reviewers', time: '3h ago', read: false },
    { title: 'New comment on issue #89', time: '1d ago', read: true },
    { title: 'Monthly usage report available', time: '2d ago', read: true },
  ];
  const [items, setItems] = useState(initial);
  const unread = items.filter(n => !n.read).length;
  return (
    <div style={{ width: '320px', border: '1px solid hsl(var(--border))', borderRadius: '14px', overflow: 'hidden', background: 'hsl(var(--card))' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.9rem 1.25rem', borderBottom: '1px solid hsl(var(--border))' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>Notifications</span>
          {unread > 0 && <span style={{ background: 'hsl(var(--csedge-accent))', color: 'hsl(var(--csedge-accent-fg))', fontSize: '0.7rem', fontWeight: 700, padding: '1px 7px', borderRadius: '999px' }}>{unread}</span>}
        </div>
        {unread > 0 && <button onClick={() => setItems(p => p.map(n => ({ ...n, read: true })))} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.78rem', color: 'hsl(var(--csedge-accent))', fontWeight: 600 }}>Mark all read</button>}
      </div>
      {items.map((n, i) => (
        <div key={i} onClick={() => setItems(p => p.map((x, j) => j === i ? { ...x, read: true } : x))}
          style={{ padding: '0.85rem 1.25rem', borderBottom: i < items.length - 1 ? '1px solid hsl(var(--border))' : 'none', display: 'flex', gap: '12px', cursor: 'pointer', background: n.read ? 'transparent' : 'hsl(var(--csedge-accent)/0.04)', transition: 'background 0.15s' }}
          onMouseEnter={e => (e.currentTarget.style.background = 'hsl(var(--secondary)/0.5)')}
          onMouseLeave={e => (e.currentTarget.style.background = n.read ? 'transparent' : 'hsl(var(--csedge-accent)/0.04)')}>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: n.read ? 'hsl(var(--border))' : 'hsl(var(--csedge-accent))', marginTop: '6px', flexShrink: 0 }} />
          <div>
            <div style={{ fontSize: '0.85rem', fontWeight: n.read ? 400 : 600, lineHeight: 1.45 }}>{n.title}</div>
            <div style={{ fontSize: '0.75rem', color: 'hsl(var(--muted-foreground))', marginTop: '3px' }}>{n.time}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function UserMenuDemo() {
  const [open, setOpen] = useState(false);
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    const h = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);
  return (
    <div ref={ref} style={{ position: 'relative', display: 'inline-block' }}>
      <button onClick={() => setOpen(v => !v)} style={{ display: 'flex', alignItems: 'center', gap: '9px', padding: '6px 12px 6px 6px', borderRadius: '999px', border: '1px solid hsl(var(--border))', background: 'hsl(var(--card))', color: 'hsl(var(--foreground))', cursor: 'pointer', transition: 'border-color 0.2s' }}>
        <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'hsl(var(--csedge-accent))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'hsl(var(--csedge-accent-fg))', fontWeight: 700, fontSize: '0.85rem', flexShrink: 0 }}>DV</div>
        <div style={{ textAlign: 'left' }}>
          <div style={{ fontSize: '0.85rem', fontWeight: 600, lineHeight: 1.2 }}>Durgesh V</div>
          <div style={{ fontSize: '0.72rem', color: 'hsl(var(--muted-foreground))' }}>Pro plan</div>
        </div>
        <span style={{ fontSize: '0.6rem', opacity: 0.4, marginLeft: '4px' }}>▼</span>
      </button>
      {open && (
        <div style={{ position: 'absolute', top: 'calc(100% + 8px)', right: 0, width: '220px', background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '14px', boxShadow: '0 12px 32px rgba(0,0,0,0.2)', zIndex: 50, overflow: 'hidden' }}>
          <div style={{ padding: '1rem 1.1rem', borderBottom: '1px solid hsl(var(--border))' }}>
            <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Durgesh Vaigandla</div>
            <div style={{ fontSize: '0.78rem', color: 'hsl(var(--muted-foreground))' }}>durgesh@csedge.courses</div>
          </div>
          {[['👤', 'Profile'], ['⚙', 'Settings'], ['💳', 'Billing'], ['🎁', 'Upgrade']].map(([ic, l]) => (
            <button key={l} onClick={() => setOpen(false)} style={{ width: '100%', padding: '0.65rem 1.1rem', background: 'transparent', border: 'none', textAlign: 'left', cursor: 'pointer', fontSize: '0.875rem', display: 'flex', gap: '10px', alignItems: 'center', color: 'hsl(var(--foreground))', transition: 'background 0.15s' }}
              onMouseEnter={e => (e.currentTarget.style.background = 'hsl(var(--secondary))')}
              onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
              <span>{ic}</span>{l}
            </button>
          ))}
          <div style={{ height: '1px', background: 'hsl(var(--border))' }} />
          <button onClick={() => setOpen(false)} style={{ width: '100%', padding: '0.65rem 1.1rem', background: 'transparent', border: 'none', textAlign: 'left', cursor: 'pointer', fontSize: '0.875rem', color: '#ef4444', display: 'flex', gap: '10px', alignItems: 'center', transition: 'background 0.15s' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(239,68,68,0.07)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
            <span>⎋</span> Sign out
          </button>
        </div>
      )}
    </div>
  );
}

function CommandPaletteDemo() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  React.useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); setOpen(v => !v); }
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);
  const commands = [
    { group: 'Navigation', items: [{ icon: '🏠', label: 'Go Home', shortcut: 'G H' }, { icon: '📦', label: 'Components', shortcut: 'G C' }, { icon: '📖', label: 'Documentation', shortcut: 'G D' }] },
    { group: 'Actions', items: [{ icon: '✨', label: 'New Project' }, { icon: '⚙', label: 'Settings' }, { icon: '🎨', label: 'Change Theme' }] },
    { group: 'Theme', items: [{ icon: '🌙', label: 'Dark Mode' }, { icon: '☀️', label: 'Light Mode' }] },
  ];
  const filtered = commands.map(g => ({ ...g, items: g.items.filter(i => i.label.toLowerCase().includes(q.toLowerCase())) })).filter(g => g.items.length > 0);
  return (
    <>
      <button onClick={() => setOpen(true)} style={{ padding: '0.55rem 1rem', borderRadius: '10px', border: '1px solid hsl(var(--border))', background: 'hsl(var(--card))', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.875rem', color: 'hsl(var(--muted-foreground))', minWidth: '220px' }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
        Search commands...
        <kbd style={{ marginLeft: 'auto', fontSize: '0.7rem', padding: '0.15rem 0.45rem', borderRadius: '5px', border: '1px solid hsl(var(--border))', background: 'hsl(var(--secondary))' }}>⌘K</kbd>
      </button>
      {open && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9999, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', padding: '12vh 1rem' }}>
          <div onClick={() => setOpen(false)} style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }} />
          <div style={{ position: 'relative', width: '100%', maxWidth: '560px', background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 24px 64px rgba(0,0,0,0.4)' }}>
            <div style={{ display: 'flex', alignItems: 'center', borderBottom: '1px solid hsl(var(--border))', padding: '0 1rem', gap: '10px' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ opacity: 0.4, flexShrink: 0 }}><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
              <input autoFocus value={q} onChange={e => setQ(e.target.value)} placeholder="Search commands..."
                style={{ flex: 1, padding: '1rem 0', border: 'none', outline: 'none', background: 'transparent', fontSize: '1rem', color: 'hsl(var(--foreground))' }} />
              <kbd onClick={() => setOpen(false)} style={{ cursor: 'pointer', fontSize: '0.72rem', padding: '0.15rem 0.45rem', borderRadius: '5px', border: '1px solid hsl(var(--border))', background: 'hsl(var(--secondary))', color: 'hsl(var(--muted-foreground))' }}>Esc</kbd>
            </div>
            <div style={{ maxHeight: '360px', overflowY: 'auto', padding: '6px' }}>
              {filtered.length === 0
                ? <div style={{ padding: '2rem', textAlign: 'center', color: 'hsl(var(--muted-foreground))', fontSize: '0.9rem' }}>No commands found for &quot;{q}&quot;</div>
                : filtered.map(g => (
                  <div key={g.group}>
                    <div style={{ padding: '0.5rem 0.75rem', fontSize: '0.72rem', fontWeight: 700, color: 'hsl(var(--muted-foreground))', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{g.group}</div>
                    {g.items.map((item: { icon: string; label: string; shortcut?: string }) => (
                      <button key={item.label} onClick={() => setOpen(false)} style={{ width: '100%', padding: '0.65rem 0.75rem', background: 'transparent', border: 'none', textAlign: 'left', cursor: 'pointer', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: 'hsl(var(--foreground))', transition: 'background 0.15s' }}
                        onMouseEnter={e => (e.currentTarget.style.background = 'hsl(var(--csedge-accent)/0.08)')}
                        onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                        <span>{item.icon}</span>
                        <span style={{ flex: 1 }}>{item.label}</span>
                        {item.shortcut && <kbd style={{ fontSize: '0.7rem', padding: '0.1rem 0.4rem', borderRadius: '4px', border: '1px solid hsl(var(--border))', background: 'hsl(var(--secondary))', color: 'hsl(var(--muted-foreground))' }}>{item.shortcut}</kbd>}
                      </button>
                    ))}
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
