"use client";
import React, { useState } from "react";
import { ComponentPreview } from "@/components/docs/component-preview";

const SH = { fontSize: '1.75rem', fontWeight: 600, marginTop: '48px', marginBottom: '24px', borderBottom: '1px solid hsl(var(--border))', paddingBottom: '10px', letterSpacing: '-0.02em' } as const;

export function AISection() {
  return (
    <>
      <h2 id="ai-components" style={SH}>AI-Aware Components</h2>
      <p style={{ color: 'hsl(var(--muted-foreground))', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '32px', maxWidth: '620px' }}>
        CSEdge&apos;s differentiator — components that expose <strong style={{ color: 'hsl(var(--foreground))' }}>structured schema</strong> instead of JSX soup.
        AI agents can read, modify, and generate these components without parsing markup.
      </p>

      {/* AIEditableCard */}
      <ComponentPreview id="aieditablecard" title="AIEditableCard"
        description="Structured content card that AI can parse, modify, and regenerate. Each field has a stable data-ai-field attribute for LLM targeting."
        cli="csedge add ui AIEditableCard"
        code={`// AI can target fields via data-ai-field attributes
// Schema: { title, subtitle, body, cta, badge }
function AIEditableCard({ schema, onEdit }) {
  const [editing, setEditing] = React.useState(null);
  const [data, setData] = React.useState(schema);
  const EditableField = ({ field, tag: Tag='span', style }) => (
    editing === field ? (
      <input autoFocus defaultValue={data[field]}
        onBlur={e => { setData(p=>({...p,[field]:e.target.value})); setEditing(null); }}
        onKeyDown={e => { if(e.key==='Enter') e.target.blur(); }}
        style={{ ...style, border:'1px dashed hsl(var(--csedge-accent))', borderRadius:'4px', outline:'none', background:'hsl(var(--csedge-accent)/0.05)', padding:'0 4px', width:'100%' }}/>
    ) : (
      <Tag data-ai-field={field} onClick={() => setEditing(field)}
        style={{ ...style, cursor:'text', borderRadius:'4px', transition:'background 0.15s' }}
        title={\`Click or send AI prompt to edit "\${field}"\`}>
        {data[field]}
      </Tag>
    )
  );
  return (
    <div data-ai-component="EditableCard" data-ai-schema={JSON.stringify(Object.keys(schema))}
      style={{ background:'hsl(var(--card))', border:'1px solid hsl(var(--csedge-accent)/0.3)', borderRadius:'16px', padding:'1.5rem', maxWidth:'380px', position:'relative' }}>
      <div style={{ position:'absolute', top:'12px', right:'12px', fontSize:'0.7rem', padding:'0.2rem 0.55rem', borderRadius:'999px', background:'hsl(var(--csedge-accent)/0.1)', color:'hsl(var(--csedge-accent))', fontWeight:600 }}>AI-Editable</div>
      <EditableField field="badge" style={{ fontSize:'0.75rem', fontWeight:700, color:'hsl(var(--csedge-accent))' }}/>
      <EditableField field="title" tag="h3" style={{ fontSize:'1.2rem', fontWeight:800, display:'block', marginTop:'0.5rem' }}/>
      <EditableField field="subtitle" style={{ fontSize:'0.875rem', color:'hsl(var(--muted-foreground))', display:'block', marginTop:'0.3rem' }}/>
      <EditableField field="body" style={{ fontSize:'0.875rem', lineHeight:1.65, display:'block', marginTop:'0.75rem', opacity:0.8 }}/>
      <button style={{ marginTop:'1.25rem', padding:'0.55rem 1.25rem', borderRadius:'8px', background:'hsl(var(--csedge-accent))', color:'hsl(var(--csedge-accent-fg))', border:'none', fontWeight:600, cursor:'pointer', fontSize:'0.875rem' }}>
        {data.cta}
      </button>
    </div>
  );
}`}>
        <AIEditableCardDemo />
      </ComponentPreview>

      {/* AIFormBuilder */}
      <ComponentPreview id="aiformbuilder" title="AIFormBuilder"
        description="JSON schema → fully rendered form. AI agents can generate or modify the schema to instantly produce forms. No JSX required."
        cli="csedge add ui AIFormBuilder"
        code={`// Input: JSON schema | Output: Rendered form
// AI modifies schema, not JSX
const schema = {
  title: "Contact Us",
  fields: [
    { id:"name", type:"text", label:"Full Name", required:true, placeholder:"John Doe" },
    { id:"email", type:"email", label:"Email", required:true, placeholder:"you@example.com" },
    { id:"role", type:"select", label:"Role", options:["Developer","Designer","PM","Other"] },
    { id:"message", type:"textarea", label:"Message", placeholder:"Tell us about your project..." },
  ],
  submit: "Send Message"
};

function AIFormBuilder({ schema }) {
  const [vals, setVals] = React.useState({});
  const set = (id, v) => setVals(p => ({...p, [id]: v}));
  return (
    <form data-ai-form data-ai-schema={JSON.stringify(schema)}
      onSubmit={e => e.preventDefault()}
      style={{ display:'flex', flexDirection:'column', gap:'14px', maxWidth:'400px' }}>
      <h3 style={{ margin:0, fontSize:'1.1rem', fontWeight:700 }}>{schema.title}</h3>
      {schema.fields.map(f => (
        <div key={f.id} data-ai-field={f.id} data-ai-type={f.type}>
          <label style={{ fontSize:'0.82rem', fontWeight:600, display:'block', marginBottom:'5px' }}>
            {f.label}{f.required && <span style={{ color:'#ef4444',marginLeft:'2px' }}>*</span>}
          </label>
          {f.type === 'textarea' ? (
            <textarea rows={3} placeholder={f.placeholder} onChange={e=>set(f.id,e.target.value)}
              style={{ width:'100%', padding:'0.6rem 0.75rem', border:'1px solid hsl(var(--border))', borderRadius:'var(--radius)', background:'hsl(var(--card))', color:'hsl(var(--foreground))', fontSize:'0.875rem', outline:'none', resize:'vertical', fontFamily:'inherit' }}/>
          ) : f.type === 'select' ? (
            <select onChange={e=>set(f.id,e.target.value)} style={{ width:'100%', padding:'0.6rem 0.75rem', border:'1px solid hsl(var(--border))', borderRadius:'var(--radius)', background:'hsl(var(--card))', color:'hsl(var(--foreground))', fontSize:'0.875rem', outline:'none' }}>
              <option value="">Select {f.label}...</option>
              {f.options.map(o=><option key={o}>{o}</option>)}
            </select>
          ) : (
            <input type={f.type} placeholder={f.placeholder} required={f.required} onChange={e=>set(f.id,e.target.value)}
              style={{ width:'100%', padding:'0.6rem 0.75rem', border:'1px solid hsl(var(--border))', borderRadius:'var(--radius)', background:'hsl(var(--card))', color:'hsl(var(--foreground))', fontSize:'0.875rem', outline:'none' }}/>
          )}
        </div>
      ))}
      <button type="submit" style={{ padding:'0.65rem', background:'hsl(var(--csedge-accent))', color:'hsl(var(--csedge-accent-fg))', border:'none', borderRadius:'var(--radius)', fontWeight:700, cursor:'pointer' }}>
        {schema.submit}
      </button>
    </form>
  );
}`}>
        <AIFormBuilderDemo />
      </ComponentPreview>

      {/* AISafeZone */}
      <ComponentPreview id="aisafezone" title="AISafeZone"
        description="A semantic boundary wrapper that marks content as AI-readable or AI-protected. Uses data attributes as structured signals for LLM tools."
        code={`// AISafeZone: marks components for AI context
// data-ai-editable: true/false  
// data-ai-context: human-readable description
// data-ai-schema: JSON schema of contents
function AISafeZone({ context, editable=true, schema, label, children }) {
  return (
    <div data-ai-safe-zone
      data-ai-editable={editable}
      data-ai-context={context}
      data-ai-schema={schema ? JSON.stringify(schema) : undefined}
      style={{ position:'relative' }}>
      {/* Visual AI indicator */}
      <div style={{ position:'absolute', top:'-12px', right:'8px', zIndex:10,
        display:'flex', alignItems:'center', gap:'4px',
        padding:'0.18rem 0.55rem', borderRadius:'999px',
        background: editable?'hsl(var(--csedge-accent)/0.1)':'hsl(var(--secondary))',
        border:\`1px solid \${editable?'hsl(var(--csedge-accent)/0.25)':'hsl(var(--border))'}
        \`, fontSize:'0.65rem', fontWeight:700,
        color: editable?'hsl(var(--csedge-accent))':'hsl(var(--muted-foreground))' }}>
        <svg width="8" height="8" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg>
        {editable ? 'AI-Editable' : 'AI-ReadOnly'}
        {label && \` · \${label}\`}
      </div>
      <div style={{ border:\`1.5px dashed \${editable?'hsl(var(--csedge-accent)/0.35)':'hsl(var(--border))'}\`,
        borderRadius:'12px', padding:'1.5rem', paddingTop:'1.75rem',
        background: editable?'hsl(var(--csedge-accent)/0.02)':'transparent', transition:'all 0.2s' }}>
        {children}
      </div>
    </div>
  );
}`}>
        <AISafeZoneDemo />
      </ComponentPreview>

      {/* Schema-Driven Section */}
      <ComponentPreview id="schemarenderer" title="SchemaRenderer"
        description="Config-object → page section. AI agents write JSON, CSEdge renders the UI. The foundation for AI-generated landing pages."
        code={`// AI writes this object. CSEdge renders it.
const pageSection = {
  type: "feature-grid",
  heading: "Everything you need",
  subheading: "Built for developers, designed for scale.",
  columns: 3,
  items: [
    { icon: "⚡", title: "Instant Setup", body: "Copy, paste, ship. No config." },
    { icon: "🎨", title: "Fully Themed", body: "One CSS variable changes everything." },
    { icon: "🤖", title: "AI-Native", body: "Structured data, not markup." },
    { icon: "🔒", title: "Type-Safe", body: "Full TypeScript support out of box." },
    { icon: "📱", title: "Responsive", body: "Works on every screen size." },
    { icon: "♿", title: "Accessible", body: "ARIA roles and keyboard nav." },
  ]
};

function SchemaRenderer({ section }) {
  if (section.type === 'feature-grid') {
    return (
      <section data-ai-section data-ai-type={section.type}>
        <h2>{section.heading}</h2>
        <p>{section.subheading}</p>
        <div style={{ display:'grid', gridTemplateColumns:\`repeat(\${section.columns},1fr)\`, gap:'16px' }}>
          {section.items.map((item,i) => (
            <div key={i} data-ai-item={i} style={{ padding:'1.25rem', border:'1px solid hsl(var(--border))', borderRadius:'12px' }}>
              <span>{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
      </section>
    );
  }
  return null;
}`}>
        <SchemaRendererDemo />
      </ComponentPreview>
    </>
  );
}

