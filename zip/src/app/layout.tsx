import type { Metadata } from "next";
import { Geist_Mono, Lato } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shruti Dhande | Software Test Engineer",
  description: "Quality Expert. Ensuring seamless user experiences through rigorous testing. Manual & Automation Testing Specialist.",
  keywords: ["Software Test Engineer", "QA", "Manual Testing", "Automation Testing", "Selenium", "TestNG", "Java", "SQL"],
  authors: [{ name: "Shruti Dhande" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${lato.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <Toaster />
      </body>
    </html>
  );
}
