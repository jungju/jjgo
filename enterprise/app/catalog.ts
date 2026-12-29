import { modelWords } from "./deliverables";
export const productIds = [
  "ax",
  "infra",
  "security",
  "education",
  "advisory",
] as const;
export type Product = (typeof productIds)[number];
export const productNames: Record<Product, string> = modelWords;
