"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import styles from "./component-preview.module.css";
import Prism from "prismjs";
import beautify from "js-beautify";
// Add Prism languages and theme
import "prismjs/components/prism-javascript";
import "prismjs/components/prism-css";
import "prismjs/components/prism-jsx";
import "prismjs/components/prism-tsx";
import "prismjs/themes/prism-twilight.css"; // A nice dark theme


interface ComponentPreviewProps {
    id: string;
    title: string;
    description: string;
    code: string;
    children: React.ReactNode;
    cli?: string;
    npm?: string;
}

function CodeBlock({ code, language = "tsx" }: { code: string; language?: string }) {
    const [copied, setCopied] = useState(false);
    const [highlightedCode, setHighlightedCode] = useState("");

    useEffect(() => {
        try {
            const lang = language === "tsx" || language === "react"
                ? Prism.languages.tsx || Prism.languages.javascript
                : Prism.languages.html;

            setHighlightedCode(Prism.highlight(code, lang, language === "html" ? "html" : "tsx"));
        } catch (e) {
            setHighlightedCode(code); // Fallback
        }
    }, [code, language]);

    const handleCopy = useCallback(() => {
        navigator.clipboard.writeText(code).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    }, [code]);

    return (
        <div className={styles.codeWrapper}>
            <div className={styles.codeToolbar}>
                <span className={styles.codeLang}>{language}</span>
                <button className={styles.copyBtn} onClick={handleCopy} aria-label="Copy code">
                    {copied ? (
                        <>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
                            Copied!
                        </>
                    ) : (
                        <>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>
                            Copy
                        </>
                    )}
                </button>
            </div>
            <pre className={styles.codeBlock} style={{ background: 'transparent' }}>
                <code dangerouslySetInnerHTML={{ __html: highlightedCode || code }} />
            </pre>
        </div>
    );
}

function CliBlock({ command, isNpx = false }: { command: string, isNpx?: boolean }) {
    const [copied, setCopied] = useState(false);
    return (
        <div className={styles.cliBlock}>
            <span className={styles.cliPrompt}>$</span>
            <span className={styles.cliCommand}>{command}</span>
            <button
                className={styles.cliCopy}
                onClick={() => { navigator.clipboard.writeText(command); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
                aria-label="Copy command"
            >
                {copied ? "✓ Copied" : "Copy"}
            </button>
        </div>
    );
}

export function ComponentPreview({ id, title, description, code, children, cli, npm }: ComponentPreviewProps) {
    const [tab, setTab] = useState<"preview" | "react" | "html">("preview");
    const previewContainerRef = useRef<HTMLDivElement>(null);
    const [htmlCode, setHtmlCode] = useState("");

    // Read the rendered HTML to provide a vanilla static variant
    useEffect(() => {
        if (tab === "html") {
            // we handle generation lazily on tab switch if it hasn't been generated yet via the hidden div below
            if (previewContainerRef.current) {
                const rawHtml = previewContainerRef.current.innerHTML;
                const beautifulHtml = beautify.html(rawHtml, {
                    indent_size: 2,
                    wrap_line_length: 120,
                    preserve_newlines: false
                });
                const cleanedHtml = beautifulHtml.replace(/<!-- \/?\w+ -->/g, '');
                setHtmlCode(cleanedHtml);
            }
        }
    }, [tab, children]);

    return (
        <div className={styles.section} id={id}>
            <div className={styles.header}>
                <h2 className={styles.title}>{title}</h2>
                <div className={styles.badges}>
                    <span className={styles.badge}>React</span>
                    <span className={styles.badge}>HTML/CSS</span>
                </div>
            </div>
            <p className={styles.description}>{description}</p>

            {/* CLI / install blocks */}
            {cli && <CliBlock command={cli} />}
            {npm && <CliBlock command={`npm install ${npm}`} />}

            <div className={styles.previewContainer}>
                <div className={styles.previewTabs} style={{ gap: '8px', padding: '10px 14px' }}>
                    <button
                        className={`${styles.tab} ${tab === "preview" ? styles.tabActive : ""}`}
                        onClick={() => setTab("preview")}
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>
                        Preview
                    </button>
                    <button
                        className={`${styles.tab} ${tab === "react" ? styles.tabActive : ""}`}
                        onClick={() => setTab("react")}
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>
                        React Code
                    </button>
                    <button
                        className={`${styles.tab} ${tab === "html" ? styles.tabActive : ""}`}
                        onClick={() => setTab("html")}
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>
                        HTML Code
                    </button>
                </div>

                <div
                    ref={previewContainerRef}
                    className={styles.previewArea}
                    style={{ position: 'relative', display: tab === "preview" ? "flex" : "none" }}
                >
                    {children}
                </div>



                {tab === "react" && (
                    <CodeBlock code={code} language="tsx" />
                )}

                {tab === "html" && (
                    <CodeBlock code={htmlCode} language="html" />
                )}
            </div>
        </div>
    );
}
