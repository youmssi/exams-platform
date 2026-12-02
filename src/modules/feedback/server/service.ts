import "server-only";
import { TRPCError } from "@trpc/server";
import { feedbackConfig } from "@/config/feedback";
import { publishUserChange } from "@/modules/realtime";
import { db } from "@/server/db";
import {
  averageScore,
  canAsk,
  FEEDBACK_FLOWS,
  type FeedbackFlow,
} from "../domain/feedback";

const DAY = 86_400_000;

/**
 * Asks these people how a flow went, unless they were asked about it recently. Called after the
 * flow succeeded; never fails the caller.
 */
export async function requestFeedback(userIds: string[], flow: FeedbackFlow) {
  try {
    for (const userId of userIds) {
      const last = await db.feedback.findFirst({
        where: { userId, flow },
        orderBy: { createdAt: "desc" },
        select: { createdAt: true },
      });
      if (!canAsk(last?.createdAt ?? null, feedbackConfig.askEveryDays))
        continue;
      await db.feedback.create({ data: { userId, flow } });
      await publishUserChange(userId);
    }
  } catch (error) {
    console.error("[feedback]", error);
  }
}

/** The request to show now, if any: the oldest recent one not answered nor dismissed. */
export function pendingFeedback(userId: string) {
  return db.feedback.findFirst({
    where: {
      userId,
      answeredAt: null,
      dismissedAt: null,
      createdAt: {
        gte: new Date(Date.now() - feedbackConfig.pendingForDays * DAY),
      },
    },
    orderBy: { createdAt: "asc" },
    select: { id: true, flow: true },
  });
}

export async function answerFeedback(
  userId: string,
  { id, score, comment }: { id: string; score: number; comment: string },
) {
  const { count } = await db.feedback.updateMany({
    where: { id, userId, answeredAt: null },
    data: {
      score,
      comment: comment || null,
      answeredAt: new Date(),
      dismissedAt: null,
    },
  });
  if (!count) throw new TRPCError({ code: "NOT_FOUND" });
}

/** "Not now": this request goes away; the 30-day wait still applies. */
export async function dismissFeedback(userId: string, id: string) {
  await db.feedback.updateMany({
    where: { id, userId, answeredAt: null },
    data: { dismissedAt: new Date() },
  });
}

/** For the admin: per flow, answers, average and spread; then the latest comments. */
export async function feedbackSummary() {
  const answers = await db.feedback.findMany({
    where: { answeredAt: { not: null }, score: { not: null } },
    orderBy: { answeredAt: "desc" },
    select: {
      id: true,
      flow: true,
      score: true,
      comment: true,
      answeredAt: true,
    },
  });
  const flows = FEEDBACK_FLOWS.map((flow) => {
    const scores = answers
      .filter((answer) => answer.flow === flow)
      .map((answer) => answer.score as number);
    return {
      flow,
      count: scores.length,
      average: averageScore(scores),
      spread: [1, 2, 3, 4, 5].map(
        (score) => scores.filter((value) => value === score).length,
      ),
    };
  });
  const comments = answers.filter((answer) => answer.comment).slice(0, 50);
  return { flows, comments };
}
