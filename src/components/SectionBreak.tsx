import Image from "next/image";

/** Decorative dot-dash divider between sections. */
export default function SectionBreak({ className = "" }: { className?: string }) {
  return (
    <div className={`flex justify-center ${className}`} aria-hidden="true">
      <Image
        src="/assets/SectionBreak.png"
        alt=""
        width={276}
        height={30}
        className="h-auto w-40 opacity-90"
      />
    </div>
  );
}
