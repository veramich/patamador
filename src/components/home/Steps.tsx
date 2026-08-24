import Image from "next/image";

const STEPS = [
  {
    badge: "/assets/Step1.png",
    title: "Free Consultation",
    body: "We chat via phone call or video call to talk to about your business needs so we can plan next steps",
  },
  {
    badge: "/assets/Step2.png",
    title: "Product Creation",
    body: "I spend up to 2-weeks on your project. We'll keep in contact for any details, ideas, and updates",
  },
  {
    badge: "/assets/Step3.png",
    title: "Review & Edit",
    body: "You review the design and reach out for any free edits within one week of the finished product. Then it's all yours!",
  },
];

export default function Steps() {
  return (
    <section className="py-16 md:py-20">
      <div className="container-page">
        <h2 className="text-center text-3xl md:text-4xl">The Steps</h2>

        <ol className="mx-auto mt-10 flex max-w-2xl flex-col gap-8">
          {STEPS.map((step) => (
            <li key={step.title} className="flex items-start gap-5">
              <Image
                src={step.badge}
                alt=""
                width={72}
                height={63}
                className="mt-1 h-14 w-auto shrink-0"
              />
              <div>
                <h3 className="text-xl text-[#123C38]">{step.title}</h3>
                <p className="mt-1 leading-relaxed">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
