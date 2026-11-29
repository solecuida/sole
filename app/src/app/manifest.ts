import type { MetadataRoute } from "next";
import { tokens } from "@/lib/design/tokens";

// Manifiesto de la PWA: lo que el teléfono usa al "Agregar a inicio".
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sole · el día a día del cuidado",
    short_name: "Sole",
    description:
      "Recordatorios, bitácora y un espacio para ti cuando cuidas a otra persona.",
    start_url: "/hoy",
    scope: "/",
    display: "standalone",
    // No orientation lock: WCAG 2.1 SC 1.3.4 asks content not to be restricted
    // to one orientation, and Play's large-screen quality rules expect rotation.
    lang: "es-CL",
    background_color: tokens.light.background,
    theme_color: tokens.light.background,
    icons: [
      { src: "/icons/192", sizes: "192x192", type: "image/png" },
      { src: "/icons/512", sizes: "512x512", type: "image/png" },
      {
        src: "/icons/512-maskable",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
