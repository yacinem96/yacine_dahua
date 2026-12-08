import { ar } from "./ar";
import { fr, type Dictionary } from "./fr";

export type Locale = "fr" | "ar";
export type { Dictionary };

export const dictionaries: Record<Locale, Dictionary> = { fr, ar };

export const localePath: Record<Locale, string> = { fr: "/", ar: "/ar" };
