import { Sen, Uncial_Antiqua } from "next/font/google";
import "./globals.css";

const sen = Sen({
  subsets: ["latin"],
  variable: "--font-sen",
  display: "swap",
});

const uncial = Uncial_Antiqua({
  subsets: ["latin"],
  variable: "--font-uncial",
  weight: "400",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
  ),

  title: {
    default: "MediCore | Healthcare Operations Management",
    template: "%s | MediCore",
  },

  description:
    "MediCore is an integrated healthcare operations management platform designed to streamline hospital administration, manage clinical operations, and improve organizational efficiency.",

  applicationName: "MediCore",

  keywords: [
    "MediCore",
    "Healthcare Management",
    "Hospital Management System",
    "Healthcare Operations",
    "Hospital Administration",
    "Medical Operations Management",
    "Healthcare SaaS",
  ],

  authors: [{ name: "MediCore" }],
  creator: "MediCore",
  publisher: "MediCore",

  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "MediCore",
    title: "MediCore | Healthcare Operations Management",
    description:
      "Simplify healthcare administration and streamline hospital operations with MediCore.",
  },

  twitter: {
    card: "summary_large_image",
    title: "MediCore | Healthcare Operations Management",
    description:
      "An integrated platform for efficient healthcare and hospital operations management.",
  },

  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  category: "healthcare",
};


export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${sen.variable} ${uncial.variable} bg-slate-100`}>
      <body>
        {children}
      </body>
    </html>
  );
}
