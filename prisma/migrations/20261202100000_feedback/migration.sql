-- CreateEnum
CREATE TYPE "FeedbackFlow" AS ENUM ('PUBLISHED', 'BOOKING_CONFIRMED', 'PAYMENT_CLOSED', 'RESERVATION_DECLARED', 'PAYMENT_RECEIVED', 'DISPUTE_DECIDED');

-- CreateTable
CREATE TABLE "feedback" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "flow" "FeedbackFlow" NOT NULL,
    "score" INTEGER,
    "comment" TEXT,
    "answeredAt" TIMESTAMP(3),
    "dismissedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "feedback_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "feedback_userId_flow_createdAt_idx" ON "feedback"("userId", "flow", "createdAt");

-- CreateIndex
CREATE INDEX "feedback_flow_answeredAt_idx" ON "feedback"("flow", "answeredAt");

-- AddForeignKey
ALTER TABLE "feedback" ADD CONSTRAINT "feedback_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

