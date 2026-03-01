"use client";

import { Button } from "../ui/button";
import { CyberButton } from "../ui/cyber-button";
import { GlassCard } from "../ui/glass-card";
import { ResumeCard } from "../ui/resume-card";
import { TerminalWindow } from "../ui/terminal-window";
import styles from "./home-components-demo.module.css";

export function HomeComponentsDemo() {
  return (
    <div className={styles.grid}>
      <GlassCard className={styles.card}>
        <h3 className={styles.cardTitle}>GlassCard + Button</h3>
        <p className={styles.cardText}>
          Minimal callout section built directly with package components.
        </p>
        <div className={styles.actionRow}>
          <Button size="sm">Primary Action</Button>
          <Button size="sm" variant="outline">Secondary</Button>
        </div>
      </GlassCard>

      <ResumeCard className={styles.card}>
        <h3 className={styles.cardTitle}>ResumeCard</h3>
        <p className={styles.cardText}>An elegant block for profile summaries and achievements.</p>
        <ul className={styles.list}>
          <li>8+ years shipping products</li>
          <li>Led 3 cross-functional teams</li>
          <li>Built reusable design systems</li>
        </ul>
      </ResumeCard>

      <div className={styles.terminalCol}>
        <TerminalWindow title="csedge-ui-cli">
          <div className={styles.terminalLine}>$ npm install @csedge-foundry/ui</div>
          <div className={styles.terminalLine}>$ npx @csedge-foundry/ui@latest add ui all</div>
          <div className={styles.terminalLineSuccess}>✔ Components added to /components/ui</div>
        </TerminalWindow>
      </div>

      <div className={styles.actionPanel}>
        <h3 className={styles.cardTitle}>CyberButton + Button</h3>
        <p className={styles.cardText}>Use package buttons for expressive actions and consistent UX.</p>
        <div className={styles.actionRow}>
          <CyberButton>Launch</CyberButton>
          <Button variant="secondary">Open Docs</Button>
        </div>
      </div>
    </div>
  );
}
