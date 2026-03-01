"use client";
import { Header } from "@/components/marketing/header";
import styles from "@/components/marketing/grid.module.css";
import { Button } from "@/components/ui/button";
import { CopyCLIButton } from "@/components/ui/copy-cli-button";
import { templates, verticals } from "./data";
import Link from "next/link";
import layoutStyles from "@/app/docs/layout.module.css";
import { Sidebar } from "@/components/docs/sidebar";

function getGradient(style: string, vertical: string) {
    const verticalGradients: Record<string, string> = {
        saas: 'linear-gradient(135deg, #1e3a5f, #2d6cdf)',
        admin: 'linear-gradient(135deg, #1a1a2e, #4a4e69)',
        'ai-chat': 'linear-gradient(135deg, #0f0c29, #8e2de2)',
        blog: 'linear-gradient(135deg, #11998e, #38ef7d)',
        landing: 'linear-gradient(135deg, #f7971e, #ffd200)',
        docs: 'linear-gradient(135deg, #141e30, #243b55)',
        startup: 'linear-gradient(135deg, #f953c6, #b91d73)',
        hackathon: 'linear-gradient(135deg, #f7971e, #ff0000)',
        waitlist: 'linear-gradient(135deg, #5433ff, #20bdff)',
        internal: 'linear-gradient(135deg, #2c3e50, #4ca1af)',
        resume: 'linear-gradient(135deg, #2c2c54, #474787)',
    };
    if (vertical !== 'portfolio' && verticalGradients[vertical]) {
        return verticalGradients[vertical];
    }
    switch (style) {
        case 'minimal': return 'linear-gradient(135deg, hsl(var(--background)), hsl(var(--muted)))';
        case 'modern': return 'linear-gradient(135deg, hsl(var(--secondary)), hsl(var(--background)))';
        case 'creative': return 'linear-gradient(135deg, #FF6B6B, #4ECDC4)';
        case 'bold': return 'linear-gradient(135deg, #1A1A1D, #C3073F)';
        default: return 'linear-gradient(135deg, hsl(var(--border)), hsl(var(--card)))';
    }
}

// Group templates by vertical
function groupByVertical(tpls: typeof templates) {
    const map = new Map<string, typeof templates>();
    for (const t of tpls) {
        const key = t.vertical;
        if (!map.has(key)) map.set(key, []);
        map.get(key)!.push(t);
    }
    return map;
}

export default function TemplatesPage() {
    const byVertical = groupByVertical(templates);

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
            <Header />
            <div className={layoutStyles.container} style={{ flex: 1, padding: 0, height: 'calc(100vh - 3.5rem)', overflow: 'hidden', width: '100%' }}>
                <Sidebar />
                <main style={{ flex: 1, minWidth: 0, padding: 'var(--space-12) var(--space-8)', overflowY: 'auto' }}>
                    <div style={{ maxWidth: '1080px', margin: '0 auto' }}>
                        {/* Page header */}
                        <div style={{ marginBottom: '40px' }}>
                            <h1 style={{ fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-0.04em', marginBottom: '8px' }}>
                                Template Ecosystem
                            </h1>
                            <p style={{ fontSize: '1.05rem', color: 'hsl(var(--muted-foreground))', marginBottom: '24px', lineHeight: 1.7 }}>
                                {templates.length}+ production-ready templates across {verticals.length} verticals — ATS-safe, AI-readable, and one-command away.
                            </p>

                            {/* Vertical pills */}
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                {verticals.map(v => (
                                    <a key={v.id} href={`#${v.id}`}
                                        style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', padding: '0.3rem 0.8rem', borderRadius: '999px', border: '1px solid hsl(var(--border))', color: 'hsl(var(--muted-foreground))', textDecoration: 'none', transition: 'all 0.2s', background: 'hsl(var(--card))' }}
                                        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'hsl(var(--csedge-accent))'; (e.currentTarget as HTMLElement).style.color = 'hsl(var(--csedge-accent))'; }}
                                        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'hsl(var(--border))'; (e.currentTarget as HTMLElement).style.color = 'hsl(var(--muted-foreground))'; }}>
                                        <span dangerouslySetInnerHTML={{ __html: v.icon }} style={{ display: 'flex', alignItems: 'center', width: '16px', height: '16px' }} /> {v.label}
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Each vertical section */}
                        {verticals.map(v => {
                            const group = byVertical.get(v.id) ?? [];
                            if (group.length === 0) return null;
                            return (
                                <section key={v.id} id={v.id} style={{ marginBottom: '64px', scrollMarginTop: '80px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                                        <span style={{ fontSize: '1.4rem', display: 'flex', alignItems: 'center', width: '24px', height: '24px' }} dangerouslySetInnerHTML={{ __html: v.icon }} />
                                        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, letterSpacing: '-0.02em', margin: 0 }}>{v.label}</h2>
                                        <span style={{ fontSize: '0.72rem', padding: '0.15rem 0.5rem', borderRadius: '999px', background: 'hsl(var(--secondary))', color: 'hsl(var(--muted-foreground))', fontWeight: 600 }}>{group.length}</span>
                                    </div>
                                    <p style={{ fontSize: '0.9rem', color: 'hsl(var(--muted-foreground))', marginBottom: '20px', lineHeight: 1.6 }}>{v.description}</p>

                                    <div className={styles.grid}>
                                        {group.map((tpl) => (
                                            <div className={styles.card} key={tpl.slug}>
                                                <div
                                                    className={styles.preview}
                                                    style={{
                                                        background: getGradient(tpl.style, tpl.vertical),
                                                        position: 'relative',
                                                        overflow: 'hidden'
                                                    }}>
                                                    <div style={{ padding: '5px 9px', background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)', borderRadius: '4px', fontSize: '9px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#fff' }}>
                                                        {tpl.style}
                                                    </div>
                                                </div>
                                                <div className={styles.info}>
                                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                                                        <h3 className={styles.infoTitle} style={{ margin: 0 }}>{tpl.title}</h3>
                                                        <span style={{ fontSize: '9px', color: 'hsl(var(--muted-foreground))', textTransform: 'uppercase', padding: '2px 6px', border: '1px solid hsl(var(--border))', borderRadius: '4px', flexShrink: 0 }}>{tpl.category}</span>
                                                    </div>
                                                    <p className={styles.infoDesc} style={{ marginBottom: '16px', minHeight: '40px' }}>{tpl.description}</p>
                                                    <div style={{ display: 'flex', gap: '8px' }}>
                                                        <Link href={`/templates/${tpl.slug}`} style={{ width: '100%' }}>
                                                            <Button size="sm" variant="outline" style={{ width: '100%' }}>Live Demo</Button>
                                                        </Link>
                                                        <div style={{ width: '100%' }}>
                                                            <CopyCLIButton slug={tpl.slug} />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            );
                        })}
                    </div>
                </main>
            </div>
        </div>
    );
}
