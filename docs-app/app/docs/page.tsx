export default function DocsPage() {
    return (
        <>
            <h1>Introduction</h1>
            <p>
                Welcome to the CSEdge Foundry Developer Platform. This is the official documentation for building AI-first, scalable, and beautifully handcrafted web portfolios.
            </p>

            <h2>Why Native UI?</h2>
            <p>
                Most documentation sites rely heavily on opinionated CSS frameworks like Tailwind CSS, or massive un-tree-shakable component libraries. We believe developers shouldn&apos;t be locked into these for a portfolio—where visual originality is paramount.
            </p>
            <p>
                By relying purely on modular CSS variables and native primitives, we eliminate abstraction overhead. The result: absolute predictability, zero styling conflicts, and an architecture that AI coding agents map flawlessly.
            </p>

            <h2>Core Principles</h2>
            <p>This devkit adheres to three strict architectural constraints:</p>
            <ul>
                <li style={{ marginBottom: "8px", color: "hsl(var(--foreground)/0.8)" }}><strong>Zero External UI Libraries:</strong> We provide the primitives (Buttons, Grids, Navs), built natively from scratch.</li>
                <li style={{ marginBottom: "8px", color: "hsl(var(--foreground)/0.8)" }}><strong>Maximum Semantic SEO:</strong> Pre-configured structured metadata and optimized OpenGraph outputs.</li>
                <li style={{ marginBottom: "8px", color: "hsl(var(--foreground)/0.8)" }}><strong>AI Readiness:</strong> Embedded <code>.ai</code> hints guaranteeing agents know exactly how to alter or fork your code safely.</li>
            </ul>
        </>
    );
}
