"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function LandingPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");

    try {
      await new Promise((r) => setTimeout(r, 800));
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("error");
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/20 dark:from-slate-950 dark:via-indigo-950/30 dark:to-purple-950/20 transition-colors duration-300">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-card border-b border-border/50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 via-purple-600 to-cyan-500 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg pulse-glow">
              CS
            </div>
            <div>
              <h1 className="font-bold text-lg gradient-text">2-Day Cyber Essentials</h1>
              <p className="text-xs text-muted-foreground">Weekend Workshop · Hands-on · AI-Powered</p>
            </div>
          </div>
          <nav className="hidden md:flex gap-8 items-center text-sm font-medium">
            <a href="#syllabus" className="text-foreground/80 hover:text-primary transition-colors">Syllabus</a>
            <a href="#gallery" className="text-foreground/80 hover:text-primary transition-colors">Gallery</a>
            <a href="#video" className="text-foreground/80 hover:text-primary transition-colors">Preview</a>
            <Link href="/program" className="text-foreground/80 hover:text-primary transition-colors">Full Program</Link>
            <a href="#contact" className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5">
              Enroll Now
            </a>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-16">
        {/* Hero Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full text-sm font-semibold border border-indigo-200 dark:border-indigo-800">
              <span className="w-2 h-2 bg-indigo-600 dark:bg-indigo-400 rounded-full animate-pulse"></span>
              Next Batch: Every Weekend
            </div>

            <h2 className="text-5xl md:text-6xl font-extrabold leading-tight text-foreground">
              AI-Assisted <span className="gradient-text">Cybersecurity</span> Workshop
            </h2>

            <p className="text-xl text-muted-foreground leading-relaxed">
              Master attacker techniques and defensive skills — accelerated with practical AI.
              Use LLMs and ML models to speed reconnaissance, detect anomalies, and automate
              security tasks — all taught ethically and responsibly.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-white/60 dark:bg-white/5 backdrop-blur-sm border border-indigo-100 dark:border-indigo-900/50 hover-lift">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                  1
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Hands-on AI Labs</h3>
                  <p className="text-sm text-muted-foreground">Prompt engineering, anomaly detection, LLM-assisted reporting</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-white/60 dark:bg-white/5 backdrop-blur-sm border border-purple-100 dark:border-purple-900/50 hover-lift">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-lg flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                  2
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Practical Skills</h3>
                  <p className="text-sm text-muted-foreground">SQLi, XSS, API testing, SIEM basics with AI workflows</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <a href="#contact" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1 font-semibold text-lg">
                Enroll Now
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
              <a href="#syllabus" className="inline-flex items-center gap-2 px-8 py-4 bg-white dark:bg-white/10 border-2 border-gray-200 dark:border-white/10 rounded-xl hover:border-indigo-300 dark:hover:border-indigo-500 transition-all hover:-translate-y-1 font-semibold text-lg shadow-lg text-foreground">
                View Syllabus
              </a>
            </div>

            <p className="text-sm text-muted-foreground flex items-center gap-2">
              <svg className="w-5 h-5 text-indigo-600 dark:text-indigo-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Limited to 20 learners per batch · Certificate included
            </p>
          </div>

          {/* Pricing Card */}
          <aside className="glass-card rounded-2xl p-8 hover-lift">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-foreground">Fast Facts</h3>
                <p className="text-muted-foreground mt-1">2 days · 16 hours · AI mini-labs</p>
              </div>
              <div className="text-right">
                <div className="text-4xl font-bold gradient-text">₹1,999</div>
                <div className="text-sm text-muted-foreground">Early bird price</div>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              {[
                "Live demos + pre-recorded videos",
                "Hands-on AI lab guide & cheat sheets",
                "Mini project & LLM-assisted report template",
                "Certificate of completion",
                "Lifetime community access"
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-indigo-600 dark:text-indigo-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-foreground/90">{item}</span>
                </div>
              ))}
            </div>

            <a href="#contact" className="block w-full text-center px-6 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 font-semibold text-lg">
              Reserve Your Seat
            </a>
          </aside>
        </section>

        {/* Gallery */}
        <section id="gallery" className="mb-24">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold mb-4 text-foreground">Workshop Gallery</h3>
            <p className="text-xl text-muted-foreground">Snapshots from past workshops and demo labs</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="rounded-2xl overflow-hidden bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/20 dark:to-purple-900/20 aspect-video hover-lift group">
                <img
                  src={`https://source.unsplash.com/800x600/?cybersecurity,technology&sig=${i}`}
                  alt={`Workshop ${i + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Syllabus */}
        <section id="syllabus" className="mb-24">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold mb-4 text-foreground">2-Day Syllabus (Hands-on + AI)</h3>
            <p className="text-xl text-muted-foreground">Comprehensive curriculum designed for maximum impact</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Day 1 */}
            <div className="glass-card rounded-2xl p-8 hover-lift">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold">
                  D1
                </div>
                <h4 className="text-2xl font-bold text-foreground">Day 1 — Offensive Basics + AI</h4>
              </div>

              <ul className="space-y-4 text-foreground/80">
                {[
                  "Lab setup: VirtualBox, Kali, DVWA",
                  "Recon: Nmap & enumeration",
                  "Web Attacks: SQLi, XSS, Broken Auth",
                  "Burp Suite basics + hands-on",
                  "AI for Offensive Help (Ethical use): LLMs for reconnaissance, fuzzing, and reporting"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-6 h-6 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 rounded-lg flex items-center justify-center font-bold text-sm flex-shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Day 2 */}
            <div className="glass-card rounded-2xl p-8 hover-lift">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-cyan-500 rounded-xl flex items-center justify-center text-white font-bold">
                  D2
                </div>
                <h4 className="text-2xl font-bold text-foreground">Day 2 — Defensive + AI Detection</h4>
              </div>

              <ul className="space-y-4 text-foreground/80">
                {[
                  "Network basics: Firewalls, IDS",
                  "Logs & SIEM intro",
                  "API testing with Postman",
                  "Mini pentest report & certification",
                  "AI for Defense: Anomaly detection, ML for log analysis, incident summaries"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-6 h-6 bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-400 rounded-lg flex items-center justify-center font-bold text-sm flex-shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* AI Mini Labs */}
          <div className="glass-card rounded-2xl p-8 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30">
            <h4 className="text-2xl font-bold mb-4 text-foreground">AI-Focused Mini Labs (Included)</h4>
            <p className="text-muted-foreground mb-8">
              Interactive demos: Try lightweight Jupyter-Lite notebooks for anomaly detection
              and prompt-engineering playgrounds (read-only demo).
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-slate-900 rounded-xl overflow-hidden border-2 border-indigo-200 dark:border-indigo-800 hover-lift">
                <div className="p-6 border-b border-indigo-100 dark:border-indigo-800 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20">
                  <h5 className="font-bold text-lg text-foreground">Jupyter-Lite Anomaly Demo</h5>
                  <p className="text-sm text-muted-foreground mt-1">Run a tiny model on sample logs (CPU only)</p>
                </div>
                <div className="aspect-video bg-gray-900 flex items-center justify-center">
                  <div className="text-center text-gray-400">
                    <svg className="w-16 h-16 mx-auto mb-2" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
                    </svg>
                    <p className="text-sm">Interactive Demo</p>
                  </div>
                </div>
                <div className="p-4 text-sm text-muted-foreground">
                  Sandboxed demo powered by JupyterLite. Enrolled students get full access.
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 rounded-xl overflow-hidden border-2 border-purple-200 dark:border-purple-800 hover-lift">
                <div className="p-6 border-b border-purple-100 dark:border-purple-800 bg-gradient-to-r from-purple-50 to-cyan-50 dark:from-purple-900/20 dark:to-cyan-900/20">
                  <h5 className="font-bold text-lg text-foreground">Prompt Engineering Playground</h5>
                  <p className="text-sm text-muted-foreground mt-1">Safe prompt templates for log summarization</p>
                </div>
                <div className="aspect-video bg-gray-900 flex items-center justify-center">
                  <div className="text-center text-gray-400">
                    <svg className="w-16 h-16 mx-auto mb-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                    <p className="text-sm">Interactive Demo</p>
                  </div>
                </div>
                <div className="p-4 text-sm text-muted-foreground">
                  Demo is read-only. Enrolled students receive editable notebooks.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Video Preview */}
        <section id="video" className="mb-24">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold mb-4 text-foreground">Workshop Preview</h3>
            <p className="text-xl text-muted-foreground">Watch a short preview — tools walkthrough and lab highlights</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-black rounded-2xl overflow-hidden aspect-video shadow-2xl border border-gray-800">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                title="Workshop preview"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="glass-card rounded-2xl p-8">
              <h4 className="text-2xl font-bold mb-6 text-foreground">What You'll Get</h4>
              <ul className="space-y-4 mb-8">
                {[
                  "Step-by-step lab guide",
                  "Recording & slides",
                  "Certificate of completion",
                  "Lifetime community access"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-foreground/80">
                    <svg className="w-5 h-5 text-indigo-600 dark:text-indigo-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>

              <a href="#contact" className="block w-full text-center px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 font-semibold">
                Book a Seat
              </a>
            </div>
          </div>
        </section>

        {/* Contact / Enroll Form */}
        <section id="contact" className="mb-24">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold mb-4 text-foreground">Enroll / Contact</h3>
            <p className="text-xl text-muted-foreground">Drop your details — we'll contact you with batch dates and payment options</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-8 space-y-6">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Full Name</label>
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-slate-900 text-foreground focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:focus:ring-indigo-900 transition-all outline-none"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Email</label>
                <input
                  required
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-slate-900 text-foreground focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:focus:ring-indigo-900 transition-all outline-none"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Message (optional)</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-slate-900 text-foreground focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:focus:ring-indigo-900 transition-all outline-none resize-none"
                  placeholder="Any questions or special requirements?"
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full px-6 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 font-semibold text-lg disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === "sending" ? "Sending..." : "Send Enquiry"}
              </button>

              {status === "success" && (
                <div className="p-4 bg-green-50 dark:bg-green-900/20 border-2 border-green-200 dark:border-green-800 rounded-xl text-green-700 dark:text-green-300 text-center font-medium">
                  Thanks — we will contact you shortly!
                </div>
              )}
              {status === "error" && (
                <div className="p-4 bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-300 text-center font-medium">
                  Something went wrong. Please try again.
                </div>
              )}

              <p className="text-sm text-muted-foreground text-center">
                Or email us at{" "}
                <a href="mailto:hello@cyberworkshop.example" className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline">
                  hello@cyberworkshop.example
                </a>
              </p>
            </form>

            <aside className="glass-card rounded-2xl p-8">
              <h4 className="text-2xl font-bold mb-4 text-foreground">Need Group Discounts?</h4>
              <p className="text-muted-foreground mb-8">
                We offer discounted pricing for teams of 3 or more. Email us with details
                and we will send a tailored quote.
              </p>

              <div className="mb-8">
                <h5 className="text-xl font-bold mb-4 text-foreground">FAQ</h5>
                <dl className="space-y-6">
                  <div>
                    <dt className="font-semibold text-foreground mb-2">Do I need prior experience?</dt>
                    <dd className="text-muted-foreground">
                      No — the workshop starts from basics. Developers and sysadmins will get extra value.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-foreground mb-2">What do I need?</dt>
                    <dd className="text-muted-foreground">
                      A laptop, 8GB RAM (recommended), and an internet connection.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-foreground mb-2">Is the certificate recognized?</dt>
                    <dd className="text-muted-foreground">
                      Yes, you'll receive a certificate of completion that demonstrates your hands-on cybersecurity skills.
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="p-6 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-xl border-2 border-indigo-100 dark:border-indigo-800">
                <h5 className="font-bold mb-2 text-foreground">🎯 Limited Time Offer</h5>
                <p className="text-sm text-muted-foreground">
                  Early bird pricing ends soon. Reserve your seat today and save ₹500!
                </p>
              </div>
            </aside>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-900 via-indigo-900 to-purple-900 text-white py-12">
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
