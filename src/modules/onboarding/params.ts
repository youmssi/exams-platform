import { parseAsBoolean } from "nuqs/server";

/** `?tour=true` replays the role's guided tour (from the account menu). */
export const tourParam = parseAsBoolean;
