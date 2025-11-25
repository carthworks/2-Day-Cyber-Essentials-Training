import React from "react";

export default function ProgramPage() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <main className="max-w-6xl mx-auto p-6">
        <header className="mb-8">
          <h1 className="text-3xl md:text-4xl font-extrabold">2-Day (16-Hour) Cybersecurity + AI Programme</h1>
          <p className="mt-2 text-gray-600">A holistic, instructor-ready schedule with timings, outcomes, hands-on activities and AI add-ons — designed for weekend bootcamps.</p>
        </header>

        <section className="grid gap-6">
          <article className="bg-white rounded-xl shadow p-6">
            <h2 className="text-2xl font-semibold">Day 1 — Offensive Security + AI Assist (8 Hours)</h2>
            <p className="mt-2 text-sm text-gray-600">Goal: Build cyber lab → learn recon → exploit vulnerabilities → use AI ethically to accelerate analysis & documentation.</p>

            <div className="mt-4 space-y-4">
              <div>
                <h3 className="font-semibold">09:00 — 10:00 — Cyber Lab Setup & Foundations</h3>
                <ul className="list-disc ml-5 mt-2 text-sm text-gray-700">
                  <li>VirtualBox & Kali setup, DVWA, Burp proxy configuration</li>
                  <li>Outcome: Running offensive lab</li>
                  <li>AI Add-on: Summarize DVWA interface, safe prompting guidance</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold">10:00 — 11:15 — Reconnaissance (Footprinting & Scanning)</h3>
                <ul className="list-disc ml-5 mt-2 text-sm text-gray-700">
                  <li>Nmap scans, service enumeration, attack surface discovery</li>
                  <li>Hands-on: Scan vulnerable server and interpret results</li>
                  <li>AI Add-on: Convert recon results to structured notes</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold">11:15 — 13:00 — Web Application Hacking (Core Attacks)</h3>
                <ul className="list-disc ml-5 mt-2 text-sm text-gray-700">
                  <li>SQLi, XSS, Broken Auth, input validation</li>
                  <li>Hands-on: DVWA labs, Burp Repeater</li>
                  <li>AI Add-on: Generate sanitized test payloads, rewrite findings professionally</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold">13:00 — 14:00 — Lunch</h3>
              </div>

              <div>
                <h3 className="font-semibold">14:00 — 15:00 — Burp Suite Practitioner Session</h3>
                <ul className="list-disc ml-5 mt-2 text-sm text-gray-700">
                  <li>Proxy, Repeater, Decoder, Intruder (demo)</li>
                  <li>Hands-on: Modify and replay login requests</li>
                  <li>AI Add-on: Convert Burp flow into summarized attack chain</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold">15:00 — 17:00 — AI for Offensive Security (Ethical Use Only)</h3>
                <ul className="list-disc ml-5 mt-2 text-sm text-gray-700">
                  <li>LLM-assisted recon summaries, documentation automation, safe guardrails</li>
                  <li>Hands-on: Use AI to format findings into pentest structure</li>
                </ul>
              </div>
            </div>
          </article>

          <article className="bg-white rounded-xl shadow p-6">
            <h2 className="text-2xl font-semibold">Day 2 — Defensive Security + AI Detection & Reporting (8 Hours)</h2>
            <p className="mt-2 text-sm text-gray-600">Goal: Learn SOC skills → logs → SIEM → API testing → anomaly detection → produce a professional report.</p>

            <div className="mt-4 space-y-4">
              <div>
                <h3 className="font-semibold">09:00 — 10:00 — Network Security Foundations</h3>
                <ul className="list-disc ml-5 mt-2 text-sm text-gray-700">
                  <li>Firewalls, IDS/IPS, packet flow, misconfigurations</li>
                  <li>Hands-on: Create firewall rules and test blocking</li>
                  <li>AI Add-on: Analyze blocked traffic logs</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold">10:00 — 11:30 — Logs & SIEM Fundamentals</h3>
                <ul className="list-disc ml-5 mt-2 text-sm text-gray-700">
                  <li>Syslog, event logging, IOC identification, correlation rules</li>
                  <li>Hands-on: Analyze sample logs and detect brute-force</li>
                  <li>AI Add-on: Convert logs into timelines and summaries</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold">11:30 — 13:00 — API Security Testing with Postman</h3>
                <ul className="list-disc ml-5 mt-2 text-sm text-gray-700">
                  <li>Tokens, JWT, OWASP API Top 10, BOLA testing</li>
                  <li>Hands-on: Test login API, tamper tokens, check authorization</li>
                  <li>AI Add-on: Generate API test cases and organize notes</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold">13:00 — 14:00 — Lunch</h3>
              </div>

              <div>
                <h3 className="font-semibold">14:00 — 16:00 — AI for Defense — Anomaly Detection & ML Mini-Labs</h3>
                <ul className="list-disc ml-5 mt-2 text-sm text-gray-700">
                  <li>Intro to anomaly detection, supervised vs unsupervised learning, JupyterLite demo</li>
                  <li>Hands-on: Run ML script on sample logs and interpret flags</li>
                  <li>AI Add-on: Auto-generate remediation steps and summaries</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold">16:00 — 17:00 — Mini Pentest Report + Certification</h3>
                <ul className="list-disc ml-5 mt-2 text-sm text-gray-700">
                  <li>Deliverable: 2 findings, 1 API issue, 1 log anomaly</li>
                  <li>AI Add-on: Improve writing and structure; NOT allowed to generate exploit code</li>
                  <li>Certification upon completion</li>
                </ul>
              </div>
            </div>
          </article>

          <aside className="bg-white rounded-xl shadow p-6">
            <h3 className="text-xl font-semibold">Student Deliverables & Resources</h3>
            <ul className="list-disc ml-5 mt-3 text-sm text-gray-700">
              <li>Lab Setup Guide (PDF)</li>
              <li>Web Security Notes & Cheat-sheets</li>
              <li>AI Prompt Pack (security-friendly)</li>
              <li>API Testing Checklist & SIEM Log Pack</li>
              <li>Mini Pentest Report Template & Certificate</li>
            </ul>

            <div className="mt-4 text-sm text-gray-600">
              <strong>Next steps:</strong> Generate Instructor Handbook, Student Workbook or Slide Deck? Click below to request.
            </div>
          </aside>

          <footer className="text-center text-sm text-gray-500 py-8">© {new Date().getFullYear()} 2-Day Cyber Essentials · Designed by Karthikeyan</footer>
        </section>
      </main>
    </div>
  );
}
