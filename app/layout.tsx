import type { Metadata, Viewport } from "next";
import "./globals.css";

const basePath = process.env.BASE_PATH || "";

export const metadata: Metadata = {
  title: "Fudizz — Where Food Lovers Connect",
  description:
    "Discover dishes through people who genuinely love food. Taste-first recommendations, dish experiences and communities.",
  manifest: `${basePath}/manifest.webmanifest`,
  icons: { icon: `${basePath}/icon.svg` },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#C2410C",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
