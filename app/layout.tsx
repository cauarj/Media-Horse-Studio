import type { Metadata } from "next";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";
import { TopBar } from "@/components/TopBar";

export const metadata: Metadata = {
  title: "Media Horse Studio",
  description:
    "Premium internal studio for horse racing media, branding and content systems.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Inter:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-ink text-bone">
        <div className="flex min-h-screen">
          <Sidebar />
          <div className="flex min-h-screen flex-1 flex-col">
            <TopBar />
            <main className="flex-1 px-10 py-10">
              <div className="mx-auto w-full max-w-6xl">{children}</div>
            </main>
            <footer className="border-t border-bone/10 px-10 py-6 text-xs text-editorial">
              <span className="uppercase tracking-editorial">
                Media Horse Studio · Internal use
              </span>
            </footer>
          </div>
        </div>
      </body>
    </html>
  );
}
