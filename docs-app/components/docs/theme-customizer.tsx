"use client";

import { useState, useEffect, useCallback } from "react";
import styles from "./theme-customizer.module.css";

interface Preset {
    name: string;
    accent: string;    // HSL values for --csedge-accent (light)
    accentFg: string;  // HSL values for --csedge-accent-fg (light)
    accentDark: string;
    accentDarkFg: string;
}

const PRESETS: Preset[] = [
    { name: "Default", accent: "240 5.9% 10%", accentFg: "0 0% 98%", accentDark: "0 0% 98%", accentDarkFg: "240 10% 3.9%" },
    { name: "Violet", accent: "263 70% 50%", accentFg: "0 0% 100%", accentDark: "263 70% 60%", accentDarkFg: "0 0% 100%" },
    { name: "Rose", accent: "355 90% 50%", accentFg: "0 0% 100%", accentDark: "355 90% 60%", accentDarkFg: "0 0% 100%" },
    { name: "Emerald", accent: "152 76% 36%", accentFg: "0 0% 100%", accentDark: "152 60% 50%", accentDarkFg: "0 0% 100%" },
    { name: "Amber", accent: "38 92% 42%", accentFg: "0 0% 100%", accentDark: "38 92% 55%", accentDarkFg: "240 10% 5%" },
    { name: "Cyan", accent: "183 80% 36%", accentFg: "0 0% 100%", accentDark: "183 70% 48%", accentDarkFg: "0 0% 100%" },
    { name: "Orange", accent: "24 95% 46%", accentFg: "0 0% 100%", accentDark: "24 95% 58%", accentDarkFg: "0 0% 100%" },
];

const FONTS = [
    { name: "Inter", value: "'Inter', system-ui, sans-serif" },
    { name: "Mono", value: "'Fira Code', monospace" },
    { name: "Serif", value: "'Georgia', 'Times New Roman', serif" },
    { name: "System", value: "system-ui, -apple-system, sans-serif" },
];

const RADIUS_OPTS = [
    { name: "None", value: "0px" },
    { name: "Small", value: "4px" },
    { name: "Medium", value: "0.5rem" },
    { name: "Large", value: "1rem" },
    { name: "Full", value: "999px" },
];

function isDark() {
    return document.documentElement.getAttribute("data-theme") === "dark";
}

export function ThemeCustomizer() {
    const [open, setOpen] = useState(false);
    const [activePreset, setActivePreset] = useState("Default");
    const [activeFont, setActiveFont] = useState("Inter");
    const [activeRadius, setActiveRadius] = useState("Medium");

    const applyPreset = useCallback((preset: Preset) => {
        setActivePreset(preset.name);
        const root = document.documentElement;
        const dark = isDark();
        const accent = dark ? preset.accentDark : preset.accent;
        const accentFg = dark ? preset.accentDarkFg : preset.accentFg;
        // Set our dedicated accent token
        root.style.setProperty("--csedge-accent", accent);
        root.style.setProperty("--csedge-accent-fg", accentFg);
        // Also override --primary so existing buttons/borders pick it up
        root.style.setProperty("--primary", accent);
        root.style.setProperty("--primary-foreground", accentFg);
    }, []);

    const applyFont = useCallback((font: typeof FONTS[0]) => {
        setActiveFont(font.name);
        // Only affect component preview areas — NOT the global site font
        document.documentElement.style.setProperty("--comp-preview-font", font.value);
    }, []);

    const applyRadius = useCallback((opt: typeof RADIUS_OPTS[0]) => {
        setActiveRadius(opt.name);
        document.documentElement.style.setProperty("--radius", opt.value);
    }, []);

    const reset = useCallback(() => {
        const root = document.documentElement;
        root.style.removeProperty("--csedge-accent");
        root.style.removeProperty("--csedge-accent-fg");
        root.style.removeProperty("--primary");
        root.style.removeProperty("--primary-foreground");
        root.style.removeProperty("--radius");
        root.style.removeProperty("--comp-preview-font");
        setActivePreset("Default");
        setActiveFont("Inter");
        setActiveRadius("Medium");
    }, []);

    useEffect(() => {
        const handler = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, []);

    return (
        <>
            <button className={styles.trigger} onClick={() => setOpen(o => !o)} aria-label="Open theme customizer">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                </svg>
                <span>Customize</span>
            </button>

            {open && (
                <>
                    <div className={styles.overlay} onClick={() => setOpen(false)} />
                    <div className={styles.panel}>
                        <div className={styles.panelHeader}>
                            <span className={styles.panelTitle}>Theme</span>
                            <button className={styles.closeBtn} onClick={() => setOpen(false)} aria-label="Close">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                            </button>
                        </div>

                        {/* Accent color */}
                        <div className={styles.section}>
                            <div className={styles.sectionLabel}>Accent Color</div>
                            <div className={styles.swatchRow}>
                                {PRESETS.map(p => (
                                    <button key={p.name}
                                        className={`${styles.colorSwatch} ${activePreset === p.name ? styles.swatchActive : ""}`}
                                        onClick={() => applyPreset(p)}
                                        title={p.name}
                                        style={{ "--sw": `hsl(${p.accent})` } as React.CSSProperties}
                                    >
                                        {activePreset === p.name && (
                                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4"><polyline points="20 6 9 17 4 12" /></svg>
                                        )}
                                    </button>
                                ))}
                            </div>
                            <div className={styles.swatchNames}>
                                {PRESETS.map(p => (
                                    <span key={p.name} onClick={() => applyPreset(p)}
                                        className={`${styles.swatchName} ${activePreset === p.name ? styles.swatchNameActive : ""}`}>
                                        {p.name}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Border radius */}
                        <div className={styles.section}>
                            <div className={styles.sectionLabel}>Radius</div>
                            <div className={styles.chipRow}>
                                {RADIUS_OPTS.map(r => (
                                    <button key={r.name}
                                        className={`${styles.chip} ${activeRadius === r.name ? styles.chipActive : ""}`}
                                        onClick={() => applyRadius(r)}>
                                        {r.name}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Font */}
                        <div className={styles.section}>
                            <div className={styles.sectionLabel}>Font</div>
                            <div className={styles.chipRow}>
                                {FONTS.map(f => (
                                    <button key={f.name}
                                        className={`${styles.chip} ${activeFont === f.name ? styles.chipActive : ""}`}
                                        onClick={() => applyFont(f)}
                                        style={{ fontFamily: f.value }}>
                                        {f.name}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Live preview */}
                        <div className={styles.previewStrip}>
                            <button className={styles.previewPrimaryBtn}>Button</button>
                            <button className={styles.previewOutlineBtn}>Outline</button>
                            <span className={styles.previewBadge}>Badge</span>
                        </div>

                        <button className={styles.resetBtn} onClick={reset}>Reset to defaults</button>
                    </div>
                </>
            )}
        </>
    );
}
