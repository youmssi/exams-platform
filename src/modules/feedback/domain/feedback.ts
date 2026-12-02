/**
 * Feedback after key flows (EXM-028): a 1–5 score shown as emojis, then an optional comment.
 */
export const FEEDBACK_FLOWS = [
  "PUBLISHED",
  "BOOKING_CONFIRMED",
  "PAYMENT_CLOSED",
  "RESERVATION_DECLARED",
  "PAYMENT_RECEIVED",
  "DISPUTE_DECIDED",
] as const;
export type FeedbackFlow = (typeof FEEDBACK_FLOWS)[number];

/** From 1 (very unhappy) to 5 (very happy). */
export const SCORES = [1, 2, 3, 4, 5] as const;
export const SCORE_EMOJI: Record<(typeof SCORES)[number], string> = {
  1: "😞",
  2: "😕",
  3: "😐",
  4: "🙂",
  5: "😍",
};

const DAY = 86_400_000;

/** Whether this person can be asked about this flow again. */
export const canAsk = (
  lastAskedAt: Date | null,
  everyDays: number,
  now = new Date(),
) => !lastAskedAt || now.getTime() - lastAskedAt.getTime() >= everyDays * DAY;

/** Average of the given scores, one decimal, or null without answers. */
export const averageScore = (scores: number[]) =>
  scores.length
    ? Math.round(
        (scores.reduce((sum, score) => sum + score, 0) / scores.length) * 10,
      ) / 10
    : null;

/** The emoji closest to an average score. */
export const emojiFor = (average: number) =>
  SCORE_EMOJI[
    Math.min(5, Math.max(1, Math.round(average))) as (typeof SCORES)[number]
  ];
