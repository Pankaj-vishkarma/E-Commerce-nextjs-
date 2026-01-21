export default function sitemap() {
  const baseUrl = "https://pankajstore.com";

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/products`,
      lastModified: new Date(),
    },
  ];
}
