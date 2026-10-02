import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://sanjyot-deshpande-nine.vercel.app/sitemap.xml",
  };
}
