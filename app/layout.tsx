import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const siteUrl = "https://maxngyewjin.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Max Ng Yew Jin — Marketing Professional & Systems Builder",
  description:
    "Interactive portfolio showcasing growth marketing, systems building, and operational tools. Built from scratch by Max Ng Yew Jin, Singapore.",
  keywords: [
    "Max Ng Yew Jin",
    "marketing professional",
    "systems builder",
    "growth marketing",
    "Singapore",
    "digital marketing",
    "SEO",
    "operations",
  ],
  authors: [{ name: "Max Ng Yew Jin" }],
  creator: "Max Ng Yew Jin",
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Max Ng Yew Jin — Marketing Professional & Systems Builder",
    description:
      "Interactive portfolio showcasing growth marketing, systems building, and operational tools. Built from scratch by Max Ng Yew Jin, Singapore.",
    siteName: "Max Ng Yew Jin",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Max Ng Yew Jin — Marketing Professional & Systems Builder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Max Ng Yew Jin — Marketing Professional & Systems Builder",
    description:
      "Interactive portfolio showcasing growth marketing, systems building, and operational tools. Built from scratch by Max Ng Yew Jin, Singapore.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Max Ng Yew Jin",
              jobTitle: "Marketing Professional & Systems Builder",
              description:
                "Marketing professional focused on growth, operations, and systems thinking.",
              url: siteUrl,
              email: "maxng1904@gmail.com",
              telephone: "+6589710171",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Singapore",
                addressCountry: "SG",
              },
              sameAs: ["https://www.linkedin.com/in/maxngyewjin"],
              knowsAbout: [
                "Digital Marketing",
                "SEO",
                "Content Strategy",
                "Marketing Analytics",
                "Systems Design",
                "Growth Marketing",
              ],
            }),
          }}
        />
      </head>
      <body className={`${inter.variable} ${plusJakarta.variable} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
