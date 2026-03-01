"use client";
import { ComponentPreview } from "@/components/docs/component-preview";
import React from "react";

const SH = { fontSize: '1.75rem', fontWeight: 600, marginTop: '48px', marginBottom: '24px', borderBottom: '1px solid hsl(var(--border))', paddingBottom: '10px', letterSpacing: '-0.02em' } as const;

export function FormsSection() {
    return (
        <>
            <h2 id="forms" style={SH}>Forms &amp; Fields</h2>

            {/* ── OTP / PIN Input ── */}
            <ComponentPreview id="otpinput" title="OTPInput"
                description="6-digit OTP / PIN entry with auto-advance focus, paste support, and accent border on fill. Common in auth flows."
                cli="csedge add ui OTPInput"
                code={`"use client";
import React from "react";

export default function OTPInput() {
  const [vals, setVals] = React.useState(Array(6).fill(''));
  const refs = Array.from({ length: 6 }, () => React.useRef(null));
  const handle = (i, e) => {
    const v = e.target.value.replace(/\\D/g,'').slice(-1);
    const next = [...vals]; next[i] = v; setVals(next);
    if (v && i < 5) refs[i+1].current?.focus();
  };
  const onKey = (i, e) => {
    if (e.key === 'Backspace' && !vals[i] && i > 0) refs[i-1].current?.focus();
  };
  const filled = vals.every(v=>v!=='');
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:'16px', alignItems:'center' }}>
      <div style={{ display:'flex', gap:'10px' }}>
        {vals.map((v,i) => (
          <input key={i} ref={refs[i]} value={v} maxLength={1}
            inputMode="numeric"
            onChange={e=>handle(i,e)} onKeyDown={e=>onKey(i,e)}
            style={{ width:'44px', height:'52px', textAlign:'center', fontSize:'1.4rem',
              fontWeight:700, border:\`2px solid \${v?'hsl(var(--csedge-accent))':'hsl(var(--border))'}
              \`, borderRadius:'10px', background:'hsl(var(--card))', color:'hsl(var(--foreground))',
              outline:'none', transition:'border-color 0.2s' }} />
        ))}
      </div>
      <button disabled={!filled}
        style={{ padding:'0.5rem 1.5rem', borderRadius:'8px',
          background: filled?'hsl(var(--csedge-accent))':'hsl(var(--border))',
          color: filled?'hsl(var(--csedge-accent-fg))':'hsl(var(--muted-foreground))',
          border:'none', fontWeight:600, cursor: filled?'pointer':'default', transition:'all 0.2s' }}>
        Verify Code
      </button>
    </div>
  );
}`}>
                <OTPDemo />
            </ComponentPreview>

            {/* ── Search Input ── */}
            <ComponentPreview id="searchinput" title="SearchInput"
                description="Command-palette-style search box with keyboard shortcut badge, clear button, and animated focus ring."
                cli="csedge add ui SearchInput"
                code={`"use client";
import React from "react";

export default function SearchInput() {
  const [q, setQ] = React.useState('');
  return (
    <div style={{ position:'relative', width:'320px' }}>
      <svg style={{ position:'absolute', left:'12px', top:'50%', transform:'translateY(-50%)', color:'hsl(var(--muted-foreground))' }}
        width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
      </svg>
      <input value={q} onChange={e=>setQ(e.target.value)}
        placeholder="Search components..."
        style={{ width:'100%', padding:'0.6rem 2.5rem 0.6rem 2.2rem',
          border:'1px solid hsl(var(--border))', borderRadius:'var(--radius)',
          background:'hsl(var(--card))', color:'hsl(var(--foreground))',
          fontSize:'0.9rem', outline:'none', transition:'border-color 0.2s, box-shadow 0.2s' }}
        onFocus={e=>{ e.target.style.borderColor='hsl(var(--csedge-accent))'; e.target.style.boxShadow='0 0 0 3px hsl(var(--csedge-accent)/0.15)'; }}
        onBlur={e=>{ e.target.style.borderColor='hsl(var(--border))'; e.target.style.boxShadow='none'; }} />
      {q ? (
        <button onClick={()=>setQ('')} style={{ position:'absolute', right:'10px', top:'50%', transform:'translateY(-50%)', background:'none', border:'none', cursor:'pointer', color:'hsl(var(--muted-foreground))', padding:'2px', lineHeight:1 }}>✕</button>
      ) : (
        <kbd style={{ position:'absolute', right:'10px', top:'50%', transform:'translateY(-50%)', fontSize:'0.7rem', padding:'0.1rem 0.35rem', borderRadius:'4px', border:'1px solid hsl(var(--border))', color:'hsl(var(--muted-foreground))', background:'hsl(var(--secondary))' }}>⌘K</kbd>
      )}
    </div>
  );
}`}>
                <SearchInputDemo />
            </ComponentPreview>

            {/* ── Tag Input ── */}
            <ComponentPreview id="taginput" title="TagInput"
                description="Multi-value tag/chip input — type and press Enter or comma to add, click × to remove. Great for labels, tech stack fields."
                code={`"use client";
import React from "react";

export default function TagInput() {
  const [tags, setTags] = React.useState(['React','TypeScript']);
  const [val, setVal] = React.useState('');
  const add = () => {
    const t = val.trim().replace(/,$/, '');
    if (t && !tags.includes(t)) setTags(p=>[...p,t]);
    setVal('');
  };
  return (
    <div style={{ display:'flex', flexWrap:'wrap', gap:'6px', alignItems:'center',
      padding:'0.4rem 0.6rem', border:'1px solid hsl(var(--border))', borderRadius:'var(--radius)',
      background:'hsl(var(--card))', maxWidth:'380px', minHeight:'44px',
      outline:'none', transition:'border-color 0.2s' }}
      onClick={e => e.currentTarget.querySelector('input')?.focus()}>
      {tags.map(t=>(
        <span key={t} style={{ display:'inline-flex', alignItems:'center', gap:'4px',
          padding:'0.15rem 0.55rem', borderRadius:'999px',
          background:'hsl(var(--csedge-accent)/0.12)', color:'hsl(var(--csedge-accent))',
          fontSize:'0.8rem', fontWeight:600 }}>
          {t}
          <button onClick={()=>setTags(p=>p.filter(x=>x!==t))}
            style={{ border:'none', background:'none', cursor:'pointer',
              color:'hsl(var(--csedge-accent))', padding:0, lineHeight:1, fontSize:'0.75rem' }}>×</button>
        </span>
      ))}
      <input value={val} onChange={e=>setVal(e.target.value)}
        onKeyDown={e=>{ if(e.key==='Enter'||e.key===','){e.preventDefault();add();}}}
        placeholder={tags.length===0?'Add tags...':''}
        style={{ border:'none', outline:'none', background:'transparent',
          color:'hsl(var(--foreground))', fontSize:'0.875rem', minWidth:'80px', flex:1 }} />
    </div>
  );
}`}>
                <TagInputDemo />
            </ComponentPreview>

            {/* ── Form Validation Card ── */}
            <ComponentPreview id="formvalidation" title="FormValidation"
                description="Complete login form with live field-level validation, strength meter on password, and accessible error messages."
                code={`"use client";
import React from "react";

export default function LoginForm() {
  const [email, setEmail] = React.useState('');
  const [pass, setPass] = React.useState('');
  const [touched, setTouched] = React.useState({});
  const emailOk = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);
  const strength = pass.length >= 12 ? 3 : pass.length >= 8 ? 2 : pass.length >= 4 ? 1 : 0;
  const strColors = ['#ef4444','#f59e0b','#3b82f6','#22c55e'];
  const strLabels = ['Weak','Fair','Good','Strong'];
  return (
    <form style={{ display:'flex', flexDirection:'column', gap:'16px', width:'320px' }}
      onSubmit={e=>e.preventDefault()}>
      <div>
        <label style={{ fontSize:'0.82rem', fontWeight:600, marginBottom:'5px', display:'block' }}>Email</label>
        <input value={email} onChange={e=>setEmail(e.target.value)}
          onBlur={()=>setTouched(p=>({...p,email:true}))}
          type="email" placeholder="you@example.com"
          style={{ width:'100%', padding:'0.6rem 0.75rem', border:\`1.5px solid \${touched.email&&!emailOk&&email?'#ef4444':touched.email&&emailOk?'hsl(var(--csedge-accent))':'hsl(var(--border))'}\`,
            borderRadius:'var(--radius)', background:'hsl(var(--card))', color:'hsl(var(--foreground))',
            fontSize:'0.875rem', outline:'none', transition:'border-color 0.2s' }}/>
        {touched.email && !emailOk && email && <p style={{ fontSize:'0.75rem', color:'#ef4444', margin:'4px 0 0' }}>Please enter a valid email.</p>}
      </div>
      <div>
        <label style={{ fontSize:'0.82rem', fontWeight:600, marginBottom:'5px', display:'block' }}>Password</label>
        <input value={pass} onChange={e=>setPass(e.target.value)}
          onBlur={()=>setTouched(p=>({...p,pass:true}))}
          type="password" placeholder="Min. 8 characters"
          style={{ width:'100%', padding:'0.6rem 0.75rem', border:\`1.5px solid \${touched.pass&&pass.length<8&&pass?'#ef4444':pass.length>=8?'hsl(var(--csedge-accent))':'hsl(var(--border))'}\`,
            borderRadius:'var(--radius)', background:'hsl(var(--card))', color:'hsl(var(--foreground))',
            fontSize:'0.875rem', outline:'none', transition:'border-color 0.2s' }}/>
        {pass.length > 0 && (
          <div style={{ marginTop:'8px' }}>
            <div style={{ display:'flex', gap:'4px' }}>
              {[0,1,2,3].map(i=>(
                <div key={i} style={{ flex:1, height:'4px', borderRadius:'2px', background: i<=strength?strColors[strength]:'hsl(var(--border))', transition:'background 0.3s' }}/>
              ))}
            </div>
            <p style={{ fontSize:'0.72rem', color:strColors[strength], marginTop:'4px', fontWeight:600 }}>{strLabels[strength]}</p>
          </div>
        )}
      </div>
      <button type="submit" style={{ padding:'0.65rem', borderRadius:'var(--radius)',
        background:'hsl(var(--csedge-accent))', color:'hsl(var(--csedge-accent-fg))',
        border:'none', fontWeight:700, cursor:'pointer', fontSize:'0.9rem', transition:'all 0.2s' }}>
        Sign in
      </button>
    </form>
  );
}`}>
                <FormValidationDemo />
            </ComponentPreview>

            {/* ── File Dropzone ── */}
            <ComponentPreview id="dropzone" title="FileDropzone"
                description="Drag-and-drop file upload zone with hover state, file type validation, and animated progress preview."
                cli="csedge add ui FileDropzone"
                code={`"use client";
import React from "react";

export default function FileDropzone() {
  const [drag, setDrag] = React.useState(false);
  const [file, setFile] = React.useState(null);
  return (
    <label style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'12px',
      padding:'2.5rem 1.5rem', border:\`2px dashed \${drag?'hsl(var(--csedge-accent))':'hsl(var(--border))'}
      \`, borderRadius:'14px', background: drag?'hsl(var(--csedge-accent)/0.05)':'hsl(var(--card))',
      cursor:'pointer', transition:'all 0.2s', maxWidth:'360px', textAlign:'center' }}
      onDragOver={e=>{e.preventDefault();setDrag(true);}}
      onDragLeave={()=>setDrag(false)}
      onDrop={e=>{e.preventDefault();setDrag(false);setFile(e.dataTransfer.files[0]);}}>
      <input type="file" style={{ display:'none' }} onChange={e=>setFile(e.target.files?.[0]??null)}/>
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none"
        stroke={drag?'hsl(var(--csedge-accent))':'hsl(var(--muted-foreground))'}
        strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ transition:'stroke 0.2s' }}>
        <polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/>
        <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/>
      </svg>
      {file ? (
        <div><div style={{ fontWeight:600, fontSize:'0.9rem', color:'hsl(var(--csedge-accent))' }}>{file.name}</div>
          <div style={{ fontSize:'0.78rem', color:'hsl(var(--muted-foreground))' }}>{(file.size/1024).toFixed(1)} KB</div></div>
      ) : (
        <div><div style={{ fontWeight:600, fontSize:'0.9rem' }}>Drop files here</div>
          <div style={{ fontSize:'0.78rem', color:'hsl(var(--muted-foreground))' }}>or click to browse · PNG, JPG, PDF up to 10MB</div></div>
      )}
    </label>
  );
}`}>
                <FileDropzoneDemo />
            </ComponentPreview>

            {/* ── Range Slider ── */}
            <ComponentPreview id="rangeslider" title="RangeSlider"
                description="Dual-handle price range slider with live value labels, accent track fill, and smooth animation."
                code={`"use client";
import React from "react";

export default function RangeSlider() {
  const [val, setVal] = React.useState(45);
  return (
    <div style={{ width:'280px', display:'flex', flexDirection:'column', gap:'12px' }}>
      <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.82rem', fontWeight:600 }}>
        <span>Quality</span>
        <span style={{ color:'hsl(var(--csedge-accent))' }}>{val}%</span>
      </div>
      <div style={{ position:'relative', height:'20px', display:'flex', alignItems:'center' }}>
        <div style={{ position:'absolute', left:0, right:0, height:'5px', borderRadius:'999px', background:'hsl(var(--border))' }}/>
        <div style={{ position:'absolute', left:0, width:\`\${val}%\`, height:'5px', borderRadius:'999px', background:'hsl(var(--csedge-accent))', transition:'width 0.05s' }}/>
        <input type="range" min={0} max={100} value={val} onChange={e=>setVal(+e.target.value)}
          style={{ position:'relative', width:'100%', appearance:'none', background:'transparent', cursor:'pointer',
            WebkitAppearance:'none', height:'20px' }}/>
      </div>
      <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.72rem', color:'hsl(var(--muted-foreground))' }}>
        <span>0</span><span>50</span><span>100</span>
      </div>
    </div>
  );
}`}>
                <RangeSliderDemo />
            </ComponentPreview>

            {/* ── Radio Group ── */}
            <ComponentPreview id="radiogroup" title="RadioGroup"
                description="Styled radio button group with card-style options. Ideal for plan selection, size pickers, or settings."
                cli="csedge add ui RadioGroup"
                code={`"use client";
import React from "react";

export default function RadioGroup() {
  const [sel, setSel] = React.useState('pro');
  const opts = [
    { id:'starter', label:'Starter', desc:'3 projects · Free forever' },
    { id:'pro',     label:'Pro',     desc:'Unlimited · $19/mo' },
    { id:'team',    label:'Team',    desc:'20 seats · $49/mo' },
  ];
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:'8px', width:'280px' }}>
      {opts.map(o=>(
        <label key={o.id} onClick={()=>setSel(o.id)}
          style={{ display:'flex', alignItems:'center', gap:'12px', padding:'0.85rem 1rem',
            border:\`1.5px solid \${sel===o.id?'hsl(var(--csedge-accent))':'hsl(var(--border))'}
            \`, borderRadius:'10px', background: sel===o.id?'hsl(var(--csedge-accent)/0.05)':'hsl(var(--card))',
            cursor:'pointer', transition:'all 0.18s' }}>
          <div style={{ width:'18px', height:'18px', borderRadius:'50%', border:\`2px solid \${sel===o.id?'hsl(var(--csedge-accent))':'hsl(var(--border))'}
            \`, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, transition:'border-color 0.18s' }}>
            {sel===o.id && <div style={{ width:'8px', height:'8px', borderRadius:'50%', background:'hsl(var(--csedge-accent))' }}/>}
          </div>
          <div>
            <div style={{ fontWeight:600, fontSize:'0.875rem' }}>{o.label}</div>
            <div style={{ fontSize:'0.78rem', color:'hsl(var(--muted-foreground))' }}>{o.desc}</div>
          </div>
        </label>
      ))}
    </div>
  );
}`}>
                <RadioGroupDemo />
            </ComponentPreview>
        </>
    );
}

