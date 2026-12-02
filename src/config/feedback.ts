/** Feedback after key flows (EXM-028). */
export const feedbackConfig = {
  /** Ask the same person about the same flow at most once in this many days. */
  askEveryDays: 30,
  /** A request nobody answered goes away after this many days. */
  pendingForDays: 7,
} as const;
