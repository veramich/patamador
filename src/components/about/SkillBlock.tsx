import Image from "next/image";

export type Skill = {
  title: string;
  image: string;
  alt: string;
  points: string[];
  /** Set on the first block so the LCP image loads eagerly. */
  priority?: boolean;
  /** Puts the image on the right, so alternating blocks read in a Z-pattern. */
  flipped?: boolean;
};

export default function SkillBlock({
  title,
  image,
  alt,
  points,
  priority,
  flipped,
}: Skill) {
  return (
    // A horizontal card: image on one side, title and skill list on the other.
    <div
      className={`flex flex-col items-center gap-8 rounded-2xl p-6 text-center md:gap-12 md:text-left ${
        flipped ? "md:flex-row-reverse" : "md:flex-row"
      }`}
    >
      <Image
        src={image}
        alt={alt}
        width={680}
        height={510}
        priority={priority}
        className="aspect-[4/3] w-full max-w-[16rem] shrink-0 rounded-2xl object-cover md:max-w-[20rem]"
      />
      <div>
        <h3 className="text-xl md:text-2xl">{title}</h3>
        <ul className="mt-3 space-y-1 text-[0.95rem]">
          {points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
