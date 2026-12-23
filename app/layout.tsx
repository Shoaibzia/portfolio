import type { Metadata } from "next";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";
import DotBackground from "@/components/DotBackground";
import PageLoader from "@/components/PageLoader";

export const metadata: Metadata = {
  title: "Muhammad Shoaib Zia — Senior Full Stack Developer",
  description:
    "Portfolio of Muhammad Shoaib Zia, Senior Full Stack Developer specializing in React.js, Next.js, TypeScript, and Node.js. 5+ years architecting scalable, high-performance web applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <DotBackground />
        <PageLoader>{children}</PageLoader>
      </body>
    </html>
  );
}
