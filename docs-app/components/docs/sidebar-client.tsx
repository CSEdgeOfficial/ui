"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./sidebar.module.css";

const SCROLL_KEY = "docs_sidebar_scroll";

interface NavLink { href: string; label: string }
interface NavGroup { title: string; links: NavLink[] }
interface SidebarClientProps { routes: NavGroup[] }

export function SidebarClient({ routes }: SidebarClientProps) {
    const pathname = usePathname();
    const scrollRef = useRef<HTMLDivElement>(null);

    // Restore saved scroll position on mount
    useEffect(() => {
        const saved = sessionStorage.getItem(SCROLL_KEY);
        if (saved && scrollRef.current) {
            scrollRef.current.scrollTop = parseInt(saved, 10);
        }
    }, []);

    // Save scroll position on scroll
    useEffect(() => {
        const el = scrollRef.current;
        if (!el) return;
        const handler = () => sessionStorage.setItem(SCROLL_KEY, String(el.scrollTop));
        el.addEventListener("scroll", handler, { passive: true });
        return () => el.removeEventListener("scroll", handler);
    }, []);

    // Scroll active link into view in sidebar
    useEffect(() => {
        if (!scrollRef.current) return;
        const active = scrollRef.current.querySelector<HTMLElement>('[data-active="true"]');
        if (active) active.scrollIntoView({ block: "nearest" });
    }, [pathname]);

    // Handle hash link clicks — works even when already on the same page
    const handleHashClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        const hashIdx = href.indexOf("#");
        if (hashIdx === -1) return; // normal page link, let Next.js handle it

        const targetPage = href.slice(0, hashIdx);
        const hash = href.slice(hashIdx + 1);

        // If already on the target page, scroll manually without a full navigation
        if (pathname === targetPage || (targetPage === "" && pathname)) {
            e.preventDefault();
            const el = document.getElementById(hash);
            if (el) {
                el.scrollIntoView({ behavior: "smooth", block: "start" });
                // Update the URL hash without page reload
                window.history.replaceState(null, "", `#${hash}`);
            }
        }
        // If on a different page — let Next.js navigate normally (hash will be handled by browser)
    };

    return (
        <div className={styles.sidebarScroll} ref={scrollRef}>
            {routes.map(group => (
                <div key={group.title} className={styles.navGroup}>
                    <div className={styles.navTitle}>{group.title}</div>
                    <ul className={styles.navList}>
                        {group.links.map(link => {
                            const isHash = link.href.includes("#");
                            const isActive = !isHash && pathname === link.href;
                            return (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        data-active={isActive ? "true" : undefined}
                                        className={`${styles.navLink} ${isActive ? styles.navLinkActive : ""}`}
                                        onClick={isHash ? (e) => handleHashClick(e, link.href) : undefined}
                                    >
                                        {isHash && <span className={styles.anchorDot} />}
                                        {link.label}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            ))}
        </div>
    );
}
