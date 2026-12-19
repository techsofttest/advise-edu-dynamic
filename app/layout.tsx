import type { Metadata } from "next";
import { headers } from "next/headers";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { getContact } from "@/lib/contact";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
});

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const headersList = await headers();
  const pathname = headersList.get("x-pathname") || "/";

  return {
    metadataBase: new URL("https://www.advisedu.in"),
    title: "Advise Edu | Academic Guidance & University Pathways",
    description:
      "Academic guidance for B.Tech credit transfer, Arts & Science courses, and embassy attestation.",
    alternates: {
      canonical: pathname,
    },
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const contact = await getContact();

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col font-body bg-white text-neutral-900 antialiased selection:bg-[#1B75BB] selection:text-white">
        {children}

        <WhatsAppButton contact={contact} />
      </body>
    </html>
  );
}
