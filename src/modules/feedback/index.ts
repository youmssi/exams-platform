/** Public server API of the `feedback` module (EXM-028). */
export type { FeedbackFlow } from "./domain/feedback";
export { feedbackRouter } from "./server/router";
export { requestFeedback } from "./server/service";
export { FeedbackPrompter } from "./ui/feedback-prompter";
export { FeedbackSummary } from "./ui/feedback-summary";
