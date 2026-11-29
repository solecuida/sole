import type { Metadata, Viewport } from "next";
import { Gabarito } from "next/font/google";
import type { ReactNode } from "react";
import { tokens } from "@/lib/design/tokens";
import "./globals.css";

const gabarito = Gabarito({
  weight: ["400", "700", "800"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-gabarito",
});

export const metadata: Metadata = {
  title: {
    default: "Sole · Acompaña el día a día del cuidado",
    template: "%s · Sole",
  },
  description:
    "Sole te ayuda a ordenar el día cuando cuidas a otra persona: recordatorios, bitácora y un espacio para ti. Gratis, en español de Chile.",
  icons: { icon: "/icons/192", apple: "/icons/192" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    {
      media: "(prefers-color-scheme: light)",
      color: tokens.light.background,
    },
    { media: "(prefers-color-scheme: dark)", color: tokens.dark.background },
  ],
};

// La política de contenido lleva un nonce distinto en cada petición, y Next solo
// puede ponerlo en sus scripts si la página se arma al momento. Una página
// guardada de antemano saldría con scripts sin nonce y el navegador los bloquearía.
export const dynamic = "force-dynamic";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-CL" className={gabarito.variable}>
      <body className="min-h-dvh antialiased">
        <a href="#contenido" className="skip-link">
          Saltar al contenido
        </a>
        {children}
      </body>
    </html>
  );
}
