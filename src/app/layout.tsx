import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Somos Camba | Agencia de Marketing Integral",
  description:
    "Agencia de marketing integral para medianas y grandes empresas. Diseñamos estrategias a medida para que tu empresa crezca de forma sostenible.",
  openGraph: {
    title: "Somos Camba | Agencia de Marketing Integral",
    description:
      "Agencia de marketing integral para medianas y grandes empresas. Diseñamos estrategias a medida para que tu empresa crezca de forma sostenible.",
    locale: "es_AR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#ea2e5a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={montserrat.variable}>
      <body className="min-h-dvh bg-black font-sans text-white antialiased selection:bg-[#fdd740] selection:text-black">
        {children}
      </body>
    </html>
  );
}
