"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
    const [theme, setTheme] = useState<"cyber" | "sunset">("cyber");
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        // Check for saved theme preference or default to 'cyber'
        const savedTheme = localStorage.getItem("theme") as "cyber" | "sunset" || "cyber";
        setTheme(savedTheme);
        applyTheme(savedTheme);
    }, []);

    const applyTheme = (newTheme: "cyber" | "sunset") => {
        const root = document.documentElement;
        if (newTheme === "sunset") {
            root.setAttribute("data-theme", "sunset");
            root.classList.add("dark");
        } else {
            root.removeAttribute("data-theme");
            root.classList.remove("dark");
        }
    };

    const toggleTheme = () => {
        const newTheme = theme === "cyber" ? "sunset" : "cyber";
        setTheme(newTheme);
        localStorage.setItem("theme", newTheme);
        applyTheme(newTheme);
    };

    // Don't render until mounted to avoid hydration mismatch
    if (!mounted) {
        return null;
    }

    return (
        <button
            onClick={toggleTheme}
            className="theme-toggle group"
            aria-label="Toggle theme"
            title={theme === "cyber" ? "Switch to Sunset theme" : "Switch to Cyber theme"}
        >
            {theme === "cyber" ? (
                // Cyber Blue theme icon (Sun/Light)
                <svg
                    className="w-6 h-6 text-primary transition-transform group-hover:rotate-180 duration-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                </svg>
            ) : (
                // Sunset theme icon (Moon/Dark)
                <svg
                    className="w-6 h-6 text-primary transition-transform group-hover:-rotate-12 duration-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                    />
                </svg>
            )}

            {/* Theme name tooltip */}
            <span className="absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-card border border-border rounded-lg text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-lg">
                {theme === "cyber" ? "🌊 Cyber Blue" : "🌅 Sunset Orange"}
            </span>
        </button>
    );
}
