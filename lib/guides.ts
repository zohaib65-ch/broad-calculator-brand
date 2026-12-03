import "server-only";
import { Guide } from "@/models/guide";
import { connectToDatabase } from "./db";

export interface GuideSummary {
  title: string;
  slug: string;
  description: string;
  author: string;
  /** ISO date (YYYY-MM-DD). */
  publishedAt: string;
}

/**
 * Latest published guides from MongoDB, newest first. Returns an empty list
 * when the database is not configured or unavailable, so pages never break.
 */
export async function getPublishedGuides(limit = 3): Promise<GuideSummary[]> {
  "use cache";
  const connection = await connectToDatabase();
  if (!connection) return [];
  try {
    const guides = await Guide.find({ published: true })
      .sort({ publishedAt: -1 })
      .limit(limit)
      .select({ title: 1, slug: 1, description: 1, author: 1, publishedAt: 1 })
      .lean();
    return guides.map((guide) => ({
      title: guide.title,
      slug: guide.slug,
      description: guide.description,
      author: guide.author,
      publishedAt: guide.publishedAt.toISOString().slice(0, 10),
    }));
  } catch (error) {
    console.error("Failed to load guides.", error instanceof Error ? error.message : error);
    return [];
  }
}
