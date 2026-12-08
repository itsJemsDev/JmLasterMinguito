import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollRevealProvider from "@/components/ScrollRevealProvider";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

export const metadata: Metadata = {
  title: "Jm Laster D. Minguito",
  description:
    "Portfolio of Jm Laster D. Minguito — IT Student & Developer.",
  icons: { icon: "/profile.jpg" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geistSans.variable}>
      <body className="bg-[var(--color-bg)] text-[var(--color-text)] font-sans overflow-x-hidden">
        {/* Run before hydration so the browser never restores a scrolled position on refresh. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{if('scrollRestoration' in history){history.scrollRestoration='manual';}if(location.hash){history.replaceState(history.state,'',location.pathname+location.search);}window.scrollTo({top:0,left:0,behavior:'instant'});}catch(e){}})();",
          }}
        />
        <Navbar />
        <ScrollRevealProvider>
          <main>{children}</main>
        </ScrollRevealProvider>
        <Footer />
      </body>
    </html>
  );
}
