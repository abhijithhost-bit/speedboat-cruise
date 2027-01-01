import { MetadataRoute } from 'next'
import fs from 'fs'
import path from 'path'

const MONTH_MAP: Record<string, string> = {
  january: '01',
  february: '02',
  march: '03',
  april: '04',
  may: '05',
  june: '06',
  july: '07',
  august: '08',
  september: '09',
  october: '10',
  november: '11',
  december: '12',
}

function extractPostLastModified(pageFilePath: string): Date {
  try {
    const src = fs.readFileSync(pageFilePath, 'utf8')
    const isoMatch =
      src.match(/dateModified:\s*"(\d{4}-\d{2}-\d{2})/) ||
      src.match(/modifiedTime:\s*"(\d{4}-\d{2}-\d{2})/) ||
      src.match(/datePublished:\s*"(\d{4}-\d{2}-\d{2})/) ||
      src.match(/publishedTime:\s*"(\d{4}-\d{2}-\d{2})/)
    if (isoMatch) return new Date(`${isoMatch[1]}T00:00:00+05:30`)

    const monthYearMatch = src.match(
      /(January|February|March|April|May|June|July|August|September|October|November|December)\s+(20\d{2})/i
    )
    if (monthYearMatch) {
      const mm = MONTH_MAP[monthYearMatch[1].toLowerCase()]
      if (mm) return new Date(`${monthYearMatch[2]}-${mm}-01T00:00:00+05:30`)
    }

    return fs.statSync(pageFilePath).mtime
  } catch {
    return new Date('2026-12-01T00:00:00+05:30')
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://speedboatalleppey.com'

  const blogDir = path.join(process.cwd(), 'src', 'app', 'blog')
  let blogRoutes: MetadataRoute.Sitemap = []
  let latestBlogDate = new Date('2027-01-01T00:00:00+05:30')

  try {
    if (fs.existsSync(blogDir)) {
      const entries = fs.readdirSync(blogDir, { withFileTypes: true })
      blogRoutes = entries
        .filter((entry) => {
          if (!entry.isDirectory() || entry.name === '[slug]') return false
          return fs.existsSync(path.join(blogDir, entry.name, 'page.tsx'))
        })
        .map((entry) => {
          const lastModified = extractPostLastModified(path.join(blogDir, entry.name, 'page.tsx'))
          if (lastModified > latestBlogDate) latestBlogDate = lastModified
          return {
            url: `${baseUrl}/blog/${entry.name}`,
            lastModified,
            changeFrequency: 'monthly' as const,
            priority: 0.9,
          }
        })
    }
  } catch (error) {
    console.error('Failed to generate dynamic sitemap for blog posts:', error)
  }

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}`,
      lastModified: new Date('2027-01-01T00:00:00+05:30'),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date('2026-12-01T00:00:00+05:30'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date('2026-12-01T00:00:00+05:30'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/gallery`,
      lastModified: new Date('2026-12-01T00:00:00+05:30'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: latestBlogDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: new Date('2026-09-01T00:00:00+05:30'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms-and-conditions`,
      lastModified: new Date('2026-09-01T00:00:00+05:30'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/cancellation-and-refund`,
      lastModified: new Date('2026-09-01T00:00:00+05:30'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]

  return [...staticRoutes, ...blogRoutes]
}
