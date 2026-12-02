import { connection } from "next/server";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { FeedbackSummary } from "@/modules/feedback";
import { HydrateClient, prefetch, trpc } from "@/trpc/server";

async function Data() {
  await connection();
  prefetch(trpc.feedback.summary.queryOptions());
  return (
    <HydrateClient>
      <FeedbackSummary />
    </HydrateClient>
  );
}

export default function AdminFeedbackPage() {
  return (
    <Suspense fallback={<Skeleton className="h-96 w-full" />}>
      <Data />
    </Suspense>
  );
}
