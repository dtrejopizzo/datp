import type { Metadata } from "next";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "David Trejo",
  description: "Bio, projects, academic work, notes and other interests.",
};

const links: { href: string; label: string; external?: boolean }[] = [
  { href: "/", label: "Bio" },
  { href: "/emprendimiento", label: "Ventures" },
  { href: "/academico", label: "Academic" },
  { href: "/blog", label: "Notes" },
  { href: "/readings", label: "Readings" },
  { href: "/otros", label: "Other" },
  { href: "/riemann", label: "Riemann proof", external: true },
];

const languageLinks = [
  { href: "/?lang=en", label: "EN" },
  { href: "/?lang=es", label: "ES" },
  { href: "/?lang=de", label: "DE" },
  { href: "/?lang=fr", label: "FR" },
  { href: "/?lang=zh", label: "CN" },
  { href: "/?lang=he", label: "HE" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white text-black antialiased dark:bg-black dark:text-white">
        <ThemeProvider>
          <div className="mx-auto max-w-[90%] px-6 py-10 sm:py-12">
            <nav className="mb-14 flex items-center justify-between gap-6 text-sm leading-6 sm:mb-16">
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                {links.map((link) =>
                  link.external ? (
                    <a
                      key={link.href}
                      href={link.href}
                      className="underline decoration-neutral-300 underline-offset-4 hover:decoration-black dark:decoration-neutral-700 dark:hover:decoration-white"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="underline decoration-neutral-300 underline-offset-4 hover:decoration-black dark:decoration-neutral-700 dark:hover:decoration-white"
                    >
                      {link.label}
                    </Link>
                  ),
                )}
              </div>
              <div className="flex items-center gap-4">
                <ThemeToggle />
              </div>
            </nav>
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
