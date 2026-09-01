import SkillBlock, { type Skill } from "./SkillBlock";

const TECHNICAL: Skill[] = [
  {
    title: "Product Designer",
    image: "/images/ProductDesigner.jpg",
    alt: "The VendorMaps app on a phone",
    points: [
      "User Interface Design",
      "User Research",
      "AI Prompting",
      "Brand Strategy",
      "Marketing Strategy",
      "Problem Solver",
    ],
    priority: true,
  },
  {
    title: "Full Stack Developer",
    image: "/images/FullStackDeveloper.jpg",
    alt: "A laptop showing code in a café",
    points: ["Frontend", "Backend", "Mapping", "Integrations", "Deployment", "CMS"],
  },
  {
    title: "Graphic Designer",
    image: "/images/GraphicDesigner.jpg",
    alt: "A camera photographing a maroon cap",
    points: [
      "Figma",
      "Adobe Illustrator",
      "Adobe Photoshop",
      "Adobe Lightroom",
      "CapCut",
      "Edits",
    ],
  },
];

const PERSONAL: Skill[] = [
  {
    title: "Single Mom of a Toddler",
    image: "/images/SingleMom.jpg",
    alt: "Patricia and her toddler at a playground",
    points: [
      "Multi-Tasking",
      "Time Management",
      "Conflict Resolution",
      "Negotiation",
      "Empathy & Patience",
      "Mentorship",
    ],
  },
  {
    title: "Long-Distance Runner",
    image: "/images/Long-DistanceRunner.jpg",
    alt: "A community run club group photo",
    points: [
      "Self-Motivation",
      "Self-Discipline",
      "Mental Resilience",
      "Goal-Oriented",
      "Strategic Planning",
      "Consistency",
    ],
  },
  {
    title: "1st Generation Chicana",
    image: "/images/1stGenChicana.jpg",
    alt: "Patricia at the Welcome to South Central mural",
    points: [
      "Spanish Speaking",
      "Cultural Advocacy",
      "Adaptability",
      "Resourcefulness",
      "Community-Minded",
      "Critical Thinking",
    ],
  },
];

export function TechnicalSkills() {
  return <SkillGroup heading="Technical Skills" skills={TECHNICAL} />;
}

export function PersonalSkills() {
  return <SkillGroup heading="Personal Skills" skills={PERSONAL} />;
}

function SkillGroup({ heading, skills }: { heading: string; skills: Skill[] }) {
  return (
    <section className="py-12 md:py-16">
      <div className="container-page">
        <h2 className="text-center text-3xl md:text-4xl">{heading}</h2>
        <div className="mt-10 flex flex-col gap-12 md:gap-16">
          {skills.map((s, i) => (
            <SkillBlock key={s.title} {...s} flipped={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
