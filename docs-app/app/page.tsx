import { Button } from "../components/ui/button";
import { Header } from "../components/marketing/header";
import styles from "./page.module.css";
import Link from "next/link";

export default function Home() {
  return (
    <main className={styles.main}>
      <Header />
      <section className={styles.hero}>
        <div className={styles.heroBackground} />

        {/* Announcement badge */}
        <Link href="/docs/changelog" className={styles.badge}>
          <span className={styles.badgeHighlight}>v0.2.0</span>
          <span className={styles.badgeText}>
            30+ UI components • 20+ templates
            <svg width="13" height="13" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" /></svg>
          </span>
        </Link>

        <h1 className={styles.title}>Build polished web interfaces faster.</h1>
        <p className={styles.description}>
          A UI toolkit for dashboards, SaaS apps, docs sites, portfolios,
          and internal tools. Copy, adapt, and ship with full ownership.
        </p>

        <div className={styles.actions}>
          <Link href="/docs"><Button size="lg">Get Started</Button></Link>
          <a href="https://github.com/organizations/CSEdgeOfficial/" target="_blank" rel="noreferrer">
            <Button variant="outline" size="lg">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" style={{ width: 16, height: 16, marginRight: 8, fill: 'currentColor' }}><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" /></svg>
              GitHub
            </Button>
          </a>
        </div>

        {/* Terminal panel */}
        <div className={styles.terminalPanel}>
          <div className={styles.terminalHeader}>
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f56' }} />
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffbd2e' }} />
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#27c93f' }} />
            <span style={{ marginLeft: 'auto', fontSize: '0.72rem', opacity: 0.4, fontFamily: 'monospace' }}>zsh</span>
          </div>
          <div style={{ color: 'hsl(var(--muted-foreground))', fontSize: '0.9rem', lineHeight: 2 }}>
            <div>
              <span style={{ color: '#89dceb' }}>~</span>{' '}
              <span style={{ color: 'hsl(var(--primary))' }}>npx @csedge-foundry/ui@latest</span>
            </div>
            <div style={{ color: '#a6e3a1' }}>✔ Which setup? <span style={{ opacity: 0.6 }}>› Component-first</span></div>
            <div style={{ color: '#a6e3a1' }}>✔ Project name? <span style={{ opacity: 0.6 }}>› app-ui-demo</span></div>
            <div style={{ opacity: 0.6 }}>&nbsp;&nbsp;Scaffolding files...</div>
            <div style={{ color: '#a6e3a1' }}>✔ Success! Created <strong>app-ui-demo</strong> in 0.4s</div>
            <div style={{ opacity: 0.5 }}>&nbsp;&nbsp;cd app-ui-demo &amp;&amp; npm run dev</div>
          </div>
        </div>
      </section>

      <section className="container">
        <div className={styles.bentoGrid}>
          <div className={styles.bentoCard}>
            {/* AI icon */}
            <div className={styles.bentoIcon}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1H2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a7 7 0 0 1 7-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 0 1 2-2z" />
                <circle cx="9" cy="14" r="1" fill="currentColor" stroke="none" />
                <circle cx="15" cy="14" r="1" fill="currentColor" stroke="none" />
              </svg>
            </div>
            <h3 className={styles.bentoTitle}>Built for AI-first dev</h3>
            <p className={styles.bentoDesc}>Strict patterns, <code>.ai</code> integration readiness, and predictable ASTs for autonomous coding agents.</p>
          </div>
          <div className={styles.bentoCard}>
            {/* Brush/design icon */}
            <div className={styles.bentoIcon}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
              </svg>
            </div>
            <h3 className={styles.bentoTitle}>Zero CSS Frameworks</h3>
            <p className={styles.bentoDesc}>No Tailwind, no shadcn. Pure, scalable vanilla CSS via design tokens for long-term visual health.</p>
          </div>
          <div className={styles.bentoCard}>
            {/* Lightning bolt / performance */}
            <div className={styles.bentoIcon}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
            </div>
            <h3 className={styles.bentoTitle}>Maximum Performance</h3>
            <p className={styles.bentoDesc}>Island architecture principles. Zero CLS. Optimized typography rendering and sub-100ms load times.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
