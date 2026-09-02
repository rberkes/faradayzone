import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getCart } from "@/lib/cart-actions";
import { launchOgImage } from "@/lib/share";
import { isStoreConfigured } from "@/lib/shopify";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "Faraday Zone",
    template: "%s | Faraday Zone",
  },
  description:
    "Monthly Faraday Zone pre-order, plus Faraday products from other makers.",
  openGraph: {
    siteName: "Faraday Zone",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: launchOgImage,
        width: 1024,
        height: 1536,
        alt: "Dyneema Faraday Wallet",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cart = isStoreConfigured() ? await getCart() : null;

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-black">
        <ClerkProvider
          signInUrl="/sign-in"
          signUpUrl="/sign-up"
          signInFallbackRedirectUrl="/account"
          signUpFallbackRedirectUrl="/account"
          appearance={{
            variables: { colorPrimary: "#0a1930" },
          }}
        >
          <SiteHeader cartCount={cart?.totalQuantity ?? 0} />
          {children}
          <SiteFooter />
        </ClerkProvider>
      </body>
    </html>
  );
}
