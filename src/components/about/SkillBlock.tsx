import Image from "next/image";

export type Skill = {
  title: string;
  image: string;
  alt: string;
  points: string[];
  /** Set on the first block so the LCP image loads eagerly. */
  priority?: boolean;
};

export default function SkillBlock({ title, image, alt, points, priority }: Skill) {
  return (
    // A vertical card: image on top, then centered title and skill list.
    <div className="flex flex-col items-center rounded-2xl border-4 border-pine p-6 text-center">
      <Image
        src={image}
        alt={alt}
        width={510}
        height={510}
        priority={priority}
        className="aspect-square w-full max-w-[16rem] rounded-2xl object-cover"
      />
      <h3 className="mt-6 text-xl">{title}</h3>
      <ul className="mt-3 space-y-1 text-[0.95rem]">
        {points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </div>
  );
}
