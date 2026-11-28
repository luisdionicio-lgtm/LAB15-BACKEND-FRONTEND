import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";
export const metadata: Metadata = {
  title: "NEXO | Tecnología que te mueve",
  description:
    "Una nueva conexión con la tecnología. Descubre laptops, audio y periféricos en Nexo Tech Marketplace.",
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" data-scroll-behavior="smooth">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
