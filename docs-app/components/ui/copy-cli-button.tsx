"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function CopyCLIButton({ slug }: { slug: string }) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        const cmd = `npx @csedge-foundry/ui@latest add template ${slug}`;
        await navigator.clipboard.writeText(cmd);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <Button
            size="sm"
            onClick={handleCopy}
            style={{ width: '100%', position: 'relative' }}
        >
            {copied ? "Copied!" : "CLI Add"}
        </Button>
    );
}