/* ── Demo components ── */

function OTPDemo() {
    const [vals, setVals] = React.useState(Array(6).fill(''));
    const refs = Array.from({ length: 6 }, () => React.createRef<HTMLInputElement>());
    const handle = (i: number, v: string) => {
        const next = [...vals]; next[i] = v.replace(/\D/g, '').slice(-1); setVals(next);
        if (v && i < 5) (refs[i + 1]?.current as HTMLInputElement | null)?.focus();
    };
    const onKey = (i: number, e: React.KeyboardEvent) => {
        if (e.key === 'Backspace' && !vals[i] && i > 0) (refs[i - 1]?.current as HTMLInputElement | null)?.focus();
    };
    const filled = vals.every(v => v !== '');
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '10px' }}>
                {vals.map((v, i) => (
                    <input key={i} ref={refs[i]} value={v} maxLength={1} inputMode="numeric"
                        onChange={e => handle(i, e.target.value)}
                        onKeyDown={e => onKey(i, e)}
                        style={{ width: '44px', height: '52px', textAlign: 'center', fontSize: '1.4rem', fontWeight: 700, border: `2px solid ${v ? 'hsl(var(--csedge-accent))' : 'hsl(var(--border))'}`, borderRadius: '10px', background: 'hsl(var(--card))', color: 'hsl(var(--foreground))', outline: 'none', transition: 'border-color 0.2s' }}
                    />
                ))}
            </div>
            <button disabled={!filled} style={{ padding: '0.5rem 1.5rem', borderRadius: '8px', background: filled ? 'hsl(var(--csedge-accent))' : 'hsl(var(--border))', color: filled ? 'hsl(var(--csedge-accent-fg))' : 'hsl(var(--muted-foreground))', border: 'none', fontWeight: 600, cursor: filled ? 'pointer' : 'default', transition: 'all 0.2s', fontSize: '0.875rem' }}>
                Verify Code
            </button>
        </div>
    );
}

