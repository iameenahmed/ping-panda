import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { EB_Garamond } from "next/font/google";
import "./globals.css";
import { cn } from "@/utils/cn";
import { ClerkProvider } from "@clerk/nextjs";
import Navbar from "@/components/navbar";
import { TRPCReactProvider } from "@/trpc/client";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const eb_garamond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: "",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <TRPCReactProvider>
        <html lang="en" className={cn(inter.variable, eb_garamond.variable)}>
          <body
            className={`bg-brand-50 text-brand-950 flex min-h-screen flex-1 flex-col font-sans antialiased`}
          >
            <Navbar />
            <main className="flex flex-1">{children}</main>
          </body>
        </html>
      </TRPCReactProvider>
    </ClerkProvider>
  );
}
