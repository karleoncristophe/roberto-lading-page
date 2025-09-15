import "@/styles/globals.css";
import { Metadata, Viewport } from "next";
import { Link } from "@heroui/link";
import clsx from "clsx";

import { Providers } from "./providers";

import { siteConfig } from "@/config/site";
import { fontSans } from "@/config/fonts";
import { Navbar } from "@/components/navbar";

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s - ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Roberto GameDev",
    "Desenvolvedor Full-Stack",
    "React",
    "Next.js", 
    "Node.js",
    "NestJS",
    "Unity 3D",
    "Desenvolvimento de Jogos",
    "React Native",
    "TypeScript",
    "JavaScript",
    "MongoDB",
    "GraphQL",
    "REST API",
    "Firebase",
    "Desenvolvimento Web",
    "Desenvolvimento Mobile",
    "Programador",
    "Desenvolvedor",
    "Frontend",
    "Backend",
    "C#",
    "Vite.js"
  ],
  authors: [{ name: "Roberto GameDev" }],
  creator: "Roberto GameDev",
  publisher: "Roberto GameDev",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://robertogamedev.com"),
  alternates: {
    canonical: "/",
    languages: {
      "pt-BR": "/pt-BR",
      "en": "/en",
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://robertogamedev.com",
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: "/background.png",
        width: 1200,
        height: 630,
        alt: "Roberto GameDev - Desenvolvedor Full-Stack trabalhando em projetos de jogos e desenvolvimento web",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: ["/background.png"],
    creator: "@roberto_dev",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "google-site-verification-code",
    yandex: "yandex-verification-code",
    yahoo: "yahoo-site-verification-code",
  },
  category: "technology",
  classification: "Desenvolvedor Full-Stack, Desenvolvimento de Jogos, Desenvolvimento Web",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#8b5cf6" },
    { media: "(prefers-color-scheme: dark)", color: "#1e1b4b" },
  ],
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning lang="en">
      <head />
      <body
        className={clsx(
          "min-h-screen text-foreground font-sans antialiased",
          fontSans.variable,
        )}
      >
        <Providers themeProps={{ attribute: "class", defaultTheme: "dark" }}>
          <div className="relative flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow">
              {children}
            </main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
