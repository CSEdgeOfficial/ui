import { Header } from "@/components/marketing/header";
import { Sidebar } from "@/components/docs/sidebar";
import { CopyCLIButton } from "@/components/ui/copy-cli-button";
import { getTemplateHtml } from "../registry-map";
import { templates } from "../data";
import Link from "next/link";
import layoutStyles from "@/app/docs/layout.module.css";

export default async function TemplatePreviewPage({ params }: { params: Promise<{ slug: string }> }) {
    const resolvedParams = await params;
    const slug = resolvedParams.slug;
    const templateData = templates.find(t => t.slug === slug);
    const htmlString = getTemplateHtml(slug);

    if (!templateData) {
        return (
            <>
                <Header />
                <main className="container" style={{ paddingTop: '80px', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <h1>Template Not Found</h1>
                </main>
            </>
        );
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
            <Header />
            <div className={layoutStyles.container} style={{ flex: 1, padding: 0, height: 'calc(100vh - 3.5rem)', overflow: 'hidden', width: '100%' }}>
                <Sidebar />
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>
                    <div style={{
                        borderBottom: '1px solid hsl(var(--border))',
                        padding: '12px 24px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        background: 'hsl(var(--background))',
                        zIndex: 10
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Link href="/templates" style={{ color: 'hsl(var(--muted-foreground))', fontSize: '0.875rem', textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
                                Templates
                            </Link>
                            <span style={{ color: 'hsl(var(--border))' }}>/</span>
                            <span style={{ fontSize: '0.875rem', fontWeight: 500, color: 'hsl(var(--foreground))' }}>{templateData.title}</span>
                        </div>
                        <div style={{ width: 'auto', minWidth: '150px' }}>
                            <CopyCLIButton slug={slug} />
                        </div>
                    </div>
                    <div style={{ flex: 1, background: 'hsl(var(--muted) / 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'var(--space-6)', overflowY: 'auto' }}>
                        <div style={{
                            width: '100%',
                            height: '100%',
                            minHeight: '600px',
                            background: 'hsl(var(--card))',
                            border: '1px solid hsl(var(--border))',
                            borderRadius: 'var(--radius)',
                            overflow: 'hidden',
                            boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'
                        }}>
                            <iframe
                                srcDoc={htmlString}
                                style={{ width: '100%', height: '100%', border: 'none' }}
                                title={`${templateData.title} Preview`}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
