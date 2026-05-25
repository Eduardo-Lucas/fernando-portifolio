import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: "Fernando Gnoatto – Full-stack Developer | Java · Spring Boot · Flutter",
  description:
    "Full-stack Developer especializado em Java, Spring Boot, Flutter e integrações empresariais. Experiência em sistemas de grande porte, SAP e deploy em produção.",
  keywords: ["Java", "Spring Boot", "Flutter", "Full-stack", "Developer", "Fernando Gnoatto", "Brasil"],
  authors: [{ name: "Fernando Gnoatto" }],
  openGraph: {
    title: "Fernando Gnoatto – Full-stack Developer",
    description:
      "Full-stack Developer especializado em Java, Spring Boot, Flutter e integrações empresariais.",
    type: "website",
    url: "http://localhost:3000",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='light')document.documentElement.classList.add('light');}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-bg text-ink antialiased" suppressHydrationWarning>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
