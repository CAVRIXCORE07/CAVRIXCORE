import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CavrixCore — Where Design Thinks",
  description: "CavrixCore is a design-driven digital intelligence studio redefining how brands interact with technology through AI systems and neural interface research.",
  keywords: ["CavrixCore", "AI", "Design", "Technology", "FHD.AI", "Neural Computation", "Digital Intelligence"],
  authors: [{ name: "CavrixCore" }],
  icons: {
    icon: "https://cdn.discordapp.com/attachments/1423253390468714526/1428032721627648040/copilot_image_1760082544540.jpg",
  },
  openGraph: {
    title: "CavrixCore — Where Design Thinks",
    description: "Design-driven digital intelligence studio merging design precision with artificial cognition",
    url: "https://cavrixcore.com",
    siteName: "CavrixCore",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CavrixCore — Where Design Thinks",
    description: "Design-driven digital intelligence studio merging design precision with artificial cognition",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${manrope.variable} antialiased bg-background text-foreground font-sans`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
