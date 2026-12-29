import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Money Makers Egypt — Bank Financing, Made Clearer.",
    short_name: "Money Makers",
    description:
      "Independent bank financing facilitation for individuals (B2C) and businesses (B2B) in Greater Cairo, Egypt.",
    start_url: "/",
    display: "standalone",
    background_color: "#060605",
    theme_color: "#060605",
    lang: "en-EG",
    icons: [
      {
        src: "/icon.png",
        sizes: "192x192",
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
