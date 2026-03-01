import { Header } from "@/components/marketing/header";
import { Sidebar } from "@/components/docs/sidebar";
import { ThemeCustomizer } from "@/components/docs/theme-customizer";
import { RightSidebar } from "@/components/docs/right-sidebar";
import styles from "./layout.module.css";

export default function DocsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            <Header />
            <div className={styles.container}>
                <Sidebar />
                <main className={styles.main}>
                    <div className={styles.prose}>
                        {children}
                    </div>
                </main>
                <RightSidebar />
            </div>
            <ThemeCustomizer />
        </>
    );
}
