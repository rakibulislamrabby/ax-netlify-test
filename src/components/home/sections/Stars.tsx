import { LucideIcon } from "@/components/LucideIcon";

export function Stars() {
  return (
    <>
      {Array.from({ length: 5 }).map((_, i) => (
        <LucideIcon
          key={i}
          name="star"
          size={13}
          style={{ fill: "currentColor" }}
        />
      ))}
    </>
  );
}