/* ── Demo Components ── */

function AIEditableCardDemo() {
  const schema = {
    badge: 'New Feature',
    title: 'Click any field to edit',
    subtitle: 'AI agents target fields via data-ai-field attributes',
    body: 'This card exposes structured schema so LLMs can modify specific fields without parsing JSX. Try clicking the title or body text above.',
    cta: 'Try it →',
  };
  const [editingField, setEditingField] = useState<string | null>(null);
  const [data, setData] = useState(schema);

  const Field = ({ field, tag = 'span', style }: { field: keyof typeof schema; tag?: string; style?: React.CSSProperties }) => {
    const Tag = tag as React.ElementType;
    return editingField === field ? (
      <input autoFocus defaultValue={data[field]}
        onBlur={e => { setData(p => ({ ...p, [field]: e.target.value })); setEditingField(null); }}
        onKeyDown={e => { if (e.key === 'Enter') (e.target as HTMLInputElement).blur(); }}
        style={{ ...style, border: '1px dashed hsl(var(--csedge-accent))', borderRadius: '4px', outline: 'none', background: 'hsl(var(--csedge-accent)/0.05)', padding: '0 4px', width: '100%', fontFamily: 'inherit' }}
      />
    ) : (
      <Tag data-ai-field={field} onClick={() => setEditingField(field)}
        style={{ ...style, cursor: 'text', borderRadius: '4px', transition: 'background 0.15s', display: tag === 'span' ? 'inline' : 'block' }}
        onMouseEnter={(e: React.MouseEvent<HTMLElement>) => ((e.currentTarget as HTMLElement).style.background = 'hsl(var(--csedge-accent)/0.06)')}
        onMouseLeave={(e: React.MouseEvent<HTMLElement>) => ((e.currentTarget as HTMLElement).style.background = 'transparent')}
        title={`Click to edit "${field}"`}>
        {data[field]}
      </Tag>
    );
  };

  return (
    <div data-ai-component="EditableCard" style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--csedge-accent)/0.3)', borderRadius: '16px', padding: '1.5rem', maxWidth: '380px', position: 'relative' }}>
      <div style={{ position: 'absolute', top: '12px', right: '12px', fontSize: '0.7rem', padding: '0.18rem 0.5rem', borderRadius: '999px', background: 'hsl(var(--csedge-accent)/0.1)', color: 'hsl(var(--csedge-accent))', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
        <svg width="7" height="7" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10" /></svg>
        AI-Editable
      </div>
      <Field field="badge" style={{ fontSize: '0.75rem', fontWeight: 700, color: 'hsl(var(--csedge-accent))' }} />
      <Field field="title" tag="h3" style={{ fontSize: '1.15rem', fontWeight: 800, marginTop: '0.5rem', marginBottom: '0.2rem' }} />
      <Field field="subtitle" style={{ fontSize: '0.82rem', color: 'hsl(var(--muted-foreground))', marginBottom: '0.6rem' }} />
      <Field field="body" style={{ fontSize: '0.85rem', lineHeight: 1.65, opacity: 0.85 }} />
      <div style={{ marginTop: '0.5rem', fontSize: '0.72rem', color: 'hsl(var(--muted-foreground))', fontStyle: 'italic' }}>↑ Click any text above to edit</div>
      <button style={{ marginTop: '1.1rem', padding: '0.55rem 1.25rem', borderRadius: '8px', background: 'hsl(var(--csedge-accent))', color: 'hsl(var(--csedge-accent-fg))', border: 'none', fontWeight: 600, cursor: 'pointer', fontSize: '0.875rem' }}>{data.cta}</button>
    </div>
  );
}