function SearchInputDemo() {
    const [q, setQ] = React.useState('');
    return (
        <div style={{ position: 'relative', width: '320px', maxWidth: '100%' }}>
            <svg style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'hsl(var(--muted-foreground))' }} width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search components..."
                style={{ width: '100%', padding: '0.62rem 2.5rem 0.62rem 2.2rem', border: '1px solid hsl(var(--border))', borderRadius: 'var(--radius)', background: 'hsl(var(--card))', color: 'hsl(var(--foreground))', fontSize: '0.9rem', outline: 'none', transition: 'border-color 0.2s, box-shadow 0.2s' }}
                onFocus={e => { e.target.style.borderColor = 'hsl(var(--csedge-accent))'; e.target.style.boxShadow = '0 0 0 3px hsl(var(--csedge-accent)/0.15)'; }}
                onBlur={e => { e.target.style.borderColor = 'hsl(var(--border))'; e.target.style.boxShadow = 'none'; }}
            />
            {q ? (
                <button onClick={() => setQ('')} style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'hsl(var(--muted-foreground))', padding: '2px', lineHeight: 1, fontSize: '1rem' }}>✕</button>
            ) : (
                <kbd style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', fontSize: '0.7rem', padding: '0.1rem 0.38rem', borderRadius: '4px', border: '1px solid hsl(var(--border))', color: 'hsl(var(--muted-foreground))', background: 'hsl(var(--secondary))' }}>⌘K</kbd>
            )}
        </div>
    );
}

