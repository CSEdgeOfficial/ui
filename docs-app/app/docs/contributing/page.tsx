export default function ContributingPage() {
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
            <h1>Contributing</h1>
            <p>
                We welcome contributions of all kinds — bug fixes, new templates, UI components, documentation improvements, and CLI enhancements. This guide walks you through everything you need to get started.
            </p>

            <h2>Getting the Repository</h2>
            <pre style={codeStyle}>
                <code style={codeInner}>{`# Clone the repo
git clone https://github.com/CSEdgeOfficial/ui.git
cd ui

# Install dependencies
npm install

# Start the docs app dev server
cd docs-app && npm run dev`}
                </code>
            </pre>

            <h2>Project Layout</h2>
            <p>The monorepo is organized as follows:</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', margin: '1rem 0 1.5rem' }}>
                {[
                    { path: 'templates/', desc: 'TypeScript template generator functions. Each file exports one named template function.' },
                    { path: 'bin/csedge.mjs', desc: 'The full CLI tool. Add new commands, UI components, or template aliases here.' },
                    { path: 'docs-app/', desc: 'Next.js documentation site. Add new doc pages under app/docs/<slug>/page.tsx.' },
                    { path: 'docs-app/components/', desc: 'Reusable UI primitives and documentation components used across the docs site.' },
                ].map(item => (
                    <div key={item.path} style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 'var(--radius)', padding: '1rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                        <code style={{ fontFamily: 'monospace', fontSize: '0.875rem', whiteSpace: 'nowrap', background: 'hsl(var(--secondary))', padding: '0.2rem 0.5rem', borderRadius: '4px', flexShrink: 0 }}>{item.path}</code>
                        <span style={{ fontSize: '0.9rem', color: 'hsl(var(--muted-foreground))' }}>{item.desc}</span>
                    </div>
                ))}
            </div>

            <h2>Adding a New Template</h2>
            <p>Templates are TypeScript functions in the <code>templates/</code> directory. Follow these steps:</p>
            <ol style={{ paddingLeft: '1.5rem', lineHeight: 2, marginBottom: '1rem' }}>
                <li>Create <code>templates/my-template.ts</code> exporting a function with the standard signature</li>
                <li>Register it in <code>bin/csedge.mjs</code> inside the <code>TEMPLATES</code> object</li>
                <li>Add its metadata to <code>docs-app/app/templates/data.ts</code></li>
                <li>Test with <code>node bin/csedge.mjs add template my-template</code></li>
            </ol>
            <pre style={codeStyle}>
                <code style={codeInner}>{`// templates/my-template.ts
export const myTemplate = (
  name: string,
  about: string,
  projects: Project[],
  theme: ThemeConfig
): string => {
  return \`<!DOCTYPE html>
<html lang="en">
<head>
  <title>\${name}</title>
  <style>/* your CSS here */</style>
</head>
<body>
  <!-- your HTML here -->
</body>
</html>\`;
};`}
                </code>
            </pre>

            <h2>Adding a UI Component</h2>
            <p>UI components are registered in two places:</p>
            <ol style={{ paddingLeft: '1.5rem', lineHeight: 2, marginBottom: '1rem' }}>
                <li>Add the component name to the <code>UI_COMPONENT_NAMES</code> array in <code>bin/csedge.mjs</code></li>
                <li>Add its React source string to the <code>components</code> object in <code>addUi()</code></li>
                <li>Add a <code>ComponentPreview</code> block in <code>docs-app/app/docs/components/page.tsx</code></li>
                <li>Add it to the <code>componentsCategories</code> in <code>docs-app/components/docs/sidebar.tsx</code></li>
            </ol>

            <h2>Commit Conventions</h2>
            <p>We use conventional commits for automated changelog generation:</p>
            <pre style={codeStyle}>
                <code style={codeInner}>{`feat: add holographic glitch template
fix: correct sidebar scroll reset on navigation
docs: update architecture page with CSS token examples
chore: bump Next.js to 15.2.0`}
                </code>
            </pre>

            <h2>Pull Request Checklist</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', margin: '1rem 0 1.5rem' }}>
                {[
                    'New templates export the standard function signature',
                    'UI components are registered in the CLI and the docs page',
                    'No new external npm dependencies introduced',
                    'TypeScript compiles without errors (npm run build)',
                    'Doc page added or updated for any new feature',
                ].map((item, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', padding: '0.6rem 0' }}>
                        <span style={{ width: '20px', height: '20px', borderRadius: '50%', border: '2px solid hsl(var(--border))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', flexShrink: 0, marginTop: '1px' }}>✓</span>
                        <span style={{ fontSize: '0.9rem' }}>{item}</span>
                    </div>
                ))}
            </div>

            <h2>Community</h2>
            <p>
                Questions or ideas? Open a <a href="https://github.com/CSEdgeOfficial/ui/issues" target="_blank" rel="noopener noreferrer" style={{ color: 'hsl(var(--foreground))', textDecoration: 'underline' }}>GitHub Issue</a> or reach us at{' '}
                <a href="mailto:contact@csedge.co" style={{ color: 'hsl(var(--foreground))', textDecoration: 'underline' }}>contact@csedge.co</a>.
                We review PRs weekly and aim to merge clean contributions within 5 business days.
            </p>
        </>
    );
}