function AIFormBuilderDemo() {
  const [schema] = useState({
    title: 'Contact Us',
    fields: [
      { id: 'name', type: 'text', label: 'Full Name', required: true, placeholder: 'John Doe' },
      { id: 'email', type: 'email', label: 'Email', required: true, placeholder: 'you@example.com' },
      { id: 'role', type: 'select', label: 'Role', options: ['Developer', 'Designer', 'PM', 'Founder', 'Other'] },
      { id: 'message', type: 'textarea', label: 'Message', placeholder: 'Tell us what you\'re building...' },
    ],
    submit: 'Send Message',
  });
  const inputStyle: React.CSSProperties = { width: '100%', padding: '0.6rem 0.75rem', border: '1px solid hsl(var(--border))', borderRadius: 'var(--radius)', background: 'hsl(var(--card))', color: 'hsl(var(--foreground))', fontSize: '0.875rem', outline: 'none', transition: 'border-color 0.2s', boxSizing: 'border-box' };
  return (
    <div style={{ position: 'relative' }}>
      <div style={{ position: 'absolute', top: '-12px', left: '12px', fontSize: '0.65rem', fontWeight: 700, padding: '0.18rem 0.55rem', borderRadius: '999px', background: 'hsl(var(--csedge-accent)/0.1)', color: 'hsl(var(--csedge-accent))', border: '1px solid hsl(var(--csedge-accent)/0.25)', zIndex: 10 }}>
        Generated from JSON schema
      </div>
      <form data-ai-form onSubmit={e => e.preventDefault()}
        style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '360px', border: '1.5px dashed hsl(var(--csedge-accent)/0.3)', borderRadius: '12px', padding: '1.5rem 1.25rem', paddingTop: '1.75rem', background: 'hsl(var(--csedge-accent)/0.02)' }}>
        <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '4px' }}>{schema.title}</div>
        {schema.fields.map(f => (
          <div key={f.id} data-ai-field={f.id} data-ai-type={f.type}>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, display: 'block', marginBottom: '5px' }}>
              {f.label}{f.required && <span style={{ color: '#ef4444', marginLeft: '2px' }}>*</span>}
            </label>
            {f.type === 'textarea' ? (
              <textarea rows={2} placeholder={f.placeholder} style={{ ...inputStyle, resize: 'vertical', fontFamily: 'inherit' }} />
            ) : f.type === 'select' ? (
              <select style={inputStyle}>
                <option value="">Select {f.label}...</option>
                {f.options?.map(o => <option key={o}>{o}</option>)}
              </select>
            ) : (
              <input type={f.type} placeholder={f.placeholder} required={f.required} style={inputStyle}
                onFocus={e => (e.target.style.borderColor = 'hsl(var(--csedge-accent))')}
                onBlur={e => (e.target.style.borderColor = 'hsl(var(--border))')} />
            )}
          </div>
        ))}
        <button type="submit" style={{ padding: '0.65rem', background: 'hsl(var(--csedge-accent))', color: 'hsl(var(--csedge-accent-fg))', border: 'none', borderRadius: 'var(--radius)', fontWeight: 700, cursor: 'pointer', marginTop: '4px' }}>
          {schema.submit}
        </button>
      </form>
    </div>
  );
}

