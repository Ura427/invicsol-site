import { db } from '@/shared/lib/db';
import { parseReview, type ParsedReview } from './parse';

/** Newest first. Only what has been approved ever leaves this function. */
export async function getApprovedReviews(stationId: string): Promise<ParsedReview[]> {
  const rows = await db.review.findMany({
    where: { stationId, status: 'approved' },
    orderBy: { createdAt: 'desc' },
  });
  return rows.map(parseReview);
}
