"use client";

import "driver.js/dist/driver.css";
import { useMutation, useSuspenseQuery } from "@tanstack/react-query";
import { driver } from "driver.js";
import { useTranslations } from "next-intl";
import { useQueryState } from "nuqs";
import { useEffect, useRef } from "react";
import { routes } from "@/config/routes";
import { usePathname } from "@/i18n/navigation";
import { useTRPC } from "@/trpc/client";
import { TOURS, type TourRole, visibleSteps } from "../domain/tours";
import { tourParam } from "../params";

/** Lets the page render and settle before pointing at its elements. */
const START_DELAY_MS = 600;

const isVisible = (target: string) => {
  const element = document.querySelector(`[data-tour="${target}"]`);
  return Boolean(element && element.getClientRects().length > 0);
};

/**
 * The role's short tour, shown once per account on its own page and replayed on demand
 * (`?tour=true`). It can be closed at any step; closing counts as seen.
 */
export function GuidedTour({ role }: { role: TourRole }) {
  const t = useTranslations("onboarding");
  const trpc = useTRPC();
  const pathname = usePathname();
  const [replay, setReplay] = useQueryState("tour", tourParam);
  const { data: seen } = useSuspenseQuery(trpc.onboarding.seen.queryOptions());
  const markSeen = useMutation(trpc.onboarding.markSeen.mutationOptions());
  const running = useRef(false);
  const tour = TOURS[role];
  const onPage = pathname === routes[tour.page];
  const due = onPage && (replay === true || !seen.includes(role));

  useEffect(() => {
    if (!due || running.current) return;
    const timer = setTimeout(() => {
      const steps = visibleSteps(tour.steps, isVisible);
      if (!steps.length) return;
      running.current = true;
      driver({
        showProgress: true,
        progressText: t("progress", {
          current: "{{current}}",
          total: "{{total}}",
        }),
        nextBtnText: t("next"),
        prevBtnText: t("previous"),
        doneBtnText: t("done"),
        popoverClass: "exams-tour",
        stagePadding: 6,
        stageRadius: 10,
        steps: steps.map((step) => ({
          element: `[data-tour="${step.target}"]`,
          popover: {
            title: t(`${role}.${step.id}.title`),
            description: t(`${role}.${step.id}.body`),
          },
        })),
        onDestroyed: () => {
          running.current = false;
          if (!seen.includes(role)) markSeen.mutate({ role });
          setReplay(null);
        },
      }).drive();
    }, START_DELAY_MS);
    return () => clearTimeout(timer);
  }, [due, role, seen, t, tour.steps, markSeen, setReplay]);

  return null;
}