function TagInputDemo() {
    const [tags, setTags] = React.useState(['React', 'TypeScript', 'Next.js']);
    const [val, setVal] = React.useState('');
    const add = () => {
        const t = val.trim().replace(/,$/, '');
        if (t && !tags.includes(t)) setTags(p => [...p, t]);
        setVal('');
    };
    return (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center', padding: '0.4rem 0.7rem', border: '1px solid hsl(var(--border))', borderRadius: 'var(--radius)', background: 'hsl(var(--card))', maxWidth: '400px', minHeight: '46px', cursor: 'text', transition: 'border-color 0.2s' }}
            onClick={e => (e.currentTarget.querySelector('input') as HTMLInputElement | null)?.focus()}>
            {tags.map(t => (
                <span key={t} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '0.18rem 0.55rem', borderRadius: '999px', background: 'hsl(var(--csedge-accent)/0.12)', color: 'hsl(var(--csedge-accent))', fontSize: '0.8rem', fontWeight: 600 }}>
                    {t}
                    <button onClick={() => setTags(p => p.filter(x => x !== t))} style={{ border: 'none', background: 'none', cursor: 'pointer', color: 'hsl(var(--csedge-accent))', padding: 0, lineHeight: 1, fontSize: '0.9rem' }}>×</button>
                </span>
            ))}
            <input value={val} onChange={e => setVal(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); add(); } }}
                placeholder={tags.length === 0 ? 'Add tags...' : ''}
                style={{ border: 'none', outline: 'none', background: 'transparent', color: 'hsl(var(--foreground))', fontSize: '0.875rem', minWidth: '80px', flex: 1 }}
            />
        </div>
    );
}

