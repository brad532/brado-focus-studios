import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BRADO FOCUS STUDIO | Create. Connect. Inspire. Impact.",
  description:
    "BRADO FOCUS STUDIO is a creative media and entertainment studio working across music, photography, video, design, podcasting and digital storytelling.",
  applicationName: "BRADO FOCUS STUDIO"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
