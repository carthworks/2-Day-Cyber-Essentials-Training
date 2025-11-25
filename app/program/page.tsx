"use client";

import React from "react";
import Link from "next/link";

export default function ProgramPage() {
    const day1Sessions = [
        {
            time: "09:00 — 10:00",
            title: "Cyber Lab Setup & Foundations",
            topics: [
                "VirtualBox & Kali setup, DVWA, Burp proxy configuration",
                "Outcome: Running offensive lab",
                "AI Add-on: Summarize DVWA interface, safe prompting guidance"
            ]
        },
        {
            time: "10:00 — 11:15",
            title: "Reconnaissance (Footprinting & Scanning)",
            topics: [
                "Nmap scans, service enumeration, attack surface discovery",
                "Hands-on: Scan vulnerable server and interpret results",
                "AI Add-on: Convert recon results to structured notes"
            ]
        },
        {
            time: "11:15 — 13:00",
            title: "Web Application Hacking (Core Attacks)",
            topics: [
                "SQLi, XSS, Broken Auth, input validation",
                "Hands-on: DVWA labs, Burp Repeater",
                "AI Add-on: Generate sanitized test payloads, rewrite findings professionally"
            ]
        },
        {
            time: "13:00 — 14:00",
            title: "Lunch Break",
            topics: []
        },
        {
            time: "14:00 — 15:00",
            title: "Burp Suite Practitioner Session",
            topics: [
                "Proxy, Repeater, Decoder, Intruder (demo)",
                "Hands-on: Modify and replay login requests",
                "AI Add-on: Convert Burp flow into summarized attack chain"
            ]
        },
        {
            time: "15:00 — 17:00",
            title: "AI for Offensive Security (Ethical Use Only)",
            topics: [
                "LLM-assisted recon summaries, documentation automation, safe guardrails",
                "Hands-on: Use AI to format findings into pentest structure"
            ]
        }
    ];

    const day2Sessions = [
        {
            time: "09:00 — 10:00",
            title: "Network Security Foundations",
            topics: [
                "Firewalls, IDS/IPS, packet flow, misconfigurations",
                "Hands-on: Create firewall rules and test blocking",
                "AI Add-on: Analyze blocked traffic logs"
            ]
        },
        {
            time: "10:00 — 11:30",
            title: "Logs & SIEM Fundamentals",
            topics: [
                "Syslog, event logging, IOC identification, correlation rules",
                "Hands-on: Analyze sample logs and detect brute-force",
                "AI Add-on: Convert logs into timelines and summaries"
            ]
        },
        {
            time: "11:30 — 13:00",
            title: "API Security Testing with Postman",
            topics: [
                "Tokens, JWT, OWASP API Top 10, BOLA testing",
                "Hands-on: Test login API, tamper tokens, check authorization",
                "AI Add-on: Generate API test cases and organize notes"
            ]
        },
        {
            time: "13:00 — 14:00",
            title: "Lunch Break",
            topics: []
        },
        {
            time: "14:00 — 16:00",
            title: "AI for Defense — Anomaly Detection & ML Mini-Labs",
            topics: [
                "Intro to anomaly detection, supervised vs unsupervised learning, JupyterLite demo",
                "Hands-on: Run ML script on sample logs and interpret flags",
                "AI Add-on: Auto-generate remediation steps and summaries"
            ]
        },
        {
            time: "16:00 — 17:00",
            title: "Mini Pentest Report + Certification",
            topics: [
                "Deliverable: 2 findings, 1 API issue, 1 log anomaly",
                "AI Add-on: Improve writing and structure; NOT allowed to generate exploit code",
                "Certification upon completion"
            ]
        }
    ];

    const deliverables = [
        "Lab Setup Guide (PDF)",
        "Web Security Notes & Cheat-sheets",
        "AI Prompt Pack (security-friendly)",
        "API Testing Checklist & SIEM Log Pack",
        "Mini Pentest Report Template & Certificate"
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/20 dark:from-slate-950 dark:via-indigo-950/30 dark:to-purple-950/20 transition-colors duration-300">
            {/* Header */}
            <header className="sticky top-0 z-50 glass-card border-b border-border/50">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                        <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 via-purple-600 to-cyan-500 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg pulse-glow">
                            CS
                        </div>
                        <div>
                            <h1 className="font-bold text-lg gradient-text">2-Day Cyber Essentials</h1>
                            <p className="text-xs text-muted-foreground">Full Program Details</p>
                        </div>
                    </Link>
                    <nav className="hidden md:flex gap-8 items-center text-sm font-medium">
                        <Link href="/" className="text-foreground/80 hover:text-primary transition-colors">Home</Link>
                        <Link href="/#syllabus" className="text-foreground/80 hover:text-primary transition-colors">Syllabus</Link>
                        <Link href="/#contact" className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5">
                            Enroll Now
                        </Link>
                    </nav>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-6 py-16">
                {/* Page Header */}
                <header className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full text-sm font-semibold mb-6 border border-indigo-200 dark:border-indigo-800">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
                        </svg>
                        Complete 16-Hour Program
                    </div>
                    <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-foreground">
                        2-Day (16-Hour) <span className="gradient-text">Cybersecurity + AI</span> Programme
                    </h1>
                    <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                        A holistic, instructor-ready schedule with timings, outcomes, hands-on activities
                        and AI add-ons — designed for weekend bootcamps.
                    </p>
                </header>

                {/* Day 1 */}
                <section className="mb-16">
                    <div className="glass-card rounded-2xl p-8 md:p-12">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-xl">
                                D1
                            </div>
                            <div>
                                <h2 className="text-3xl md:text-4xl font-bold text-foreground">Day 1 — Offensive Security + AI Assist</h2>
                                <p className="text-muted-foreground mt-2">8 Hours · Build cyber lab → learn recon → exploit vulnerabilities → use AI ethically</p>
                            </div>
                        </div>

                        <div className="space-y-6">
                            {day1Sessions.map((session, idx) => (
                                <div
                                    key={idx}
                                    className={`p-6 rounded-xl border-2 transition-all hover-lift ${session.topics.length === 0
                                        ? "bg-gradient-to-r from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20 border-orange-200 dark:border-orange-800"
                                        : "bg-white dark:bg-slate-900/50 border-indigo-100 dark:border-indigo-800"
                                        }`}
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="flex-shrink-0">
                                            <div className="px-4 py-2 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 rounded-lg font-bold text-sm">
                                                {session.time}
                                            </div>
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-xl font-bold text-foreground mb-3">{session.title}</h3>
                                            {session.topics.length > 0 && (
                                                <ul className="space-y-2">
                                                    {session.topics.map((topic, topicIdx) => (
                                                        <li key={topicIdx} className="flex items-start gap-3 text-foreground/80">
                                                            <svg className="w-5 h-5 text-indigo-600 dark:text-indigo-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                                                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                                                            </svg>
                                                            <span>{topic}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Day 2 */}
                <section className="mb-16">
                    <div className="glass-card rounded-2xl p-8 md:p-12">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-cyan-500 rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-xl">
                                D2
                            </div>
                            <div>
                                <h2 className="text-3xl md:text-4xl font-bold text-foreground">Day 2 — Defensive Security + AI Detection</h2>
                                <p className="text-muted-foreground mt-2">8 Hours · Learn SOC skills → logs → SIEM → API testing → anomaly detection → professional report</p>
                            </div>
                        </div>

                        <div className="space-y-6">
                            {day2Sessions.map((session, idx) => (
                                <div
                                    key={idx}
                                    className={`p-6 rounded-xl border-2 transition-all hover-lift ${session.topics.length === 0
                                        ? "bg-gradient-to-r from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20 border-orange-200 dark:border-orange-800"
                                        : "bg-white dark:bg-slate-900/50 border-purple-100 dark:border-purple-800"
                                        }`}
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="flex-shrink-0">
                                            <div className="px-4 py-2 bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 rounded-lg font-bold text-sm">
                                                {session.time}
                                            </div>
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-xl font-bold text-foreground mb-3">{session.title}</h3>
                                            {session.topics.length > 0 && (
                                                <ul className="space-y-2">
                                                    {session.topics.map((topic, topicIdx) => (
                                                        <li key={topicIdx} className="flex items-start gap-3 text-foreground/80">
                                                            <svg className="w-5 h-5 text-purple-600 dark:text-purple-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                                                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                                                            </svg>
                                                            <span>{topic}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Deliverables */}
                <section className="mb-16">
                    <div className="glass-card rounded-2xl p-8 md:p-12 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-xl">
                                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M9 2a2 2 0 00-2 2v8a2 2 0 002 2h6a2 2 0 002-2V6.414A2 2 0 0016.414 5L14 2.586A2 2 0 0012.586 2H9z" />
                                    <path d="M3 8a2 2 0 012-2v10h8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" />
                                </svg>
                            </div>
                            <div>
                                <h2 className="text-3xl md:text-4xl font-bold text-foreground">Student Deliverables & Resources</h2>
                                <p className="text-muted-foreground mt-2">Everything you need to succeed in your cybersecurity journey</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {deliverables.map((item, idx) => (
                                <div key={idx} className="flex items-start gap-4 p-6 bg-white dark:bg-slate-900 rounded-xl border-2 border-indigo-200 dark:border-indigo-800 hover-lift">
                                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold flex-shrink-0">
                                        {idx + 1}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-foreground">{item}</h3>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-8 p-6 bg-white dark:bg-slate-900 rounded-xl border-2 border-cyan-200 dark:border-cyan-800">
                            <h3 className="font-bold text-lg mb-2 text-foreground">🎯 Next Steps</h3>
                            <p className="text-foreground/80">
                                Generate Instructor Handbook, Student Workbook or Slide Deck?
                                <Link href="/#contact" className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline ml-1">
                                    Contact us for custom materials
                                </Link>
                            </p>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="glass-card rounded-2xl p-12 text-center bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 text-white">
                    <h2 className="text-4xl font-bold mb-4">Ready to Start Your Journey?</h2>
                    <p className="text-xl mb-8 text-indigo-100">
                        Join the next batch and become a cybersecurity professional in just 2 days
                    </p>
                    <div className="flex flex-wrap gap-4 justify-center">
                        <Link href="/#contact" className="px-8 py-4 bg-white text-indigo-600 rounded-xl shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1 font-bold text-lg">
                            Enroll Now
                        </Link>
                        <Link href="/" className="px-8 py-4 bg-white/20 backdrop-blur-sm border-2 border-white text-white rounded-xl hover:bg-white/30 transition-all hover:-translate-y-1 font-bold text-lg">
                            Back to Home
                        </Link>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="bg-gradient-to-r from-gray-900 via-indigo-900 to-purple-900 text-white py-12 mt-16">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <div className="mb-6">
                        <div className="inline-flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 bg-gradient-to-br from-indigo-400 to-purple-400 rounded-lg flex items-center justify-center font-bold">
                                CS
                            </div>
                            <span className="text-xl font-bold">2-Day Cyber Essentials</span>
                        </div>
                        <p className="text-gray-300">
                            Empowering the next generation of cybersecurity professionals with AI-powered training
                        </p>
                    </div>
                    <p className="text-gray-400 text-sm">
                        © {new Date().getFullYear()} 2-Day Cyber Essentials · Designed by Karthikeyan
                    </p>
                </div>
            </footer>
        </div>
    );
}
