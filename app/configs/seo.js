const siteUrl = import.meta.env.VITE_SITE_URL?.trim();
const siteOrigin = siteUrl ? new URL(siteUrl).origin : null;
const description =
  "Mainkan MBG Adventure! Masak, kemas, dan antar makan bergizi ke sekolah di Indonesia dalam game petualangan seru langsung di browser.";
const imageAlt =
  "MBG Adventure — koki membawa nampan makan bergizi, dengan mobil pengantar dan sekolah Indonesia.";
const pageTitles = {
  "/": "MBG Adventure — Game Masak dan Antar Makan Bergizi",
  "/mission": "Misi Hari Ini | MBG Adventure",
  "/kitchen": "Masak Makan Bergizi | MBG Adventure",
  "/packing": "Kemas Makan Siang | MBG Adventure",
  "/delivery": "Antar Makanan ke Sekolah | MBG Adventure",
  "/results": "Hasil Petualangan | MBG Adventure",
};

export function gameMeta({ location, error }) {
  const pathname = location.pathname.replace(/\/+$/, "") || "/";
  const title = pageTitles[pathname] || "MBG Adventure";
  const image = siteOrigin
    ? new URL("/social-preview.png", siteOrigin).href
    : "/social-preview.png";
  const url = siteOrigin ? new URL(pathname, siteOrigin).href : null;

  return [
    { title },
    { name: "description", content: description },
    { name: "theme-color", content: "#c74735" },
    {
      name: "robots",
      content:
        error || pathname !== "/"
          ? "noindex, follow"
          : "index, follow, max-image-preview:large",
    },
    ...(url ? [{ tagName: "link", rel: "canonical", href: url }] : []),
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "MBG Adventure" },
    { property: "og:locale", content: "id_ID" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    ...(url ? [{ property: "og:url", content: url }] : []),
    { property: "og:image", content: image },
    { property: "og:image:type", content: "image/png" },
    { property: "og:image:width", content: "1732" },
    { property: "og:image:height", content: "908" },
    { property: "og:image:alt", content: imageAlt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
    { name: "twitter:image:alt", content: imageAlt },
  ];
}
