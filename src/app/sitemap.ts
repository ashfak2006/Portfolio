import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://ashfakameer.in'; // Replace with your actual domain when deploying

  // Since this is a single-page portfolio at the moment, we only need the root URL
  // If you add more pages (like /blog or /projects/xyz) later, add them to this array
  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}
