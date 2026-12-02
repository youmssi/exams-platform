"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef } from "react";
import { toast } from "sonner";
import { LiveUpdates } from "@/modules/realtime/client";
import { useTRPC } from "@/trpc/client";
import { FeedbackCard } from "./feedback-card";

const POLL_MS = 60_000;

/**
 * Shows the pending feedback request, if any, as a small card that never blocks the page. The
 * server decides when to ask (after key flows, at most every 30 days); this only displays it.
 */
export function FeedbackPrompter() {
  const trpc = useTRPC();
  const queryClient = useQueryClient();
  const refresh = useCallback(
    () =>
      queryClient.invalidateQueries({
        queryKey: trpc.feedback.pending.queryKey(),
      }),
    [queryClient, trpc],
  );
  return (
    <LiveUpdates source="user" onChange={refresh}>
      {(state) => <Prompt live={state.live} />}
    </LiveUpdates>
  );
}

function Prompt({ live }: { live: boolean }) {
  const t = useTranslations("feedback");
  const tCommon = useTranslations("common");
  const trpc = useTRPC();
  const queryClient = useQueryClient();
  const shown = useRef<string | null>(null);
  const { data: request } = useQuery({
    ...trpc.feedback.pending.queryOptions(),
    refetchInterval: live ? false : POLL_MS,
  });
  const done = () =>
    queryClient.invalidateQueries({
      queryKey: trpc.feedback.pending.queryKey(),
    });
  const answer = useMutation(
    trpc.feedback.answer.mutationOptions({
      onError: () => toast.error(tCommon("error")),
      onSuccess: async (_, { id }) => {
        toast.dismiss(id);
        toast.success(t("thanks"));
        await done();
      },
    }),
  );
  const dismiss = useMutation(
    trpc.feedback.dismiss.mutationOptions({ onSuccess: done }),
  );

  useEffect(() => {
    if (!request || shown.current === request.id) return;
    shown.current = request.id;
    const { id, flow } = request;
    toast.custom(
      () => (
        <FeedbackCard
          id={id}
          flow={flow}
          onAnswer={(score, comment) =>
            answer.mutateAsync({ id, score, comment })
          }
          onDismiss={() => {
            toast.dismiss(id);
            dismiss.mutate({ id });
          }}
        />
      ),
      {
        id,
        duration: Number.POSITIVE_INFINITY,
        position: "bottom-right",
        unstyled: true,
      },
    );
  }, [request, answer, dismiss]);

  return null;
}
