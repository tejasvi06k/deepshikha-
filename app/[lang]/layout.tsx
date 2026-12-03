import type { Metadata, Viewport } from "next";
import { Fraunces, Noto_Sans_Devanagari, Nunito_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import FloatingContact from "@/components/FloatingContact";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import Providers from "@/components/Providers";
import { LANGS, contactInfo, getCopy, isLang, site, type Lang } from "@/content/site";
import { pageMetadata } from "@/lib/meta";
import "../globals.css";

const nunito = Nunito_Sans({ subsets: ["latin"], variable: "--font-nunito", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], style: ["italic"], variable: "--font-fraunces", display: "swap" });
// Devanagari for Hindi pages. Not preloaded, so English pages never pay for it.
const deva = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-deva",
  display: "swap",
  preload: false,
});

export const dynamicParams = false;
export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = getCopy(lang);
  return {
    metadataBase: new URL(site.url),
    applicationName: site.name,
    ...pageMetadata(lang, "/", t.meta.title, t.meta.description),
    title: { default: t.meta.title, template: `%s | ${site.name}` },
    twitter: { card: "summary", title: t.meta.title, description: t.meta.description, images: ["/logo.png"] },
  };
}

export const viewport: Viewport = { themeColor: "#0C4A3B", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: site.fullName,
  alternateName: site.name,
  url: site.url,
  logo: `${site.url}${site.logo.src}`,
  description: "Care, education and rehabilitation for children with special needs, Ranchi, Jharkhand.",
  email: contactInfo.email,
  parentOrganization: { "@type": "Organization", name: site.unitOf },
  award: "Best NGO Award, 2009",
  areaServed: "Jharkhand, India",
  inLanguage: ["en", "hi"],
  sameAs: [site.social.facebook, site.social.instagram],
  location: contactInfo.offices.map((o) => ({
    "@type": "Place",
    name: o.id === "head" ? "Head Office" : "Special School",
    telephone: o.phones.map((p) => p.tel),
    address: {
      "@type": "PostalAddress",
      streetAddress: o.lines.slice(0, -1).join(", "),
      addressLocality: "Ranchi",
      addressRegion: "Jharkhand",
      postalCode: o.postalCode,
      addressCountry: "IN",
    },
  })),
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "general enquiries",
      email: contactInfo.email,
      telephone: contactInfo.offices[0].phones[0].tel,
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
  ],
};

/** Applies saved text-size / contrast choice before first paint. */
const a11yBoot = `try{var s=JSON.parse(localStorage.getItem("ds-a11y")||"null");if(s){var r=document.documentElement;if(s.size)r.style.fontSize=["100%","112.5%","125%"][s.size]||"";if(s.contrast)r.setAttribute("data-contrast","high")}}catch(e){}`;

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  if (!isLang(raw)) notFound();
  const lang = raw as Lang;
  const t = getCopy(lang);

  return (
    <html
      lang={lang === "hi" ? "hi-IN" : "en-IN"}
      className={`${nunito.variable} ${fraunces.variable} ${deva.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: a11yBoot }} />
      </head>
      <body>
        <a
          href="#main"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-lime px-5 py-3 font-bold text-ink shadow-lg transition-transform focus:translate-y-0"
        >
          {t.ui.skip}
        </a>
        <Providers lang={lang} t={t}>
          <Nav />
          <main id="main">{children}</main>
          <Footer lang={lang} />
          <FloatingContact />
        </Providers>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
