import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "CLICK4LOANS – Your Loan Strategist",
    short_name: "CLICK4LOANS",
    description:
      "Your one-stop financial supermarket backed by 150+ trusted lenders and 30+ years of expertise. Retail & corporate loan advisory in Chennai.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#141416",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
