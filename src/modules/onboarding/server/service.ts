import "server-only";
import { db } from "@/server/db";
import type { TourRole } from "../domain/tours";

/** Tours this account has already seen, on any device. */
export async function seenTours(userId: string) {
  const user = await db.user.findUniqueOrThrow({
    where: { id: userId },
    select: { toursSeen: true },
  });
  return user.toursSeen;
}

export async function markTourSeen(userId: string, role: TourRole) {
  const seen = await seenTours(userId);
  if (seen.includes(role)) return;
  await db.user.update({
    where: { id: userId },
    data: { toursSeen: { push: role } },
  });
}
