import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Next.js Interview Repository",
  description: "Server Components, route handlers, server actions, and caching examples",
};

export const viewport: Viewport = {
  themeColor: "#171915",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
