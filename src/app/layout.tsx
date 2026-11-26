import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PulseDesk - AI Customer Support & Helpdesk Copilot",
  description: "Transform your customer support with AI-powered auto-drafts, smart routing, and real-time analytics. The modern helpdesk for fast-growing teams.",
  keywords: ["AI helpdesk", "customer support", "helpdesk software", "support automation"],
  openGraph: {
    title: "PulseDesk - AI Customer Support & Helpdesk Copilot",
    description: "Transform your customer support with AI-powered auto-drafts, smart routing, and real-time analytics.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-bg text-slate-200 antialiased">
        {children}
      </body>
    </html>
  );
}
