import type { Metadata, Viewport } from "next";
import "@/styles.css";

export const viewport: Viewport = {
  themeColor: "#000000",
};

export const metadata: Metadata = {
  title: "DevMet — Meet Developers. Build Together.",
  description:
    "The professional network for developer meetups, hackathons, workshops and communities.",
  openGraph: {
    title: "DevMet — Meet Developers. Build Together.",
    description:
      "Discover, host and join developer meetups on an interactive map.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://rsms.me/" />
        <link rel="stylesheet" href="https://rsms.me/inter/inter.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
