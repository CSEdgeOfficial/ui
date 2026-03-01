"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "../../app/docs/layout.module.css";

const componentCount = {
    "Buttons & Actions": 5,
    "Inputs & Controls": 6,
    "Overlays & Dialogs": 6,
    "Navigation": 5,
    "Layout & Structure": 7,
    "Data Display": 6,
    "Feedback & Status": 5,
    "Forms & Validation": 6,
    "Dashboard & App": 6,
    "Marketing & Landing": 7,
    "AI Components": 4,
};



const quickLinks = [
    { label: "Getting Started", href: "/docs" },
    { label: "CLI Reference", href: "/docs/cli" },
    { label: "All Components", href: "/docs/components" },
    { label: "Templates", href: "/templates" },
    { label: "Changelog", href: "/docs/changelog" },
];

const resources = [
    { label: "GitHub", href: "https://github.com/CSEdgeOfficial", external: true },
    { label: "contact@csedge.co", href: "mailto:contact@csedge.co", external: true },
    { label: "Contributing", href: "/docs/contributing" },
];

export function RightSidebar() {
    const pathname = usePathname();
    const isComponents = pathname.includes("/docs/components");

    return (
        <aside className={styles.rightSidebar}>
            {/* On this page — static for now */}
            <div style={{ marginBottom: "28px" }}>
                <div className={styles.tocTitle}>On this page</div>
                <ul className={styles.tocList}>
                    <li><Link href="#" className={styles.tocLink}>Overview</Link></li>
                    <li><Link href="#" className={styles.tocLink}>Quick Start</Link></li>
                    <li><Link href="#" className={styles.tocLink}>Requirements</Link></li>
                </ul>
            </div>

            {/* Component stats — shown on /docs/components */}
            {isComponents && (
                <div style={{ marginBottom: "28px" }}>
                    <div className={styles.tocTitle} style={{ marginBottom: "12px" }}>Components</div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                        {Object.entries(componentCount).map(([cat, count]) => (
                            <div key={cat} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                <span style={{ fontSize: "0.78rem", color: "hsl(var(--muted-foreground))" }}>{cat}</span>
                                <span style={{ fontSize: "0.72rem", fontWeight: 700, padding: "0.1rem 0.45rem", borderRadius: "999px", background: "hsl(var(--secondary))", color: "hsl(var(--foreground))" }}>
                                    {count}
                                </span>
                            </div>
                        ))}
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid hsl(var(--border))", paddingTop: "8px", marginTop: "4px" }}>
                            <span style={{ fontSize: "0.78rem", fontWeight: 700 }}>Total</span>
                            <span style={{ fontSize: "0.78rem", fontWeight: 800, color: "hsl(var(--csedge-accent))" }}>
                                {Object.values(componentCount).reduce((a, b) => a + b, 0)}+
                            </span>
                        </div>
                    </div>
                </div>
            )}

            {/* Theme info */}
            <div style={{ marginBottom: "28px" }}>
                <div className={styles.tocTitle} style={{ marginBottom: "12px" }}>Theme</div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <div style={{ width: "12px", height: "12px", borderRadius: "4px", background: "hsl(var(--csedge-accent))", flexShrink: 0, transition: "background 0.3s" }} />
                        <span style={{ fontSize: "0.78rem", color: "hsl(var(--muted-foreground))" }}>Accent color</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <div style={{ width: "12px", height: "12px", borderRadius: "4px", background: "hsl(var(--background))", border: "1px solid hsl(var(--border))", flexShrink: 0 }} />
                        <span style={{ fontSize: "0.78rem", color: "hsl(var(--muted-foreground))" }}>Background</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <div style={{ width: "12px", height: "12px", borderRadius: "4px", border: "1px solid hsl(var(--border))", flexShrink: 0 }} />
                        <span style={{ fontSize: "0.78rem", color: "hsl(var(--muted-foreground))" }}>Border radius: <code style={{ fontSize: "0.72rem" }}>var(--radius)</code></span>
                    </div>
                    <p style={{ fontSize: "0.72rem", color: "hsl(var(--muted-foreground))", marginTop: "4px", lineHeight: 1.5 }}>
                        Use the{" "}
                        <span style={{ fontWeight: 600, color: "hsl(var(--csedge-accent))" }}>Customize</span>{" "}
                        button to change accent, radius, and font.
                    </p>
                </div>
            </div>

            {/* Quick links */}
            <div style={{ marginBottom: "28px" }}>
                <div className={styles.tocTitle} style={{ marginBottom: "12px" }}>Navigation</div>
                <ul className={styles.tocList}>
                    {quickLinks.map(l => (
                        <li key={l.href}>
                            <Link href={l.href} className={styles.tocLink}
                                style={{ color: pathname === l.href ? "hsl(var(--csedge-accent))" : undefined }}>
                                {l.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Resources */}
            <div>
                <div className={styles.tocTitle} style={{ marginBottom: "12px" }}>Resources</div>
                <ul className={styles.tocList}>
                    {resources.map(r => (
                        <li key={r.href}>
                            {r.external ? (
                                <a href={r.href} target={r.href.startsWith("http") ? "_blank" : undefined}
                                    rel="noreferrer" className={styles.tocLink}
                                    style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                                    {r.label}
                                    {r.href.startsWith("http") && (
                                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
                                    )}
                                </a>
                            ) : (
                                <Link href={r.href} className={styles.tocLink}>{r.label}</Link>
                            )}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Version */}
            <div style={{ marginTop: "28px", paddingTop: "16px", borderTop: "1px solid hsl(var(--border))" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "0.72rem", color: "hsl(var(--muted-foreground))" }}>Version</span>
                    <span style={{ fontSize: "0.72rem", fontWeight: 700, fontFamily: "monospace" }}>v1.0.0</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "6px" }}>
                    <span style={{ fontSize: "0.72rem", color: "hsl(var(--muted-foreground))" }}>License</span>
                    <span style={{ fontSize: "0.72rem", color: "hsl(var(--muted-foreground))" }}>MIT</span>
                </div>
            </div>
        </aside>
    );
}
