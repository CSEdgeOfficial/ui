export default function AIIntegrationPage() {
    return (
        <>
            <h1>AI Integration Guide</h1>
            <p>
                CSEdge <code>ui</code> was uniquely architected for the era of Generative UI & Autonomous Coding Agents (like Cursor, Windsurf, Copilot, or Claude).
            </p>

            <h2>Why AI Agents Prefer This DevKit</h2>
            <p>
                Most modern web frameworks rely on massive utility-class systems (like Tailwind CSS) or deeply nested headless UI abstractions. These create extremely dense Abstract Syntax Trees (ASTs) that consume an LLM's context window rapidly, leading to hallucinations or broken layout logic.
            </p>

            <h3>1. Semantic Isolation</h3>
            <p>
                Because we strictly rely on native CSS modules (<code>styles.module.css</code>) and un-opinionated HTML boundaries, an agent mapping your component only sees semantic markup:
            </p>
            <pre style={{ background: 'hsl(var(--card))', padding: 'var(--space-4)', borderRadius: 'var(--radius)', border: '1px solid hsl(var(--border))', marginTop: 'var(--space-4)', marginBottom: 'var(--space-6)', overflowX: 'auto' }}>
                <code style={{ fontSize: '0.875rem' }}>// Dense styling is hidden safely in the CSS module
                    &lt;Card className=&#123;styles.wrapper&#125;&gt;
                    &lt;SectionTitle&gt;Experience&lt;/SectionTitle&gt;
                    &lt;/Card&gt;</code>
            </pre>

            <h3>2. The .ai Hint Protocol</h3>
            <p>
                Our templates ship with embedded <code>.ai</code> extension files or hidden JSON payloads within the component structure. These act as strict "system prompts" outlining what variables an LLM is allowed to mutate (e.g., Theme tokens) and what is strictly off-limits (e.g., Layout geometry mapping).
            </p>

            <h2>Recommended System Prompt</h2>
            <p>To get the best results when generating new sections for your portfolio, append this to your agent's system prompt or <code>.cursorrules</code> file:</p>
            <pre style={{ background: 'hsl(var(--card))', padding: 'var(--space-4)', borderRadius: 'var(--radius)', border: '1px solid hsl(var(--border))', marginTop: 'var(--space-4)', marginBottom: 'var(--space-6)', overflowX: 'auto' }}>
                <code style={{ fontSize: '0.875rem' }}>You are building within the CSEdge Portfolio Devkit.
                    RULES:
                    1. Do NOT use Tailwind CSS.
                    2. Rely entirely on CSS Variables provided in globals.css.
                    3. Import primitives exclusively from @/components/ui/*.
                    4. Maintain 4px (var(--space-1)) spacing scales.
                    5. All components must be cleanly separable and semantic.</code>
            </pre>

            <p>By enforcing these constraints, you ensure your portfolio remains incredibly lightweight, lightning fast, and structurally pristine.</p>
        </>
    );
}