function AISafeZoneDemo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '500px' }}>
      {/* Editable zone */}
      <div style={{ position: 'relative' }}>
        <div style={{ position: 'absolute', top: '-11px', right: '10px', zIndex: 10, display: 'flex', alignItems: 'center', gap: '4px', padding: '0.18rem 0.55rem', borderRadius: '999px', background: 'hsl(var(--csedge-accent)/0.1)', border: '1px solid hsl(var(--csedge-accent)/0.25)', fontSize: '0.65rem', fontWeight: 700, color: 'hsl(var(--csedge-accent))' }}>
          <svg width="7" height="7" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10" /></svg>
          AI-Editable · hero
        </div>
        <div data-ai-safe-zone data-ai-editable="true" data-ai-context="hero section" style={{ border: '1.5px dashed hsl(var(--csedge-accent)/0.35)', borderRadius: '12px', padding: '1.25rem', background: 'hsl(var(--csedge-accent)/0.02)' }}>
          <div style={{ fontWeight: 800, fontSize: '1.1rem' }}>Hero Section</div>
          <div style={{ color: 'hsl(var(--muted-foreground))', fontSize: '0.875rem', marginTop: '4px' }}>AI can rewrite this content via schema.</div>
          <div style={{ marginTop: '8px', display: 'flex', gap: '8px' }}>
            <button style={{ padding: '0.4rem 1rem', borderRadius: '6px', background: 'hsl(var(--csedge-accent))', color: 'hsl(var(--csedge-accent-fg))', border: 'none', fontWeight: 600, cursor: 'pointer', fontSize: '0.8rem' }}>Get Started</button>
          </div>
        </div>
      </div>
      {/* Read-only zone */}
      <div style={{ position: 'relative' }}>
        <div style={{ position: 'absolute', top: '-11px', right: '10px', zIndex: 10, display: 'flex', alignItems: 'center', gap: '4px', padding: '0.18rem 0.55rem', borderRadius: '999px', background: 'hsl(var(--secondary))', border: '1px solid hsl(var(--border))', fontSize: '0.65rem', fontWeight: 700, color: 'hsl(var(--muted-foreground))' }}>
          <svg width="7" height="7" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10" /></svg>
          AI-ReadOnly · legal
        </div>
        <div data-ai-safe-zone data-ai-editable="false" data-ai-context="legal footer — do not modify" style={{ border: '1.5px dashed hsl(var(--border))', borderRadius: '12px', padding: '1.25rem' }}>
          <div style={{ fontSize: '0.8rem', color: 'hsl(var(--muted-foreground))', lineHeight: 1.6 }}>
            © 2025 CSEdge. All rights reserved. This component is marked as <code>data-ai-editable=&quot;false&quot;</code> — AI tools will skip modifications in this zone.
          </div>
        </div>
      </div>
    </div>
  );
}

