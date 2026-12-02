"use client";

import { useSuspenseQuery } from "@tanstack/react-query";
import { useFormatter, useTranslations } from "next-intl";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
} from "@/components/ui/item";
import { useTRPC } from "@/trpc/client";
import { emojiFor, SCORE_EMOJI } from "../domain/feedback";

/** Satisfaction per flow, with the spread of answers, then what people wrote. */
export function FeedbackSummary() {
  const t = useTranslations("feedback");
  const format = useFormatter();
  const trpc = useTRPC();
  const { data } = useSuspenseQuery(trpc.feedback.summary.queryOptions());

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="font-semibold text-2xl">{t("admin.title")}</h1>
        <p className="text-muted-foreground text-sm">{t("admin.subtitle")}</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {data.flows.map((flow) => (
          <Card key={flow.flow} size="sm">
            <CardHeader>
              <CardDescription>{t(`admin.flows.${flow.flow}`)}</CardDescription>
              <CardTitle className="flex items-baseline gap-2 text-2xl tabular-nums">
                {flow.average === null ? (
                  "—"
                ) : (
                  <>
                    <span aria-hidden="true">{emojiFor(flow.average)}</span>
                    {format.number(flow.average)}
                    <span className="text-muted-foreground text-sm">/ 5</span>
                  </>
                )}
              </CardTitle>
            </CardHeader>
            <CardFooter className="flex-wrap gap-2 text-muted-foreground text-xs">
              {t("admin.count", { count: flow.count })}
              {flow.count > 0 &&
                flow.spread.map((count, index) => (
                  <span key={SCORE_EMOJI[(index + 1) as 1]}>
                    {SCORE_EMOJI[(index + 1) as 1 | 2 | 3 | 4 | 5]} {count}
                  </span>
                ))}
            </CardFooter>
          </Card>
        ))}
      </div>
      <section className="flex flex-col gap-3">
        <h2 className="font-semibold text-lg">{t("admin.comments")}</h2>
        {data.comments.length === 0 ? (
          <Empty className="border">
            <EmptyHeader>
              <EmptyTitle>{t("admin.empty.title")}</EmptyTitle>
              <EmptyDescription>
                {t("admin.empty.description")}
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <ItemGroup>
            {data.comments.map((answer) => (
              <Item key={answer.id} variant="outline">
                <ItemContent>
                  <ItemTitle>
                    <span aria-hidden="true">
                      {SCORE_EMOJI[answer.score as 1 | 2 | 3 | 4 | 5]}
                    </span>
                    {t(`admin.flows.${answer.flow}`)}
                  </ItemTitle>
                  <ItemDescription className="line-clamp-none">
                    {answer.comment}
                    {answer.answeredAt && (
                      <>
                        <br />
                        {format.dateTime(new Date(answer.answeredAt), {
                          dateStyle: "medium",
                        })}
                      </>
                    )}
                  </ItemDescription>
                </ItemContent>
              </Item>
            ))}
          </ItemGroup>
        )}
      </section>
    </div>
  );
}
