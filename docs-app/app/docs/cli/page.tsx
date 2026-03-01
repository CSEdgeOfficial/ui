export default function CLIPage() {
    return (
        <>
            <h1>CLI Reference</h1>
            <p>
                The CSEdge CLI is the primary mechanism for extending your portfolio. It manages templates, UI primitive injection, and system health checks.
            </p>

            <h2>Commands</h2>

            <h3 style={{ marginTop: "32px" }}><code>init</code></h3>
            <p>Initializes the base architecture in an empty directory. Setting up the layout system and configuration layer.</p>
            <pre style={{ background: 'hsl(var(--card))', padding: 'var(--space-4)', borderRadius: 'var(--radius)', border: '1px solid hsl(var(--border))', marginTop: 'var(--space-4)', marginBottom: 'var(--space-6)', overflowX: 'auto' }}>
                <code style={{ fontSize: '0.875rem' }}>npx @csedge-foundry/ui@latest init</code>
            </pre>

            <h3 style={{ marginTop: "32px" }}><code>add template [name]</code></h3>
            <p>Injects a full page layout or application template directly into your source code. You own the code completely.</p>
            <pre style={{ background: 'hsl(var(--card))', padding: 'var(--space-4)', borderRadius: 'var(--radius)', border: '1px solid hsl(var(--border))', marginTop: 'var(--space-4)', marginBottom: 'var(--space-6)', overflowX: 'auto' }}>
                <code style={{ fontSize: '0.875rem' }}>npx @csedge-foundry/ui@latest add template minimal</code>
            </pre>

            <h3 style={{ marginTop: "32px" }}><code>add ui [name]</code></h3>
            <p>Pulls native, styling-independent UI primitives (e.g., Grid, Button, Accordion) into your local components folder.</p>
            <pre style={{ background: 'hsl(var(--card))', padding: 'var(--space-4)', borderRadius: 'var(--radius)', border: '1px solid hsl(var(--border))', marginTop: 'var(--space-4)', marginBottom: 'var(--space-6)', overflowX: 'auto' }}>
                <code style={{ fontSize: '0.875rem' }}>npx @csedge-foundry/ui@latest add ui button</code>
            </pre>

            <h3 style={{ marginTop: "32px" }}><code>doctor</code></h3>
            <p>Audits your current project structurally to verify it aligns with the devkit required specifications, pointing out divergent constraints.</p>
            <pre style={{ background: 'hsl(var(--card))', padding: 'var(--space-4)', borderRadius: 'var(--radius)', border: '1px solid hsl(var(--border))', marginTop: 'var(--space-4)', marginBottom: 'var(--space-6)', overflowX: 'auto' }}>
                <code style={{ fontSize: '0.875rem' }}>npx @csedge-foundry/ui@latest doctor</code>
            </pre>
        </>
    );
}
