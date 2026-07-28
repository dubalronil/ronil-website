import type { Metadata } from "next";
import "./globals.css";

// Shared by the page metadata and the social preview cards.
const title = "Ronil Dubal — Artificial Intelligence Major at UC San Diego";
const description =
  "Ronil Dubal is a software engineer focused on full-stack development and applied AI, building production-ready APIs, full-stack applications, and AI systems.";

export const metadata: Metadata = {
  metadataBase: new URL("https://ronildubal.com"),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Ronil Dubal",
    type: "website",
    images: [
      { url: "/ronil-pfp.jpg", width: 1254, height: 1254, alt: "Ronil Dubal" },
    ],
  },
  twitter: {
    // "summary" shows a square thumbnail, which suits a square headshot.
    card: "summary",
    title,
    description,
    images: ["/ronil-pfp.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
