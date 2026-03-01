import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Changelog — CSEdge Developer Platform",
    description: "All notable changes, new templates, components, and CLI updates to the CSEdge Portfolio DevKit.",
};

const changelog = [
    {
        version: "v0.4.0",
        date: "March 2026",
        tag: "Latest",
        tagColor: "#22c55e",
        changes: [
            { type: "new", text: "30+ UI Components library with live previews and copy-code snippets" },
            { type: "new", text: "Collapsible, scroll-preserving sidebar with all 20 templates categorised" },
            { type: "new", text: "Architecture & Contributing documentation pages" },
            { type: "new", text: "ComponentPreview with dark code viewer and CLI install blocks" },
            { type: "new", text: "SaaS components: PricingCard, FeatureCard, AvailableBadge, BentoCard" },
            { type: "new", text: "Layout primitives: Stack, Grid, PageHeader, SectionTitle" },
            { type: "improved", text: "Sidebar hash-link same-page smooth scroll (no full reload)" },
            { type: "improved", text: "Sidebar scroll position preserved across navigations" },
            { type: "fixed", text: "Active link highlighting now correct for hash sub-links" },
        ],
    },
    {
        version: "v0.3.0",
        date: "February 2026",
        tag: "Stable",
        tagColor: "#3b82f6",
        changes: [
            { type: "new", text: "20 production-grade portfolio templates released" },
            { type: "new", text: "Retro Cyberpunk, Holographic Glitch, Neo Brutalism templates" },
            { type: "new", text: "Template preview pages with live demo and source link" },
            { type: "new", text: "Dark/light mode toggle across all docs and template pages" },
            { type: "new", text: "⌘K global search modal across all documentation" },
            { type: "improved", text: "Template page back-button UX improved with side nav" },
            { type: "fixed", text: "Event handler server/client component hydration errors resolved" },
        ],
    },
    {
        version: "v0.2.0",
        date: "January 2026",
        tag: "Beta",
        tagColor: "#f59e0b",
        changes: [
            { type: "new", text: "CLI Reference documentation with all commands and flags" },
            { type: "new", text: "AI Integration guide for agent-first development" },
            { type: "new", text: "GlassCard, TerminalWindow, ResumeCard components" },
            { type: "new", text: "Installation guide with step-by-step setup" },
            { type: "improved", text: "Homepage hero with live terminal preview animation" },
        ],
    },
    {
        version: "v0.1.0",
        date: "December 2025",
        tag: "Initial",
        tagColor: "#8b5cf6",
        changes: [
            { type: "new", text: "Initial public release of @csedge-foundry/ui" },
            { type: "new", text: "5 starter templates: Minimal, Modern, Vibrant, Resume, Terminal" },
            { type: "new", text: "Core design token system with CSS custom properties" },
            { type: "new", text: "Button, Card, Badge, Input UI primitives" },
            { type: "new", text: "Docs site at csedge.co/docs" },
        ],
    },
];

const typeConfig: Record<string, { label: string; color: string; bg: string }> = {
    new: { label: "New", color: "#166534", bg: "#dcfce7" },
    improved: { label: "Improved", color: "#1e40af", bg: "#dbeafe" },
    fixed: { label: "Fixed", color: "#92400e", bg: "#fef3c7" },
    breaking: { label: "Breaking", color: "#991b1b", bg: "#fee2e2" },
};

