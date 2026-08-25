import CaseStudyCard from "@/components/work/CaseStudyCard";
import { CASE_STUDIES } from "@/lib/caseStudies";

/**
 * Stacked case-study cards, each an image/text pair with the image side
 * alternating so the eye zig-zags down the page (Z pattern). Shared by the
 * home page's "My Work" section.
 */
export default function CaseStudyList({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      className={`mx-auto flex max-w-4xl flex-col gap-10 md:gap-20 ${className}`}
    >
      {CASE_STUDIES.map((study, i) => (
        <CaseStudyCard key={study.slug} study={study} flipped={i % 2 === 1} />
      ))}
    </div>
  );
}
