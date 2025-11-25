import React, { useState } from "react";

export default function LandingPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<null | "idle" | "sending" | "success" | "error">("idle");

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");

    // Client-side demo submit. Replace with your API endpoint or Netlify/Formspree as needed.
    try {
      // Example: send to an API route. Currently we just simulate success.
      await new Promise((r) => setTimeout(r, 800));
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("error");
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 antialiased">
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-violet-500 rounded-lg flex items-center justify-center text-white font-bold">CS</div>
            <div>
              <h1 className="font-semibold">2-Day Cyber Essentials</h1>
              <p className="text-xs text-gray-500">Weekend workshop · Hands-on · Certificate</p>
            </div>
          </div>
          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#syllabus" className="hover:text-indigo-600">Syllabus</a>
            <a href="#gallery" className="hover:text-indigo-600">Gallery</a>
            <a href="#video" className="hover:text-indigo-600">Preview</a>
            <a href="#contact" className="text-white bg-indigo-600 px-4 py-2 rounded-md shadow hover:bg-indigo-700">Enroll</a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">AI-Assisted 2-Day Cybersecurity Workshop</h2>
            <p className="mt-4 text-gray-700">Learn attacker techniques and defensive skills — accelerated with practical AI. Use LLMs and tiny ML models to speed reconnaissance, detect anomalies in logs, draft reports, and automate repetitive tasks — all taught ethically and responsibly.</p>

            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <li className="flex items-start gap-3">
                <div className="mt-1 w-8 h-8 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center font-semibold">1</div>
                <div>
                  <div className="font-medium">Hands-on AI Labs</div>
                  <div className="text-sm text-gray-500">Prompt engineering, anomaly detection demo, LLM-assisted reporting</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 w-8 h-8 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center font-semibold">2</div>
                <div>
                  <div className="font-medium">Practical Offensive & Defensive Skills</div>
                  <div className="text-sm text-gray-500">SQLi, XSS, API testing, SIEM basics — with AI workflows</div>
                </div>
              </li>
            </ul>

            <div className="mt-8 flex gap-4">
              <a href="#contact" className="inline-flex items-center gap-2 bg-indigo-600 text-white px-5 py-3 rounded-lg shadow hover:bg-indigo-700">Enroll Now</a>
              <a href="#syllabus" className="inline-flex items-center gap-2 border border-gray-200 px-5 py-3 rounded-lg hover:bg-gray-100">View Syllabus</a>
            </div>

            <div className="mt-6 text-xs text-gray-500">Next batch: Every weekend · Seats limited to 20 learners per batch.</div>
          </div>

          {/* right column: quick facts + CTA card */}
          <aside className="bg-white rounded-xl shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">Fast facts</h3>
                <p className="text-sm text-gray-500">2 days · 8 hours · Certificate · AI mini-labs included</p>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold">₹1,999</div>
                <div className="text-xs text-gray-400">Early bird price — AI module included</div>
              </div>
            </div>

            <ul className="mt-4 space-y-3 text-sm text-gray-600">
              <li>Live demos + pre-recorded videos</li>
              <li>Hands-on AI lab guide & cheat sheets</li>
              <li>Mini project, LLM-assisted report template & certificate</li>
            </ul>

            <div className="mt-6">
              <a href="#contact" className="block text-center bg-indigo-600 text-white px-4 py-2 rounded-md">Reserve Your Seat</a>
            </div>
          </aside>
        </section>

        {/* GALLERY */}
        <section id="gallery" className="mt-14">
          <h3 className="text-2xl font-semibold">Workshop Gallery</h3>
          <p className="mt-2 text-gray-600">Snapshots from past workshops and demo labs.</p>

          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="rounded-lg overflow-hidden bg-gray-100 aspect-video">
                <img
                  src={`https://source.unsplash.com/collection/982711/800x600?sig=${i}`}
                  alt={`workshop ${i + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </section>

        {/* SYLLABUS */}
        <section id="syllabus" className="mt-14">
          <h3 className="text-2xl font-semibold">2-Day Syllabus (Hands-on + AI)</h3>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow p-6">
              <h4 className="font-semibold">Day 1 — Offensive Basics + AI Assist</h4>
              <ol className="mt-3 space-y-2 text-sm text-gray-700">
                <li className="flex gap-3"><span className="font-bold">•</span> Lab setup: VirtualBox, Kali, DVWA</li>
                <li className="flex gap-3"><span className="font-bold">•</span> Recon: Nmap & enumeration</li>
                <li className="flex gap-3"><span className="font-bold">•</span> Web Attacks: SQLi, XSS, Broken Auth</li>
                <li className="flex gap-3"><span className="font-bold">•</span> Burp Suite basics + hands-on</li>
                <li className="flex gap-3"><span className="font-bold">•</span> <strong>AI for Offensive Help (Ethical use)</strong>: using LLMs to summarize app behavior, generate safe fuzzing inputs, automate reconnaissance notes, and speed up reporting — with responsible guardrails.</li>
              </ol>
            </div>

            <div className="bg-white rounded-xl shadow p-6">
              <h4 className="font-semibold">Day 2 — Defensive, AI Detection & Reporting</h4>
              <ol className="mt-3 space-y-2 text-sm text-gray-700">
                <li className="flex gap-3"><span className="font-bold">•</span> Network basics: Firewalls, IDS</li>
                <li className="flex gap-3"><span className="font-bold">•</span> Logs & SIEM intro</li>
                <li className="flex gap-3"><span className="font-bold">•</span> API testing with Postman</li>
                <li className="flex gap-3"><span className="font-bold">•</span> Mini pentest report & certification</li>
                <li className="flex gap-3"><span className="font-bold">•</span> <strong>AI for Defense</strong>: anomaly detection basics, using open-source ML models for log analysis, integrating simple ML alerts with SIEM, and using LLMs to draft incident summaries and remediation steps safely.</li>
              </ol>
            </div>

            <div className="md:col-span-2 bg-gradient-to-r from-indigo-50 to-white rounded-xl p-6 border border-gray-100">
              <h4 className="font-semibold">AI-Focused Mini Labs (Included)</h4>
              <p className="mt-2 text-sm text-gray-600">Interactive demo: try a lightweight Jupyter‑Lite notebook that runs an anomaly detection snippet on sample logs and a prompt‑engineering playground (read-only demo).</p>

              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-lg overflow-hidden bg-white border">
                  <div className="p-3 border-b">
                    <div className="font-medium">Jupyter‑Lite Anomaly Demo</div>
                    <div className="text-xs text-gray-500">Run a tiny model on sample logs (CPU only)</div>
                  </div>
                  <iframe
                    title="JupyterLite Anomaly Demo"
                    src="https://jupyterlite.github.io/demo/?path=examples/"
                    className="w-full h-64"
                  />
                  <div className="p-3 text-sm text-gray-600">This is a sandboxed demo powered by JupyterLite. For interactive exercises we provide a hosted notebook link after enrollment.</div>
                </div>

                <div className="rounded-lg overflow-hidden bg-white border">
                  <div className="p-3 border-b">
                    <div className="font-medium">Prompt Engineering Playground (Read-only)</div>
                    <div className="text-xs text-gray-500">Try safe prompt templates for log summarization and report drafting</div>
                  </div>
                  <iframe
                    title="Prompt Playground"
                    src="https://jupyterlite.github.io/demo/?path=examples/prompts.ipynb"
                    className="w-full h-64"
                  />
                  <div className="p-3 text-sm text-gray-600">Demo is read-only. Enrolled students receive an editable notebook hosted privately for hands-on labs.</div>
                </div>
              </div>

              <div className="mt-4 text-sm text-gray-700">
                <a href="https://jupyterlite.github.io/demo/" target="_blank" rel="noreferrer" className="text-indigo-600">Open full Jupyter‑Lite demo</a>
                <span className="text-gray-500"> • </span>
                <a href="#contact" className="text-indigo-600">Request editable lab access after enrollment</a>
              </div>
            </div>
          </div>
        </section>

        {/* Video Preview */}
        <section id="video" className="mt-14">
          <h3 className="text-2xl font-semibold">Workshop Preview</h3>
          <p className="mt-2 text-gray-600">Watch a short preview of the workshop — tools walkthrough and lab highlights.</p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            <div className="md:col-span-2 bg-black rounded-lg overflow-hidden aspect-video">
              {/* Replace the src with your YouTube or self-hosted video */}
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                title="Workshop preview"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="bg-white rounded-lg shadow p-4">
              <h4 className="font-semibold">What you will get</h4>
              <ul className="mt-3 text-sm text-gray-700 space-y-2">
                <li>Step-by-step lab guide</li>
                <li>Recording & slides</li>
                <li>Certificate of completion</li>
                <li>Lifetime access to community</li>
              </ul>

              <div className="mt-6">
                <a href="#contact" className="block text-center bg-indigo-600 text-white px-4 py-2 rounded-md">Book a Seat</a>
              </div>
            </div>
          </div>
        </section>

        {/* Contact / Enroll Form */}
        <section id="contact" className="mt-14 mb-20">
          <h3 className="text-2xl font-semibold">Enroll / Contact</h3>
          <p className="mt-2 text-gray-600">Drop your details — we'll contact you with batch dates and payment options.</p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-xl shadow">
              <div>
                <label className="block text-sm font-medium text-gray-700">Full name</label>
                <input required name="name" value={form.name} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-200 shadow-sm p-2" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <input required name="email" type="email" value={form.email} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-200 shadow-sm p-2" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Message (optional)</label>
                <textarea name="message" value={form.message} onChange={handleChange} rows={4} className="mt-1 block w-full rounded-md border-gray-200 shadow-sm p-2" />
              </div>

              <div className="flex items-center gap-3">
                <button type="submit" disabled={status === "sending"} className="bg-indigo-600 text-white px-4 py-2 rounded-md shadow disabled:opacity-60">{status === "sending" ? "Sending..." : "Send Enquiry"}</button>
                <div className="text-sm text-gray-500">Or email us at <a href="mailto:hello@cyberworkshop.example" className="text-indigo-600">hello@cyberworkshop.example</a></div>
              </div>

              {status === "success" && <div className="text-sm text-green-600">Thanks — we will contact you shortly.</div>}
              {status === "error" && <div className="text-sm text-red-600">Something went wrong. Please try again.</div>}
            </form>

            <aside className="bg-white rounded-xl shadow p-6">
              <h4 className="font-semibold">Need group discounts?</h4>
              <p className="mt-2 text-sm text-gray-600">We offer discounted pricing for teams of 3 or more. Email us with details and we will send a tailored quote.</p>

              <div className="mt-6">
                <h5 className="font-medium">FAQ</h5>
                <dl className="mt-3 text-sm text-gray-700 space-y-2">
                  <div>
                    <dt className="font-semibold">Do I need prior experience?</dt>
                    <dd className="text-gray-600">No — the workshop starts from basics. Developers and sysadmins will get extra value.</dd>
                  </div>
                  <div>
                    <dt className="font-semibold">What do I need?</dt>
                    <dd className="text-gray-600">A laptop, 8GB RAM (recommended), and an internet connection.</dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        </section>

        <footer className="text-center text-sm text-gray-500 py-8">© {new Date().getFullYear()} 2-Day Cyber Essentials · Designed by Karthikeyan</footer>
      </main>
    </div>
  );
}
