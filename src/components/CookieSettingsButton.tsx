"use client";

import { OPEN_BANNER_EVENT } from "@/lib/consent";

export default function CookieSettingsButton({ label }: { label: string }) {
    return (
        <button
            onClick={() => window.dispatchEvent(new Event(OPEN_BANNER_EVENT))}
            className="hover:text-[var(--color-text-main)] transition-colors"
        >
            {label}
        </button>
    );
}
