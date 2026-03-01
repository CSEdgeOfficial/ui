"use client";

import { ButtonsSection } from "./sections/buttons";
import { InputsSection } from "./sections/inputs";
import { OverlaysSection } from "./sections/overlays";
import { NavigationSection } from "./sections/navigation";
import { LayoutSection } from "./sections/layout-section";
import { DataDisplaySection } from "./sections/data-display";
import { FeedbackSection } from "./sections/feedback";
import { FormsSection } from "./sections/forms";
import { DashboardSection } from "./sections/dashboard";
import { MarketingSection } from "./sections/marketing";
import { AISection } from "./sections/ai-components";

const categories = [
    { label: 'Buttons & Actions', id: 'buttons' },
    { label: 'Inputs & Controls', id: 'inputs' },
    { label: 'Overlays & Dialogs', id: 'overlays' },
    { label: 'Navigation', id: 'navigation' },
    { label: 'Layout & Structure', id: 'layout' },
    { label: 'Data Display', id: 'data-display' },
    { label: 'Feedback & Status', id: 'feedback' },
    { label: 'Forms & Validation', id: 'forms' },
    { label: 'Dashboard & App', id: 'dashboard' },
    { label: 'Marketing & Landing', id: 'marketing' },
    { label: 'AI Components', id: 'ai-components' },
];

export default function DocsComponentsPage() {
    return (
        <div style={{ maxWidth: '820px' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-0.04em', marginBottom: '8px' }}>
                UI Components
            </h1>
            <p style={{ fontSize: '1.05rem', color: 'hsl(var(--muted-foreground))', marginBottom: '12px', lineHeight: 1.7 }}>
                80+ handcrafted, zero-dependency UI primitives across 11 categories —
                Buttons, Overlays, Navigation, Dashboard, AI-aware and more.
                Copy code, paste, done. Every component is scoped so the Theme Customizer <strong>only changes previews</strong>, not the site.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '48px' }}>
                {categories.map(cat => (
                    <a key={cat.id} href={`#${cat.id}`}
                        style={{ fontSize: '0.75rem', padding: '0.25rem 0.75rem', borderRadius: '999px', border: '1px solid hsl(var(--border))', color: 'hsl(var(--muted-foreground))', textDecoration: 'none', transition: 'border-color 0.2s, color 0.2s' }}
                        onMouseEnter={e => { (e.target as HTMLElement).style.borderColor = 'hsl(var(--csedge-accent))'; (e.target as HTMLElement).style.color = 'hsl(var(--csedge-accent))'; }}
                        onMouseLeave={e => { (e.target as HTMLElement).style.borderColor = 'hsl(var(--border))'; (e.target as HTMLElement).style.color = 'hsl(var(--muted-foreground))'; }}>
                        {cat.label}
                    </a>
                ))}
            </div>

            <ButtonsSection />
            <InputsSection />
            <OverlaysSection />
            <NavigationSection />
            <LayoutSection />
            <DataDisplaySection />
            <FeedbackSection />
            <FormsSection />
            <DashboardSection />
            <MarketingSection />
            <AISection />
        </div>
    );
}
