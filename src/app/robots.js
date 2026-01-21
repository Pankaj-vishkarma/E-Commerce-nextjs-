export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/cart", "/login"],
    },
    sitemap: "https://pankajstore.com/sitemap.xml",
  };
}
