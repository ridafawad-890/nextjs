
import "./globals.css";
import { Albert_Sans, Montserrat_Alternates } from "next/font/google";
import Link from "next/link";

const albertSans = Albert_Sans({
  subsets: ["latin"],
  display: "swap",
});

const montserratAlternates = Montserrat_Alternates({
  subsets: ["latin"],
  display: "swap",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-montserrat-alternates",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${albertSans.className} ${montserratAlternates.variable} min-h-screen bg-gray-50 text-gray-900 antialiased`}
      >
        <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white shadow-sm">
          <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">

            {/* Logo */}
            <Link href="/" className="flex items-center">
              {/* Desktop Logo */}
              <img
                src="https://tse1.mm.bing.net/th/id/OIP.u8u_1aCoUkeSuaBJhcQVtwHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
                alt="PrintForge Logo"
                className="hidden h-auto w-[180px] object-contain md:block"
              />

              {/* Mobile Logo */}
              <img
                src="https://tse1.mm.bing.net/th/id/OIP.u8u_1aCoUkeSuaBJhcQVtwHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
                alt="PrintForge Logo"
                className="block h-10 w-10 object-contain md:hidden"
              />
            </Link>

            {/* Navigation Links */}
            <ul className="flex items-center gap-4 sm:gap-8">
              <li>
                <Link
                  href="/models"
                  className="text-sm font-medium text-gray-700 transition-colors duration-200 hover:text-blue-600 sm:text-base"
                >
                  3D Models
                </Link>
              </li>

              <li>
                <Link
                  href="/about"
                  className="text-sm font-medium text-gray-700 transition-colors duration-200 hover:text-blue-600 sm:text-base"
                >
                  About
                </Link>
              </li>
            </ul>
          </nav>
        </header>

        {/* Main Page Content */}
        <main className="min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