export default function ChangelogPage() {
    return (
        <div style={{ maxWidth: "720px" }}>
            {/* Header */}
            <div style={{ marginBottom: "48px" }}>
                <h1 style={{ fontSize: "2.5rem", fontWeight: 800, letterSpacing: "-0.04em", marginBottom: "10px" }}>
                    Changelog
                </h1>
                <p style={{ fontSize: "1.05rem", color: "hsl(var(--muted-foreground))", lineHeight: 1.7, marginBottom: "20px" }}>
                    All notable changes to the CSEdge Portfolio DevKit — templates, components, CLI, and docs.
                </p>
                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                    <a href="https://github.com/CSEdgeOfficial" target="_blank" rel="noreferrer"
                        style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "0.4rem 1rem", borderRadius: "8px", border: "1px solid hsl(var(--border))", fontSize: "0.85rem", fontWeight: 600, color: "hsl(var(--foreground))", textDecoration: "none", background: "hsl(var(--card))", transition: "border-color 0.2s" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" /></svg>
                        View on GitHub
                    </a>
                    <Link href="/docs/contributing"
                        style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "0.4rem 1rem", borderRadius: "8px", border: "1px solid hsl(var(--border))", fontSize: "0.85rem", fontWeight: 600, color: "hsl(var(--muted-foreground))", textDecoration: "none", background: "transparent" }}>
                        Contributing Guide →
                    </Link>
                </div>
            </div>

            {/* Entries */}
            <div style={{ position: "relative" }}>
                {/* Vertical line */}
                <div style={{ position: "absolute", left: "112px", top: 0, bottom: 0, width: "1px", background: "hsl(var(--border))" }} />

                {changelog.map((entry, i) => (
                    <div key={entry.version} style={{ display: "flex", gap: "0", marginBottom: i < changelog.length - 1 ? "56px" : "0" }}>
                        {/* Left: date + version */}
                        <div style={{ width: "112px", flexShrink: 0, paddingRight: "24px", textAlign: "right" }}>
                            <div style={{ fontSize: "0.75rem", color: "hsl(var(--muted-foreground))", marginBottom: "4px", whiteSpace: "nowrap" }}>{entry.date}</div>
                            <div style={{ fontFamily: "monospace", fontSize: "0.8rem", fontWeight: 700, color: "hsl(var(--foreground))" }}>{entry.version}</div>
                        </div>

                        {/* Dot on the line */}
                        <div style={{ position: "relative", flexShrink: 0, width: "0" }}>
                            <div style={{ position: "absolute", left: "-5px", top: "4px", width: "10px", height: "10px", borderRadius: "50%", background: entry.tagColor, border: "2px solid hsl(var(--background))", boxShadow: `0 0 0 2px ${entry.tagColor}40` }} />
                        </div>

                        {/* Right: content */}
                        <div style={{ flex: 1, paddingLeft: "28px" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
                                <h2 style={{ fontSize: "1.15rem", fontWeight: 700, margin: 0 }}>{entry.version}</h2>
                                <span style={{ fontSize: "0.7rem", fontWeight: 700, padding: "0.15rem 0.6rem", borderRadius: "999px", background: `${entry.tagColor}20`, color: entry.tagColor, letterSpacing: "0.05em" }}>
                                    {entry.tag}
                                </span>
                            </div>

                            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
                                {entry.changes.map((change, j) => {
                                    const cfg = typeConfig[change.type] ?? typeConfig.new;
                                    return (
                                        <li key={j} style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "0.9rem" }}>
                                            <span style={{ fontSize: "0.65rem", fontWeight: 700, padding: "0.18rem 0.5rem", borderRadius: "4px", background: cfg.bg, color: cfg.color, whiteSpace: "nowrap", marginTop: "2px", letterSpacing: "0.04em" }}>
                                                {cfg.label}
                                            </span>
                                            <span style={{ lineHeight: 1.6, color: "hsl(var(--foreground) / 0.9)" }}>{change.text}</span>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    </div>
                ))}
            </div>

            {/* Footer CTA */}
            <div style={{ marginTop: "64px", padding: "2rem", borderRadius: "16px", border: "1px dashed hsl(var(--border))", textAlign: "center" }}>
                <p style={{ fontSize: "0.95rem", color: "hsl(var(--muted-foreground))", marginBottom: "16px" }}>
                    Have a feature request or found a bug?
                </p>
                <a href="mailto:contact@csedge.co"
                    style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "0.55rem 1.25rem", borderRadius: "8px", background: "hsl(var(--foreground))", color: "hsl(var(--background))", fontWeight: 600, fontSize: "0.875rem", textDecoration: "none" }}>
                    contact@csedge.co
                </a>
            </div>
        </div>
    );
}
