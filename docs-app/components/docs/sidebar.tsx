import styles from "./sidebar.module.css";
import { templates } from "@/app/templates/data";
import { SidebarClient } from "./sidebar-client";

const componentsCategories: Record<string, string[]> = {
    "Buttons & Actions": ["Button", "IconButton", "LoadingButton", "CyberButton", "ButtonGroup"],
    "Inputs & Controls": ["TextInput", "Textarea", "Select", "Switch", "Checkbox", "RangeSlider"],
    "Overlays & Dialogs": ["Modal", "Drawer", "Tooltip", "Popover", "DropdownMenu", "Combobox"],
    "Navigation": ["Tabs", "Breadcrumb", "Pagination", "Stepper", "CommandPalette"],
    "Layout & Structure": ["Card", "Container", "Divider", "SectionTitle", "Stack", "Grid", "PageHeader"],
    "Data Display": ["StatCard", "Table", "Avatar", "Progress", "Timeline", "EmptyState"],
    "Feedback & Status": ["Toast", "Alert", "ProgressBar", "Skeleton", "Badge"],
    "Forms & Validation": ["OTPInput", "SearchInput", "TagInput", "FormValidation", "FileDropzone", "RadioGroup"],
    "Dashboard & App": ["DataTable", "ActivityFeed", "NotificationPanel", "UserMenu", "KPI Card", "SideNav"],
    "Marketing & Landing": ["HeroSection", "CTABlock", "LogoCloud", "FAQSection", "Footer", "PricingCard", "TestimonialCard"],
    "AI Components": ["AIEditableCard", "AIFormBuilder", "AISafeZone", "SchemaRenderer"],
};

const componentsLinks = Object.entries(componentsCategories).map(([category, items]) => ({
    title: category,
    links: items.map(name => ({
        href: `/docs/components#${name.toLowerCase().replace(/[^a-z0-9]/g, '')}`,
        label: name,
    })),
}));

// Group templates by category
const templateCategories: Record<string, typeof templates> = {};
templates.forEach(tpl => {
    const cat = tpl.category.charAt(0).toUpperCase() + tpl.category.slice(1);
    if (!templateCategories[cat]) templateCategories[cat] = [];
    templateCategories[cat].push(tpl);
});

const templateLinks = Object.entries(templateCategories).map(([category, items]) => ({
    title: `Templates · ${category}`,
    links: items.map(tpl => ({
        href: `/templates/${tpl.slug}`,
        label: tpl.title,
    })),
}));

const routes = [
    {
        title: "Getting Started",
        links: [
            { href: "/docs", label: "Introduction" },
            { href: "/docs/installation", label: "Installation" },
            { href: "/docs/cli", label: "CLI Reference" },
            { href: "/docs/changelog", label: "Changelog" },
        ],
    },
    {
        title: "Architecture & AI",
        links: [
            { href: "/docs/architecture", label: "Architecture" },
            { href: "/docs/ai-integration", label: "AI Integration" },
            { href: "/docs/contributing", label: "Contributing" },
        ],
    },
    {
        title: "UI Components",
        links: [
            { href: "/docs/components", label: "All Components" },
        ],
    },
    ...componentsLinks,
    ...templateLinks,
    {
        title: "Browse",
        links: [
            { href: "/templates", label: "All Templates →" },
        ],
    },
];

export function Sidebar() {
    return (
        <aside className={styles.sidebar}>
            <SidebarClient routes={routes} />
        </aside>
    );
}
