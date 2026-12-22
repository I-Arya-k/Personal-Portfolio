import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import AppShell from "@/components/AppShell";
import { PROFILE, SITE_URL } from "@/data/profile";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf7f2" },
    { media: "(prefers-color-scheme: dark)", color: "#1b1917" }
  ]
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PROFILE.name} — Frontend Developer | UI & Responsive Web Design`,
    template: `%s | ${PROFILE.name}`
  },
  description:
    "Frontend developer in Kathmandu, Nepal building responsive multi-page websites, interactive UIs, and BSc (Hons) IT portfolio projects.",
  keywords: [
    "Arya Khanal",
    "Frontend Developer Nepal",
    "UI Designer Kathmandu",
    "Responsive Web Design",
    "Next.js Portfolio",
    "React Developer"
  ],
  authors: [{ name: PROFILE.name, url: SITE_URL }],
  creator: PROFILE.name,
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg"
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: `${PROFILE.name} Portfolio`,
    title: `${PROFILE.name} — Frontend Developer`,
    description: PROFILE.tagline
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — Frontend Developer`,
    description: PROFILE.tagline
  },
  alternates: {
    canonical: "/"
  }
};

const PRE_PAINT_SCRIPT = `
(function () {
  try {
    var root = document.documentElement;
    var theme = localStorage.getItem("ak-theme");
    if (theme === "dark" || theme === "light") {
      root.setAttribute("data-theme", theme);
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      root.setAttribute("data-theme", "dark");
    } else {
      root.setAttribute("data-theme", "light");
    }
    var accent = localStorage.getItem("ak-accent");
    if (accent === "terracotta" || accent === "sage") {
      root.setAttribute("data-accent", accent);
    }
  } catch (e) {}
})();
`;

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: `${PROFILE.name} — Frontend Developer`,
      description: PROFILE.tagline,
      inLanguage: "en"
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: PROFILE.name,
      jobTitle: PROFILE.role,
      description: PROFILE.shortBio,
      email: `mailto:${PROFILE.email}`,
      telephone: PROFILE.phone,
      url: SITE_URL,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kathmandu",
        addressCountry: "NP"
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Lord Buddha Education Foundation"
      },
      sameAs: [PROFILE.github, PROFILE.linkedin]
    }
  ]
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..500;1,9..144,300..500&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: PRE_PAINT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
      </head>
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
