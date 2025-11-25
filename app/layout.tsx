import type { Metadata } from "next";
import "./globals.css";
import ThemeToggle from "./components/ThemeToggle";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  title: "2-Day Cyber Essentials | AI-Assisted Cybersecurity Workshop",
  description: "Master cybersecurity with our intensive 2-day weekend workshop. Learn offensive & defensive techniques, AI-powered security tools, penetration testing, SIEM, and more. Hands-on labs, certification included. ₹1,999 early bird pricing.",
  keywords: ["cybersecurity training", "AI security", "penetration testing", "ethical hacking", "SIEM", "weekend workshop", "cyber security course"],
  authors: [{ name: "Karthikeyan" }],
  openGraph: {
    title: "2-Day Cyber Essentials | AI-Assisted Cybersecurity Workshop",
    description: "Master cybersecurity in just 2 days with hands-on AI-powered training",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        {children}
        <ThemeToggle />
        <Analytics />
      </body>
    </html>
  );
}
