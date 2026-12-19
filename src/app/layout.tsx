import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, DM_Sans } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { experience } from "@/content/experience";
import { Providers } from "@/components/providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"], display: "swap" });
const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.seo.title, template: `%s — ${site.name}` },
  description: site.seo.description,
  keywords: [...site.seo.keywords],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: site.name,
    title: site.seo.title,
    description: site.seo.description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: site.seo.title, description: site.seo.description },
  robots: { index: true, follow: true },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#030812",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  image: new URL(site.portrait, site.url).toString(),
  jobTitle: site.title,
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
  alumniOf: { "@type": "CollegeOrUniversity", name: site.education.school },
  worksFor: { "@type": "Organization", name: experience[0]?.company },
  sameAs: [site.links.linkedin, site.links.github],
  knowsAbout: ["C#", ".NET", "ASP.NET Core", "Entity Framework Core", "React", "TypeScript", "SQL Server", "PostgreSQL", "MongoDB", "Redis", "Microsoft Azure", "REST API design", "Clean Architecture"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${bodoni.variable} antialiased`} data-motion="running">
      <body className="min-h-dvh">
        {/* Intro curtain — pure CSS, removes itself, never blocks clicks */}
        <div className="intro pointer-events-none fixed inset-0 z-[90] grid place-items-center bg-night-950" aria-hidden="true">
          <div className="absolute inset-0 bg-[radial-gradient(50%_50%_at_50%_45%,rgb(45_108_255/0.18),transparent)]" />
          <div className="relative text-center">
            <p className="intro-name font-display text-4xl tracking-[-0.02em] text-fg sm:text-5xl">
              Waseem Zia<span className="text-ice">.</span>
            </p>
            <div className="mx-auto mt-5 h-px w-40 overflow-hidden bg-line-strong">
              <div className="intro-bar h-full bg-ice" />
            </div>
          </div>
        </div>

        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-ice focus:px-4 focus:py-2 focus:text-night-950"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <Providers>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
