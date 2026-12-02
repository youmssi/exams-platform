/**
 * Guided tours (EXM-027): one per role, 3 to 5 steps, on the role's own page. Each step points at a
 * `data-tour` element; when that element is hidden (e.g. the sidebar on a phone), the next target
 * in the list is used, and the step is skipped if none is visible.
 */
export type TourRole = "candidate" | "assistant";

export type TourStep = { id: string; targets: string[] };

export const TOURS: Record<
  TourRole,
  { page: "sessions" | "queue"; steps: TourStep[] }
> = {
  candidate: {
    page: "sessions",
    steps: [
      { id: "sessions", targets: ["sessions"] },
      { id: "beneficiaries", targets: ["nav-beneficiaries", "menu"] },
      { id: "requests", targets: ["nav-requests", "menu"] },
      { id: "notifications", targets: ["notifications"] },
      { id: "roleSwitch", targets: ["role-switch"] },
    ],
  },
  assistant: {
    page: "queue",
    steps: [
      { id: "queue", targets: ["queue"] },
      { id: "account", targets: ["account", "menu"] },
      { id: "notifications", targets: ["notifications"] },
      { id: "blacklist", targets: ["nav-blacklist", "menu"] },
      { id: "roleSwitch", targets: ["role-switch"] },
    ],
  },
};

/** The first target that is on screen, or null to skip the step. */
export const firstVisible = (
  targets: string[],
  isVisible: (target: string) => boolean,
) => targets.find(isVisible) ?? null;

/** Steps that can be shown, each with its resolved target, without two steps on the same one. */
export function visibleSteps(
  steps: TourStep[],
  isVisible: (target: string) => boolean,
) {
  const used = new Set<string>();
  return steps.flatMap((step) => {
    const target = firstVisible(
      step.targets.filter((candidate) => !used.has(candidate)),
      isVisible,
    );
    if (!target) return [];
    used.add(target);
    return [{ ...step, target }];
  });
}
