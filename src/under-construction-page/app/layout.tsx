import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Under Construction — cimbalino",
  description: "Something is brewing.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
