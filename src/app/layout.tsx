import type { Metadata, Viewport } from "next";
import { Bangers, Dancing_Script, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const bangers = Bangers({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-comic",
  display: "swap",
});

const dancingScript = Dancing_Script({
  weight: ["600", "700"],
  subsets: ["latin"],
  variable: "--font-script",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-modern",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : undefined);

const ogTitle = "OUR LITTLE PRINCE – SANJEET MANISH KAWALE IS TURNING 5!";
const ogDescription = "Join us for a spectacular superhero birthday celebration!";
const ogImage = "/og-birthday-invitation.jpg";

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: "OUR LITTLE PRINCE | SANJEET MANISH KAWALE IS TURNING 5!",
  description:
    "Our Little Prince, Sanjeet Manish Kawale, is turning 5! Join us for a superhero birthday celebration!",
  openGraph: {
    type: "website",
    url: siteUrl || "/",
    title: ogTitle,
    description: ogDescription,
    locale: "en_IN",
    images: [
      {
        url: `${siteUrl}/og-birthday-invitation.jpg`,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Sanjeet Manish Kawale's 5th birthday superhero invitation.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: ogTitle,
    description: ogDescription,
    images: [`${siteUrl}/og-birthday-invitation.jpg`],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#5e050d",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bangers.variable} ${dancingScript.variable} ${plusJakarta.variable} scroll-smooth`}
    >
      <body className="min-h-screen overflow-x-hidden bg-[#1b0205] text-white antialiased selection:bg-amber-400 selection:text-black">
        {children}
      </body>
    </html>
  );
}
