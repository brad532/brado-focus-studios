import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BRADO FOCUS STUDIO | Creative Media & Entertainment",
  description: "An independent creative media and entertainment studio based in Nairobi, Kenya. Music, photography, videography, graphic design, podcasting and digital storytelling.",
  applicationName: "BRADO FOCUS STUDIO",
  openGraph: {
    title: "BRADO FOCUS STUDIO",
    description: "Create. Connect. Inspire. Impact. Creative media and entertainment from Nairobi, Kenya.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
