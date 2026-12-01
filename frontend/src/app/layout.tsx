import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TirthaSahayak - Plan • Pray • Proceed",
  description: "Your smart companion for a peaceful temple visit and sacred darshan.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col font-sans bg-[#241a15] md:bg-[#FAF7F2]" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