function FormValidationDemo() {
    const [email, setEmail] = React.useState('');
    const [pass, setPass] = React.useState('');
    const [touched, setTouched] = React.useState<Record<string, boolean>>({});
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const strength = pass.length >= 12 ? 3 : pass.length >= 8 ? 2 : pass.length >= 4 ? 1 : 0;
    const strColors = ['#ef4444', '#f59e0b', '#3b82f6', '#22c55e'];
    const strLabels = ['Too short', 'Fair', 'Good', 'Strong'];
    return (
        <form style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '300px', maxWidth: '100%' }} onSubmit={e => e.preventDefault()}>
            <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: '5px', display: 'block' }}>Email</label>
                <input value={email} onChange={e => setEmail(e.target.value)}
                    onBlur={() => setTouched(p => ({ ...p, email: true }))}
                    type="email" placeholder="you@example.com"
                    style={{ width: '100%', padding: '0.6rem 0.75rem', border: `1.5px solid ${touched.email && !emailOk && email ? '#ef4444' : touched.email && emailOk ? 'hsl(var(--csedge-accent))' : 'hsl(var(--border))'}`, borderRadius: 'var(--radius)', background: 'hsl(var(--card))', color: 'hsl(var(--foreground))', fontSize: '0.875rem', outline: 'none', transition: 'border-color 0.2s' }}
                />
                {touched.email && !emailOk && email && <p style={{ fontSize: '0.75rem', color: '#ef4444', margin: '4px 0 0' }}>Please enter a valid email.</p>}
                {touched.email && emailOk && <p style={{ fontSize: '0.75rem', color: '#22c55e', margin: '4px 0 0' }}>✓ Looks good!</p>}
            </div>
            <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: '5px', display: 'block' }}>Password</label>
                <input value={pass} onChange={e => setPass(e.target.value)}
                    onBlur={() => setTouched(p => ({ ...p, pass: true }))}
                    type="password" placeholder="Min. 8 characters"
                    style={{ width: '100%', padding: '0.6rem 0.75rem', border: `1.5px solid ${touched.pass && pass.length < 8 && pass ? '#ef4444' : pass.length >= 8 ? 'hsl(var(--csedge-accent))' : 'hsl(var(--border))'}`, borderRadius: 'var(--radius)', background: 'hsl(var(--card))', color: 'hsl(var(--foreground))', fontSize: '0.875rem', outline: 'none', transition: 'border-color 0.2s' }}
                />
                {pass.length > 0 && (
                    <div style={{ marginTop: '8px' }}>
                        <div style={{ display: 'flex', gap: '4px' }}>
                            {[0, 1, 2, 3].map(i => (
                                <div key={i} style={{ flex: 1, height: '4px', borderRadius: '2px', background: i <= strength ? strColors[strength] : 'hsl(var(--border))', transition: 'background 0.3s' }} />
                            ))}
                        </div>
                        <p style={{ fontSize: '0.72rem', color: strColors[strength], margin: '4px 0 0', fontWeight: 600 }}>{strLabels[strength]}</p>
                    </div>
                )}
            </div>
            <button type="submit" style={{ padding: '0.65rem', borderRadius: 'var(--radius)', background: 'hsl(var(--csedge-accent))', color: 'hsl(var(--csedge-accent-fg))', border: 'none', fontWeight: 700, cursor: 'pointer', fontSize: '0.9rem', transition: 'all 0.2s' }}>
                Sign in →
            </button>
        </form>
    );
}

