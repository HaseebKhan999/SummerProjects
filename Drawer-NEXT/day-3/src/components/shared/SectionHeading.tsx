import type { SectionHeadingProps } from "@/types";

export function SectionHeading({ title }: SectionHeadingProps) {
  return <h3 className="section-heading">{title}</h3>;
}