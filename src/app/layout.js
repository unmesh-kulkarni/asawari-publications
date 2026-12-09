import { Fraunces, Martel } from "next/font/google";
import "./globals.css";
import Navbar from "@/containers/navbar/Navbar";
import Footer from "@/components/footer";
import { ModalProvider } from "@/components/ModalProvider";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

const martel = Martel({
  variable: "--font-martel",
  subsets: ["latin", "devanagari"],
  weight: ["400", "600", "700"],
  display: "swap",
});

export const metadata = {
  title: "Asawari Prakashan",
  description:
    "Asawari Prakashan publishes quality Marathi literature, books, and educational content.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${fraunces.variable} ${martel.variable} antialiased min-h-screen flex flex-col bg-paper text-ink`}
      >
        <ModalProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ModalProvider>
      </body>
    </html>
  );
}