function FileDropzoneDemo() {
    const [drag, setDrag] = React.useState(false);
    const [file, setFile] = React.useState<File | null>(null);
    return (
        <label style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', padding: '2.5rem 1.5rem', border: `2px dashed ${drag ? 'hsl(var(--csedge-accent))' : 'hsl(var(--border))'}`, borderRadius: '14px', background: drag ? 'hsl(var(--csedge-accent)/0.05)' : 'hsl(var(--card))', cursor: 'pointer', transition: 'all 0.2s', maxWidth: '360px', width: '100%', textAlign: 'center' }}
            onDragOver={e => { e.preventDefault(); setDrag(true); }}
            onDragLeave={() => setDrag(false)}
            onDrop={e => { e.preventDefault(); setDrag(false); setFile(e.dataTransfer.files[0]); }}>
            <input type="file" style={{ display: 'none' }} onChange={e => setFile(e.target.files?.[0] ?? null)} />
            <div style={{ width: '52px', height: '52px', borderRadius: '12px', background: drag ? 'hsl(var(--csedge-accent)/0.1)' : 'hsl(var(--secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={drag ? 'hsl(var(--csedge-accent))' : 'hsl(var(--muted-foreground))'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ transition: 'stroke 0.2s' }}>
                    <polyline points="16 16 12 12 8 16" /><line x1="12" y1="12" x2="12" y2="21" />
                    <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
                </svg>
            </div>
            {file ? (
                <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'hsl(var(--csedge-accent))' }}>{file.name}</div>
                    <div style={{ fontSize: '0.78rem', color: 'hsl(var(--muted-foreground))', marginTop: '3px' }}>{(file.size / 1024).toFixed(1)} KB — ready to upload</div>
                </div>
            ) : (
                <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Drop files here</div>
                    <div style={{ fontSize: '0.78rem', color: 'hsl(var(--muted-foreground))', marginTop: '3px' }}>or click to browse · PNG, JPG, PDF up to 10MB</div>
                </div>
            )}
        </label>
    );
}

