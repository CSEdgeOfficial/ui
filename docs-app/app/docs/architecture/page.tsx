export default function ArchitecturePage() {
    const codeStyle = {
        background: 'hsl(var(--card))',
        padding: 'var(--space-4)',
        borderRadius: 'var(--radius)',
        border: '1px solid hsl(var(--border))',
        marginTop: 'var(--space-4)',
        marginBottom: 'var(--space-6)',
        overflowX: 'auto' as const,
    };
    const codeInner = { fontSize: '0.875rem', lineHeight: 1.7 };

    return (
        <>
            <h1>Architecture</h1>
            <p>
                The CSEdge Portfolio DevKit is built around a <strong>zero-abstraction, native-first</strong> philosophy. Every design decision is intentional and tuned for developer velocity, AI compatibility, and long-term maintainability.
            </p>

            <h2>Core Layers</h2>
            <p>The platform is structured into four independent layers that compose seamlessly:</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', margin: '1.5rem 0' }}>
                {[
                    { num: '01', title: 'Design Tokens', desc: 'CSS custom properties in globals.css define the entire visual language — spacing, radii, colors, and typography scales.' },
                    { num: '02', title: 'UI Primitives', desc: 'Atomic components (Button, Card, Badge) are pure HTML+CSS with no runtime dependencies.' },
                    { num: '03', title: 'Template Engine', desc: 'Templates are TypeScript functions that render complete HTML strings — zero framework lock-in.' },
                    { num: '04', title: 'CLI Tooling', desc: 'The csedge CLI orchestrates scaffolding, component injection, and template selection from a terminal.' },
                ].map(item => (
                    <div key={item.num} style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 'var(--radius)', padding: '1.25rem' }}>
                        <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'hsl(var(--muted-foreground))', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>{item.num}</div>
                        <div style={{ fontWeight: 600, marginBottom: '0.4rem' }}>{item.title}</div>
                        <p style={{ fontSize: '0.875rem', margin: 0 }}>{item.desc}</p>
                    </div>
                ))}
            </div>

            <h2>Directory Structure</h2>
            <p>A typical scaffolded project looks like this:</p>
            <pre style={codeStyle}>
                <code style={codeInner}>{`my-portfolio/
├── app/
│   ├── layout.tsx         # Root layout with theme/font providers
│   ├── page.tsx           # Landing page
│   └── docs/              # Optional docs if using the full platform
├── components/
│   ├── ui/                # Primitive components (Button, Card, Badge…)
│   └── sections/          # Page-level sections (Hero, About, Projects…)
├── styles/
│   ├── globals.css        # Design tokens & CSS reset
│   └── csedge-ui.css      # Auto-generated from \`csedge add ui all\`
├── templates/             # HTML-string template generators
├── bin/
│   └── csedge.mjs         # CLI entry point
└── csedge.json            # Configuration (theme, output paths, TS flag)`}
                </code>
            </pre>

            <h2>Template Engine</h2>
            <p>
                Templates in this devkit are <strong>pure TypeScript functions</strong> that receive structured data and return complete HTML strings. This means:
            </p>
            <ul style={{ paddingLeft: '1.5rem', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                <li>Templates are framework-agnostic — they run in Node.js, Edge runtime, or any JS environment</li>
                <li>No virtual DOM, no hydration costs, no client-side JavaScript required for rendering</li>
                <li>AI agents can reason about the full output because it&apos;s plain HTML</li>
                <li>CSS is co-located with the template as an embedded <code>&lt;style&gt;</code> block</li>
            </ul>
            <pre style={codeStyle}>
                <code style={codeInner}>{`// templates/minimal.ts
export const minimalTemplate = (
  name: string,
  about: string,
  projects: Project[],
  theme: ThemeConfig
): string => {
  return \`<!DOCTYPE html>
  <html lang="en">
    <head>
      <style>/* scoped CSS */</style>
    </head>
    <body><!-- semantic HTML --></body>
  </html>\`;
};`}
                </code>
            </pre>

            <h2>CSS Variable System</h2>
            <p>
                All theming is powered by a single set of CSS custom properties. Dark/light mode is handled by toggling a <code>data-theme</code> attribute on the <code>&lt;html&gt;</code> element — no JavaScript class toggling required.
            </p>
            <pre style={codeStyle}>
                <code style={codeInner}>{`:root {
  --background: 0 0% 100%;
  --foreground: 222 84% 5%;
  --card: 0 0% 98%;
  --primary: 222 84% 5%;
  --secondary: 210 40% 96%;
  --muted-foreground: 215 16% 47%;
  --border: 214 32% 91%;
  --radius: 0.5rem;
}

[data-theme="dark"] {
  --background: 222 84% 5%;
  --foreground: 210 40% 98%;
  /* ... inverted values */
}`}
                </code>
            </pre>

            <h2>Design Principles</h2>
            <ul style={{ paddingLeft: '1.5rem', lineHeight: 2, marginBottom: '1.5rem' }}>
                <li><strong>Zero Runtime Dependencies</strong> — No lodash, no moment, no class-variance-authority</li>
                <li><strong>Semantic HTML First</strong> — Every element is meaningful to screen readers and crawlers</li>
                <li><strong>CSS Modules Isolation</strong> — No global class conflicts, ever</li>
                <li><strong>TypeScript Native</strong> — Full type safety from the template data layer to the CLI flags</li>
                <li><strong>AI-Compatible ASTs</strong> — Minimal nesting depth for LLM context efficiency</li>
            </ul>

            <p>
                Ready to dive into templates? Check out the <a href="/templates" style={{ color: 'hsl(var(--foreground))', textDecoration: 'underline' }}>Template Gallery</a> or explore <a href="/docs/ai-integration" style={{ color: 'hsl(var(--foreground))', textDecoration: 'underline' }}>AI Integration</a> for agent workflows.
            </p>
        </>
    );
}
