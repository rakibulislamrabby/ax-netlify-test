export type ActiveLink =
  | "feature"
  | "products"
  | "solutions"
  | "pricing"
  | "about"
  | "blog"
  | null;

export interface PageMetadata {
  title: string;
  description: string;
  layout: "main" | "policy" | "minimal";
  activeLink: ActiveLink;
}