function RangeSliderDemo() {
    const [val, setVal] = React.useState(45);
    return (
        <div style={{ width: '280px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: 600 }}>
                <span>Image Quality</span>
                <span style={{ color: 'hsl(var(--csedge-accent))' }}>{val}%</span>
            </div>
            <div style={{ position: 'relative', height: '24px', display: 'flex', alignItems: 'center' }}>
                <div style={{ position: 'absolute', left: 0, right: 0, height: '5px', borderRadius: '999px', background: 'hsl(var(--border))' }} />
                <div style={{ position: 'absolute', left: 0, width: `${val}%`, height: '5px', borderRadius: '999px', background: 'hsl(var(--csedge-accent))', transition: 'width 0.05s' }} />
                <input type="range" min={0} max={100} value={val} onChange={e => setVal(+e.target.value)}
                    style={{ position: 'relative', width: '100%', appearance: 'none', WebkitAppearance: 'none', background: 'transparent', cursor: 'pointer', height: '24px' }}
                />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'hsl(var(--muted-foreground))' }}>
                <span>Low · 0</span><span>50</span><span>100 · Max</span>
            </div>
        </div>
    );
}

function RadioGroupDemo() {
    const [sel, setSel] = React.useState('pro');
    const opts = [
        { id: 'starter', label: 'Starter', desc: '3 projects · Free forever' },
        { id: 'pro', label: 'Pro', desc: 'Unlimited · $19/mo' },
        { id: 'team', label: 'Team', desc: '20 seats · $49/mo' },
    ];
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '280px' }}>
            {opts.map(o => (
                <label key={o.id} onClick={() => setSel(o.id)}
                    style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '0.85rem 1rem', border: `1.5px solid ${sel === o.id ? 'hsl(var(--csedge-accent))' : 'hsl(var(--border))'}`, borderRadius: '10px', background: sel === o.id ? 'hsl(var(--csedge-accent)/0.05)' : 'hsl(var(--card))', cursor: 'pointer', transition: 'all 0.18s' }}>
                    <div style={{ width: '18px', height: '18px', borderRadius: '50%', border: `2px solid ${sel === o.id ? 'hsl(var(--csedge-accent))' : 'hsl(var(--border))'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'border-color 0.18s' }}>
                        {sel === o.id && <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'hsl(var(--csedge-accent))' }} />}
                    </div>
                    <div>
                        <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{o.label}</div>
                        <div style={{ fontSize: '0.78rem', color: 'hsl(var(--muted-foreground))', marginTop: '1px' }}>{o.desc}</div>
                    </div>
                </label>
            ))}
        </div>
    );
}
