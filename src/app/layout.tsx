import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vpn-insight.example"),
  title: {
    default: "VPN Insight - Interactive VPN Comparison and Recommendation System",
    template: "%s | VPN Insight",
  },
  description:
    "Compare VPN types and protocols with interactive simulations, decision dashboards, and a smart recommendation system for secure deployment choices.",
  openGraph: {
    title: "VPN Insight - Interactive VPN Comparison and Recommendation System",
    description:
      "Understand Remote Access, Site-to-Site, Intranet, and Extranet VPNs while comparing OpenVPN, WireGuard, IKEv2/IPsec, L2TP/IPsec, SSTP, and PPTP.",
    url: "https://vpn-insight.example",
    siteName: "VPN Insight",
    images: [
      {
        url: "/vpn-network-hero.png",
        width: 1536,
        height: 1024,
        alt: "Abstract encrypted VPN network visualization",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "VPN Insight - Interactive VPN Comparison and Recommendation System",
    description:
      "A dark, interactive learning platform for VPN comparison, simulation, and recommendation.",
    images: ["/vpn-network-hero.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={manrope.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
