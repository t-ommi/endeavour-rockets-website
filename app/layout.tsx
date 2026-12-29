import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Endeavour | University of Edinburgh Aerospace",
  description: "The University of Edinburgh student aerospace team. We design, build, test and fly rockets, engines, spacecraft and scientific payloads.",
  icons: {
    icon: [{ url: "/endeavour-favicon.png", type: "image/png", sizes: "512x512" }],
    shortcut: "/endeavour-favicon.png",
    apple: "/endeavour-favicon.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}<Analytics /></body></html>;
}
