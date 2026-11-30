export const dynamic = 'force-static';

import { baseUrl, getAllProjects } from '@/lib/content';

export default function sitemap() {
  const indexableProjects = getAllProjects()
    .filter((project) => project.isPersonal)
    .map((project) => ({
      url: `${baseUrl}projects/${project.id}/`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1.0,
    },
    ...indexableProjects,
  ];
}
