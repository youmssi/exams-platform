import { z } from "zod";

/** Messages are translation keys from the `validation` namespace. */
export const feedbackAnswerInput = z.object({
  id: z.string().min(1),
  score: z.int().min(1).max(5),
  comment: z.string().trim().max(1000, "tooLong"),
});
