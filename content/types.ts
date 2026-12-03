export type Lang = "en" | "hi";

export type IconName =
  | "book"
  | "sensory"
  | "speech"
  | "shapes"
  | "megaphone"
  | "oneToOne"
  | "heart"
  | "medal"
  | "tools"
  | "cap"
  | "users"
  | "lamp";

export interface Programme {
  id: string;
  title: string;
  icon: IconName;
  text: string;
}

export interface DonationTierCopy {
  amount: number;
  label: string;
  icon: IconName;
  headline: string;
  bullets: string[];
}

export const concernKeys = [
  "autism",
  "cp",
  "visual",
  "hearing",
  "intellectual",
  "down",
  "speech",
  "adhd",
  "sensory",
  "multiple",
  "notsure",
] as const;

export const ageBandKeys = ["0-3", "4-6", "7-12", "13-18", "18+"] as const;
