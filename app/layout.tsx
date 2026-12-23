import type { Metadata } from "next";
import { Shantell_Sans, Varela_Round } from "next/font/google";
import SiteHeader from "./SiteHeader";
import { RequestProvider } from "./CopyRequest";
import "./globals.css";

const shantellSans = Shantell_Sans({
  variable: "--font-shantell",
  subsets: ["latin"],
  weight: "800",
});

const varelaRound = Varela_Round({
  variable: "--font-varela",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Kraftllie",
  description: "Discover handmade crochet keychains, charms, flowers, and personalized gifts by Kraftllie. Made with love, one stitch at a time.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${shantellSans.variable} ${varelaRound.variable} h-full scroll-pt-24 antialiased sm:scroll-pt-30 lg:scroll-pt-22`}
    >
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        <RequestProvider>{children}</RequestProvider>
      </body>
    </html>
  );
}
