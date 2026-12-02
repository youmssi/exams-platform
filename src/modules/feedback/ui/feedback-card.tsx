"use client";

import { XIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { type FeedbackFlow, SCORE_EMOJI, SCORES } from "../domain/feedback";

/**
 * How did it go? Five emojis; once one is picked, an optional comment and "Send". Closing it is
 * always possible and never asks again before the waiting period.
 */
export function FeedbackCard({
  id,
  flow,
  onAnswer,
  onDismiss,
}: {
  id: string;
  flow: FeedbackFlow;
  onAnswer: (score: number, comment: string) => Promise<unknown>;
  onDismiss: () => void;
}) {
  const t = useTranslations("feedback");
  const [score, setScore] = useState<number | null>(null);
  const [comment, setComment] = useState("");
  const [sending, setSending] = useState(false);
  const send = async (value: number) => {
    setSending(true);
    try {
      await onAnswer(value, comment);
    } finally {
      setSending(false);
    }
  };
  const commentId = `feedback-comment-${id}`;

  return (
    <div className="flex w-[min(22rem,calc(100vw-2rem))] flex-col gap-3 rounded-xl border bg-popover p-4 text-popover-foreground shadow-lg">
      <div className="flex items-start justify-between gap-2">
        <p className="font-medium text-sm">{t(`flows.${flow}`)}</p>
        <Button
          variant="ghost"
          size="icon-xs"
          aria-label={t("later")}
          onClick={onDismiss}
        >
          <XIcon />
        </Button>
      </div>
      <ToggleGroup
        aria-label={t("scoreLabel")}
        variant="outline"
        className="w-full justify-between"
        value={score ? [String(score)] : []}
        onValueChange={([value]) => setScore(value ? Number(value) : null)}
      >
        {SCORES.map((value) => (
          <ToggleGroupItem
            key={value}
            value={String(value)}
            aria-label={t(`scores.${value}`)}
            title={t(`scores.${value}`)}
            className="flex-1 text-xl"
          >
            <span aria-hidden="true">{SCORE_EMOJI[value]}</span>
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      {score && (
        <>
          <Field>
            <FieldLabel
              htmlFor={commentId}
              className="font-normal text-muted-foreground"
            >
              {t("comment")}
            </FieldLabel>
            <Textarea
              id={commentId}
              rows={2}
              maxLength={1000}
              value={comment}
              onChange={(event) => setComment(event.target.value)}
            />
          </Field>
          <Button size="sm" disabled={sending} onClick={() => send(score)}>
            {t("send")}
          </Button>
        </>
      )}
    </div>
  );
}
