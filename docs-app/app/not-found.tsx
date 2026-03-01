"use client";
import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound() {
    return (
        <div className={styles.root}>
            {/* Ambient grid background */}
            <div className={styles.gridBg} />

            {/* Floating orbs */}
            <div className={styles.orb1} />
            <div className={styles.orb2} />
            <div className={styles.orb3} />

            <div className={styles.container}>
                {/* Main SVG animation */}
                <div className={styles.svgWrapper}>
                    <svg
                        viewBox="0 0 600 360"
                        className={styles.mainSvg}
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        {/* Defs */}
                        <defs>
                            <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="hsl(var(--csedge-accent))" />
                                <stop offset="100%" stopColor="hsl(var(--csedge-accent) / 0.3)" />
                            </linearGradient>
                            <linearGradient id="glowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="hsl(var(--csedge-accent))" stopOpacity="0" />
                                <stop offset="50%" stopColor="hsl(var(--csedge-accent))" stopOpacity="1" />
                                <stop offset="100%" stopColor="hsl(var(--csedge-accent))" stopOpacity="0" />
                            </linearGradient>
                            <filter id="glow">
                                <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                                <feMerge>
                                    <feMergeNode in="coloredBlur" />
                                    <feMergeNode in="SourceGraphic" />
                                </feMerge>
                            </filter>
                            <filter id="softGlow">
                                <feGaussianBlur stdDeviation="8" result="coloredBlur" />
                                <feMerge>
                                    <feMergeNode in="coloredBlur" />
                                    <feMergeNode in="SourceGraphic" />
                                </feMerge>
                            </filter>
                            <clipPath id="screenClip">
                                <rect x="174" y="52" width="254" height="170" rx="4" />
                            </clipPath>
                        </defs>

                        {/* ── Monitor body ── */}
                        <rect x="140" y="40" width="322" height="190" rx="14" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="2" className={styles.monitor} />
                        {/* Screen bezel */}
                        <rect x="154" y="54" width="294" height="158" rx="6" fill="hsl(var(--background))" className={styles.screen} />
                        {/* Screen inner glow */}
                        <rect x="154" y="54" width="294" height="158" rx="6" fill="url(#accentGrad)" opacity="0.04" />

                        {/* ── Scanlines ── */}
                        {[0, 1, 2, 3, 4, 5, 6, 7].map(i => (
                            <line key={i} x1="154" y1={66 + i * 22} x2="448" y2={66 + i * 22}
                                stroke="hsl(var(--border))" strokeWidth="0.4" opacity="0.35" />
                        ))}

                        {/* ── Animated horizontal beam ── */}
                        <rect x="154" y="54" width="294" height="3" rx="1" fill="url(#glowGrad)" opacity="0.7" className={styles.scanBeam} clipPath="url(#screenClip)" />

                        {/* ── 404 text on screen ── */}
                        {/* Big 404 */}
                        <text
                            x="301" y="120"
                            textAnchor="middle"
                            fontSize="80"
                            fontWeight="900"
                            letterSpacing="-6"
                            fill="hsl(var(--csedge-accent))"
                            filter="url(#softGlow)"
                            className={styles.bigText}
                            fontFamily="system-ui, sans-serif"
                        >
                            404
                        </text>

                        {/* Terminal cursor blink */}
                        <rect x="255" y="184" width="10" height="2" rx="1" fill="hsl(var(--csedge-accent))" className={styles.cursor} />

                        {/* Error line */}
                        <text x="301" y="178" textAnchor="middle" fontSize="11" fill="hsl(var(--muted-foreground))" fontFamily="monospace" opacity="0.8" className={styles.errorLine}>
                            PAGE_NOT_FOUND · EXIT_CODE 0x4
                        </text>

                        {/* ── Monitor stand ── */}
                        <rect x="278" y="230" width="46" height="28" rx="4" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1.5" />
                        <rect x="238" y="256" width="126" height="10" rx="5" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1.5" />

                        {/* ── Monitor buttons ── */}
                        {[0, 1, 2].map(i => (
                            <circle key={i} cx={283 + i * 16} cy={232} r="3.5" fill="hsl(var(--border))" className={styles.btnDot} style={{ animationDelay: `${i * 0.2}s` }} />
                        ))}

                        {/* ── Floating particles ── */}
                        {[
                            { cx: 90, cy: 80, r: 4, delay: '0s' },
                            { cx: 520, cy: 100, r: 3, delay: '0.4s' },
                            { cx: 70, cy: 200, r: 5, delay: '0.8s' },
                            { cx: 540, cy: 220, r: 3, delay: '1.2s' },
                            { cx: 110, cy: 280, r: 4, delay: '0.6s' },
                            { cx: 500, cy: 290, r: 3, delay: '1s' },
                        ].map((p, i) => (
                            <circle key={i} cx={p.cx} cy={p.cy} r={p.r}
                                fill="hsl(var(--csedge-accent))"
                                opacity="0.5"
                                filter="url(#glow)"
                                className={styles.particle}
                                style={{ animationDelay: p.delay }}
                            />
                        ))}

                        {/* ── Orbit ring ── */}
                        <ellipse cx="301" cy="145" rx="100" ry="25" fill="none" stroke="hsl(var(--csedge-accent))" strokeWidth="0.8" strokeDasharray="4 6" opacity="0.25" className={styles.orbit} />

                        {/* ── Orbiting dot ── */}
                        <circle r="5" fill="hsl(var(--csedge-accent))" filter="url(#glow)" className={styles.orbitDot} opacity="0.9">
                            <animateMotion dur="4s" repeatCount="indefinite"
                                path="M301,120 a100,25 0 1 1 -0.01 0 Z" />
                        </circle>

                        {/* ── Corner brackets ── */}
                        {/* Top-left */}
                        <path d="M50,20 L20,20 L20,50" stroke="hsl(var(--csedge-accent))" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.5" className={styles.bracket} />
                        {/* Top-right */}
                        <path d="M550,20 L580,20 L580,50" stroke="hsl(var(--csedge-accent))" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.5" className={styles.bracket} style={{ animationDelay: '0.3s' }} />
                        {/* Bottom-left */}
                        <path d="M50,340 L20,340 L20,310" stroke="hsl(var(--csedge-accent))" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.5" className={styles.bracket} style={{ animationDelay: '0.6s' }} />
                        {/* Bottom-right */}
                        <path d="M550,340 L580,340 L580,310" stroke="hsl(var(--csedge-accent))" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.5" className={styles.bracket} style={{ animationDelay: '0.9s' }} />

                        {/* ── Glitch lines ── */}
                        <line x1="160" y1="105" x2="220" y2="105" stroke="hsl(var(--csedge-accent))" strokeWidth="1.5" opacity="0.5" strokeDasharray="20 80" className={styles.glitchLine} />
                        <line x1="385" y1="148" x2="445" y2="148" stroke="hsl(var(--csedge-accent))" strokeWidth="1" opacity="0.4" strokeDasharray="30 60" className={styles.glitchLine} style={{ animationDelay: '0.5s' }} />

                        {/* ── Data stream left ── */}
                        {['0110', '1001', '0101', '1100'].map((bit, i) => (
                            <text key={i} x="40" y={80 + i * 40} fontSize="9" fill="hsl(var(--csedge-accent))" opacity="0.25" fontFamily="monospace" className={styles.bitStream} style={{ animationDelay: `${i * 0.25}s` }}>
                                {bit}
                            </text>
                        ))}

                        {/* ── Data stream right ── */}
                        {['1010', '0011', '1110', '0001'].map((bit, i) => (
                            <text key={i} x="556" y={80 + i * 40} fontSize="9" fill="hsl(var(--csedge-accent))" opacity="0.25" fontFamily="monospace" className={styles.bitStream} style={{ animationDelay: `${i * 0.25 + 0.5}s` }}>
                                {bit}
                            </text>
                        ))}

                        {/* ── Bottom status bar ── */}
                        <rect x="154" y="185" width="294" height="27" rx="0" fill="hsl(var(--csedge-accent) / 0.06)" />
                        <circle cx="171" cy="198" r="4" fill="#ef4444" />
                        <circle cx="185" cy="198" r="4" fill="#f59e0b" />
                        <circle cx="199" cy="198" r="4" fill="#22c55e" />
                        <text x="216" y="202" fontSize="9" fill="hsl(var(--muted-foreground))" fontFamily="monospace" opacity="0.7">not-found.tsx</text>
                    </svg>
                </div>

                {/* Text content */}
                <div className={styles.content}>
                    <div className={styles.badge}>
                        <span className={styles.badgeDot} />
                        Error 404
                    </div>
                    <h1 className={styles.heading}>
                        Lost in{" "}
                        <span className={styles.accent}>the void</span>
                    </h1>
                    <p className={styles.subtext}>
                        The page you&apos;re looking for doesn&apos;t exist or has been moved.
                        Let&apos;s get you back on track.
                    </p>

                    {/* Terminal block */}
                    <div className={styles.terminal}>
                        <div className={styles.terminalHeader}>
                            <span className={styles.termDot} style={{ background: '#ef4444' }} />
                            <span className={styles.termDot} style={{ background: '#f59e0b' }} />
                            <span className={styles.termDot} style={{ background: '#22c55e' }} />
                            <span className={styles.termTitle}>terminal</span>
                        </div>
                        <div className={styles.terminalBody}>
                            <div className={styles.termLine}>
                                <span className={styles.termPrompt}>$</span>
                                <span className={styles.termCmd}> csedge find --page=&quot;{typeof window !== 'undefined' ? window.location.pathname : '/unknown'}&quot;</span>
                            </div>
                            <div className={styles.termOutput}>
                                <span style={{ color: '#ef4444' }}>✗</span> Error: Route not found in registry
                            </div>
                            <div className={styles.termOutput} style={{ opacity: 0.6 }}>
                                Try: <span className={styles.termHighlight}>csedge list routes</span> to see available pages
                            </div>
                            <div className={styles.termLine}>
                                <span className={styles.termPrompt}>$</span>
                                <span className={styles.termCursor} />
                            </div>
                        </div>
                    </div>

                    {/* Action buttons */}
                    <div className={styles.actions}>
                        <Link href="/" className={styles.btnPrimary}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                                <polyline points="9 22 9 12 15 12 15 22" />
                            </svg>
                            Go Home
                        </Link>
                        <Link href="/docs/components" className={styles.btnOutline}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                <polyline points="14 2 14 8 20 8" />
                            </svg>
                            Components
                        </Link>
                        <Link href="/docs" className={styles.btnGhost}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="10" />
                                <line x1="12" y1="8" x2="12" y2="12" />
                                <line x1="12" y1="16" x2="12.01" y2="16" />
                            </svg>
                            Docs
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
