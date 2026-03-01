export default function InstallationPage() {
    return (
        <>
            <h1>Installation</h1>
            <p>
                Getting started with CSEdge <code>ui</code> is designed to be completely frictionless. No heavy initializations—just run the CLI and get coding.
            </p>

            <h2>Quick Start</h2>
            <p>Run the initialization command directly from your terminal. No prior global installs or setup required.</p>

            <pre style={{ background: 'hsl(var(--card))', padding: 'var(--space-4)', borderRadius: 'var(--radius)', border: '1px solid hsl(var(--border))', marginTop: 'var(--space-4)', marginBottom: 'var(--space-6)', overflowX: 'auto' }}>
                <code style={{ fontSize: '0.875rem' }}>npx @csedge-foundry/ui@latest my-app</code>
            </pre>

            <p>The CLI will prompt you for a few preferences (TypeScript, Eslint, Layout variants) and immediately scaffold your native portfolio.</p>

            <h2>Manual Setup into Existing Projects</h2>
            <p>
                If you prefer adding the core devkit tooling to an existing Next.js or Vite project:
            </p>
            <pre style={{ background: 'hsl(var(--card))', padding: 'var(--space-4)', borderRadius: 'var(--radius)', border: '1px solid hsl(var(--border))', marginTop: 'var(--space-4)', marginBottom: 'var(--space-6)', overflowX: 'auto' }}>
                <code style={{ fontSize: '0.875rem' }}>npm install @csedge-foundry/ui</code>
            </pre>

            <h2>Next Steps</h2>
            <p>
                Once installed, explore the <a href="/docs/cli" style={{ color: "hsl(var(--foreground))", textDecoration: "underline" }}>CLI Reference</a> to see how to inject templates, pull native UI components, or audit your architecture.
            </p>
        </>
    );
}