function SchemaRendererDemo() {
  const [section] = useState({
    type: 'feature-grid',
    heading: 'Everything you need',
    subheading: 'AI wrote this JSON. CSEdge rendered it.',
    columns: 3,
    items: [
      { icon: '⚡', title: 'Instant Setup', body: 'Copy, paste, ship. No config needed.' },
      { icon: '🎨', title: 'Fully Themed', body: 'One CSS variable changes everything.' },
      { icon: '🤖', title: 'AI-Native', body: 'JSON schema, not JSX soup.' },
      { icon: '🔒', title: 'Type-Safe', body: 'Full TypeScript out of the box.' },
      { icon: '📱', title: 'Responsive', body: 'Works on every screen size.' },
      { icon: '♿', title: 'Accessible', body: 'ARIA roles + keyboard nav.' },
    ],
  });
  return (
    <div style={{ position: 'relative' }}>
      <div style={{ position: 'absolute', top: '-12px', left: '12px', fontSize: '0.65rem', fontWeight: 700, padding: '0.18rem 0.55rem', borderRadius: '999px', background: 'hsl(var(--csedge-accent)/0.1)', color: 'hsl(var(--csedge-accent))', border: '1px solid hsl(var(--csedge-accent)/0.25)', zIndex: 10 }}>
        Rendered from <code style={{ fontFamily: 'monospace', fontSize: '0.65rem' }}>type: &quot;{section.type}&quot;</code>
      </div>
      <section data-ai-section data-ai-type={section.type} style={{ border: '1.5px dashed hsl(var(--csedge-accent)/0.3)', borderRadius: '12px', padding: '1.5rem 1.25rem', paddingTop: '1.75rem', background: 'hsl(var(--csedge-accent)/0.02)' }}>
        <div style={{ marginBottom: '1.25rem' }}>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 800, margin: '0 0 0.3rem', letterSpacing: '-0.02em' }}>{section.heading}</h3>
          <p style={{ color: 'hsl(var(--muted-foreground))', fontSize: '0.875rem', margin: 0 }}>{section.subheading}</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${section.columns}, 1fr)`, gap: '12px' }}>
          {section.items.map((item, i) => (
            <div key={i} data-ai-item={i} style={{ padding: '1rem', border: '1px solid hsl(var(--border))', borderRadius: '10px', background: 'hsl(var(--card))', transition: 'border-color 0.2s' }}
              onMouseEnter={(e: React.MouseEvent<HTMLDivElement>) => (e.currentTarget.style.borderColor = 'hsl(var(--csedge-accent)/0.5)')}
              onMouseLeave={(e: React.MouseEvent<HTMLDivElement>) => (e.currentTarget.style.borderColor = 'hsl(var(--border))')}>
              <div style={{ fontSize: '1.2rem', marginBottom: '6px' }}>{item.icon}</div>
              <div style={{ fontWeight: 700, fontSize: '0.85rem', marginBottom: '3px' }}>{item.title}</div>
              <div style={{ fontSize: '0.78rem', color: 'hsl(var(--muted-foreground))', lineHeight: 1.45 }}>{item.body}</div>
            </div>
          ))}

        </div>
      </section>
    </div>
  );
}
