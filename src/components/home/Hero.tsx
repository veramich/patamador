import Image from "next/image";
import { SITE_NAME, ROLE } from "@/lib/site";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-pine-700 text-cream">
      {/* Background collage — anchored left so the app screens frame the copy */}
      <div className="absolute inset-0" aria-hidden="true">
        {/* Desktop */}
        <Image
          src="/images/Hero-Desktop.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hidden object-cover object-left sm:block"
        />
        {/* Mobile */}
        <Image
          src="/images/Hero-Mobile.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="block object-cover object-center sm:hidden"
        />
        {/* Green tint for legibility — lighter over the artwork, darker under the copy */}
        <div className="absolute inset-0 bg-pine-700/75" />
        <div className="absolute inset-0 bg-gradient-to-l from-pine-700/40 via-pine-700/85 to-pine-700/55" />
      </div>

      <div className="container-page relative">
        <div className="flex min-h-[22rem] flex-col items-center justify-center gap-8 py-16 text-center sm:min-h-[26rem] sm:py-24 md:flex-row md:gap-12 md:text-left">
          <Image
            src="/images/PortraitPhoto.png"
            alt={`${SITE_NAME}, ${ROLE}`}
            width={753}
            height={753}
            priority
            className="h-56 w-56 shrink-0 rounded-full object-cover sm:h-64 sm:w-64 md:h-72 md:w-72"
          />
          <div className="max-w-lg">
            <h1 className="font-serif text-4xl leading-tight text-cream sm:text-5xl md:text-6xl">
              Meet Patricia,
            </h1>
            <p className="mt-2 text-lg text-cream/90">
              <em className="font-body italic">
                (You can call me Pat for short)
              </em>
            </p>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-cream/90">
              Product designer with four years of freelance experience in
              research, UX design, and full-stack development. Looking to bring
              design and development skills to a full-time team.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3 md:justify-start">
              <a
                href="/patricia_amador_resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light"
              >
                View Resume
              </a>
              <a
                href="https://www.linkedin.com/in/patamador"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light"
              >
                Connect on LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
