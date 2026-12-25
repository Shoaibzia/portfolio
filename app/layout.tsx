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
  metadataBase: new URL("https://shoaibziadev.vercel.app"),
  title: "Muhammad Shoaib Zia | Next.js Developer",
  description:
    "Portfolio of Muhammad Shoaib Zia, a Next.js developer in Pakistan with 4 years of agency experience building Next.js frontends on headless WordPress with GraphQL.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Muhammad Shoaib Zia | Next.js Developer",
    description:
      "Next.js developer with 4 years of agency experience. Headless WordPress, GraphQL, TypeScript.",
    url: "https://shoaibziadev.vercel.app",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Shoaib Zia | Next.js Developer",
    description:
      "Next.js developer with 4 years of agency experience. Headless WordPress, GraphQL, TypeScript.",
  },
  verification: { google: "FSVjbS3QJ6ABNfiDeM57XmXSFloLF78qyWgFcino30o" },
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
