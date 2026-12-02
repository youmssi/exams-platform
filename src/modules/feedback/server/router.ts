import { z } from "zod";
import {
  adminProcedure,
  createTRPCRouter,
  protectedProcedure,
} from "@/trpc/init";
import { feedbackAnswerInput } from "../schemas";
import {
  answerFeedback,
  dismissFeedback,
  feedbackSummary,
  pendingFeedback,
} from "./service";

export const feedbackRouter = createTRPCRouter({
  pending: protectedProcedure.query(({ ctx }) =>
    pendingFeedback(ctx.session.user.id),
  ),
  answer: protectedProcedure
    .input(feedbackAnswerInput)
    .mutation(({ ctx, input }) => answerFeedback(ctx.session.user.id, input)),
  dismiss: protectedProcedure
    .input(z.object({ id: z.string().min(1) }))
    .mutation(({ ctx, input }) =>
      dismissFeedback(ctx.session.user.id, input.id),
    ),
  summary: adminProcedure.query(() => feedbackSummary()),
});
