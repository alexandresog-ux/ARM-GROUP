export function getRevalidationPaths(slug?: string): string[] {
  const paths = ['/', '/actualites', '/sitemap.xml']

  return slug ? [...paths, `/actualites/${slug}`] : paths
}
