import type { Metadata } from "next";
import { Inter, Geist, Sora, Instrument_Serif } from "next/font/google";
import "@heartland/ui/css/theme.css";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-editorial",
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const mono = Sora({
  subsets: ["latin"],
  variable: "--font-mono-editorial",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "HEARTLAND REDCap | Research template and synthetic site rehearsal",
  description:
    "Review five forms and 75 fields, inspect unresolved import questions and rehearse a rural handoff separately using synthetic data. Pending clinical review.",
  metadataBase: new URL("https://redcap.heartlandprotocol.org"),
  openGraph: {
    title: "HEARTLAND REDCap Instrument Template",
    description:
      "Explore the research template and an eight-function shift exercise. Synthetic use only. Clinical and import reviews are pending.",
    url: "https://redcap.heartlandprotocol.org",
    siteName: "HEARTLAND Protocol",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={cn(
        inter.className,
        "font-sans",
        geist.variable,
        sora.variable,
        instrumentSerif.variable,
        mono.variable,
      )}
    >
      <body className="min-h-screen flex flex-col bg-terminal font-editorial text-cool antialiased selection:bg-alert/40 selection:text-cool">
        {children}
      </body>
    </html>
  );
}
