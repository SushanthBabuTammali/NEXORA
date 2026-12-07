import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AppShell } from "@/components/app-shell";
import { ChatWidget } from "@/components/chat-widget";
import { AuthProvider } from "@/lib/auth";
import { RightRail } from "@/components/right-rail";
import { getFeed } from "@/lib/feed";
import { owner, siteUrl } from "@/lib/site";
import { trendsFrom } from "@/lib/trends";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "NEXORA — AI news explained simply", template: "%s · NEXORA" },
  description:
    "Live AI news from OpenAI, Google DeepMind, Anthropic, The Verge and more, explained in simple words anyone can follow. Short videos, explainers and a calmer social feed with no ads.",
  applicationName: "NEXORA",
  keywords: ["AI news", "artificial intelligence", "AI explained simply", "AI for kids", "ChatGPT news", "AI videos", "tech news"],
  authors: [{ name: owner.name, url: owner.github }],
  creator: owner.name,
  alternates: { canonical: "/" },
  openGraph: {
    title: "NEXORA — AI news explained simply",
    description: "Live AI news, reels and videos in one calm, simple feed. Every story explained in plain words.",
    type: "website",
    siteName: "NEXORA",
    locale: "en_GB",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "NEXORA — AI news explained simply",
    description: "Live AI news, reels and videos in one calm, simple feed.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf7" },
    { media: "(prefers-color-scheme: dark)", color: "#09090c" },
  ],
  viewportFit: "cover",
};

// Runs before first paint so the saved theme and motion preference apply without a flash.
const preferencesScript = `(function(){try{var d=document.documentElement;var t=localStorage.getItem('nexora-theme')||'light';var dark=t==='dark'||(t==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);d.classList.toggle('dark',dark);if(localStorage.getItem('nexora-motion')==='paused')d.classList.add('motion-paused');}catch(e){}})();`;

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { items } = await getFeed();
  return (
    <html
      lang="en-GB"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: preferencesScript }} />
      </head>
      <body className="min-h-dvh">
        <AuthProvider>
          <AppShell rail={<RightRail trends={trendsFrom(items)} />}>{children}</AppShell>
          <ChatWidget />
        </AuthProvider>
      </body>
    </html>
  );
}
