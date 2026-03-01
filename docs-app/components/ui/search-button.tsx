"use client";

import { useEffect, useRef, useState } from "react";
import styles from "../marketing/header.module.css";
import modalStyles from "./search-modal.module.css";
import Link from "next/link";
import { templates } from "@/app/templates/data";

export function SearchButton() {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === "k") {
                e.preventDefault();
                dialogRef.current?.showModal();
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    const closeDialog = () => {
        dialogRef.current?.close();
        setSearchQuery("");
    };

    const componentsList = ["Badge", "Button", "Card", "Container", "CyberButton", "Divider", "EmptyState", "GlassCard", "Input", "ResumeCard", "SectionTitle", "Stack", "StatCard", "TerminalWindow", "Textarea"];

    const filteredComponents = componentsList.filter(c => c.toLowerCase().includes(searchQuery.toLowerCase()));
    const filteredTemplates = templates.filter(t => t.title.toLowerCase().includes(searchQuery.toLowerCase()));

    return (
        <>
            <button className={styles.searchBtn} onClick={() => dialogRef.current?.showModal()}>
                <span className={styles.searchPlaceholder}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                    Search documentation...
                </span>
                <kbd className={styles.kbd}><span>⌘</span>K</kbd>
            </button>
            <dialog ref={dialogRef} className={modalStyles.dialog} onClick={(e) => { if (e.target === dialogRef.current) closeDialog(); }}>
                <div className={modalStyles.dialogContent} onClick={e => e.stopPropagation()}>
                    <div className={modalStyles.searchHeader}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.5 }}><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                        <input
                            type="text"
                            placeholder="Type a command or search..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className={modalStyles.searchInput}
                        />
                        <button className={modalStyles.closeBtn} onClick={closeDialog}>ESC</button>
                    </div>
                    <div className={modalStyles.searchResults}>
                        {filteredComponents.length > 0 && (
                            <>
                                <div className={modalStyles.searchGroup}>Components</div>
                                {filteredComponents.map(c => (
                                    <Link key={c} href={`/docs/components#${c.toLowerCase()}`} className={modalStyles.searchItem} onClick={closeDialog}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 8, opacity: 0.5 }}><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect></svg>
                                        {c}
                                    </Link>
                                ))}
                            </>
                        )}
                        {filteredTemplates.length > 0 && (
                            <>
                                <div className={modalStyles.searchGroup}>Templates</div>
                                {filteredTemplates.map(t => (
                                    <Link key={t.slug} href={`/templates/${t.slug}`} className={modalStyles.searchItem} onClick={closeDialog}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 8, opacity: 0.5 }}><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
                                        {t.title}
                                    </Link>
                                ))}
                            </>
                        )}
                        {filteredComponents.length === 0 && filteredTemplates.length === 0 && (
                            <div style={{ padding: '24px 12px', textAlign: 'center', fontSize: '0.875rem', color: 'hsl(var(--muted-foreground))' }}>
                                No results found for &quot;{searchQuery}&quot;.
                            </div>
                        )}
                    </div>
                </div>
            </dialog>
        </>
    );
}
