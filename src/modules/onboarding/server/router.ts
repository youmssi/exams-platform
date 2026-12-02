import { z } from "zod";
import { createTRPCRouter, protectedProcedure } from "@/trpc/init";
import { markTourSeen, seenTours } from "./service";

export const onboardingRouter = createTRPCRouter({
  seen: protectedProcedure.query(({ ctx }) => seenTours(ctx.session.user.id)),
  markSeen: protectedProcedure
    .input(z.object({ role: z.enum(["candidate", "assistant"]) }))
    .mutation(({ ctx, input }) =>
      markTourSeen(ctx.session.user.id, input.role),
    ),
});
