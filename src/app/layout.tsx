import type { Metadata } from "next";

import { openSans, zapfHumanist } from "@/lib/fonts";

import "@/styles/globals.css";

const siteUrl = "https://www.yoovillas.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "YOO Villas | Private Luxury Villas by Panchshil and YOO",
    template: "%s | YOO Villas",
  },
  description:
    "Private luxury villas by Panchshil and YOO, set amidst 77 acres of ecological reserve. Discover V2 and V3 residences and Pantheon club life.",
  openGraph: {
    type: "website",
    title: "YOO Villas — Private Luxury Villas",
    description:
      "188 private villas within a 77-acre ecological reserve, with Pantheon club life and The Central Park.",
    url: siteUrl,
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Residence",
  name: "YOO Villas",
  url: siteUrl,
  description:
    "Private luxury villas by Panchshil and YOO within a 77-acre ecological reserve in Hinjewadi, Pune.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Hinjewadi, Pune",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${openSans.variable} ${zapfHumanist.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        {children}
      </body>
    </html>
  );
}
