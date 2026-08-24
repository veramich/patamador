import Image from "next/image";

export default function Intro() {
  return (
    <section className="pt-12 md:pt-16">
      <div className="container-page">
        {/* Meet Patita */}
        <div className="flex flex-col items-center gap-8 text-center md:flex-row md:justify-center md:gap-12 md:text-left">
          <Image
            src="/images/PortraitPhoto.png"
            alt="Patricia (Patita), founder of Patita Creative"
            width={753}
            height={753}
            priority
            className="h-40 w-40 rounded-full object-cover sm:h-52 sm:w-52"
          />
          <div>
            <h1 className="text-3xl leading-tight sm:text-4xl">
              Meet Patricia,
              <br />
              <em className="text-2xl sm:text-3xl">a.k.a.</em>
              <br />
              <span className="text-4xl sm:text-5xl">Patita</span>
            </h1>
            <p className="mt-3">
              <em>(You can call me Pat for short)</em>
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="/patricia_amador_resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                View Resume
              </a>
              <a
                href="https://www.linkedin.com/in/patamador"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                Connect on LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* What Does Patita Mean? */}
        <div className="mx-auto mt-12 max-w-4xl rounded-[1.5rem] border border-pine/25 bg-cream px-6 py-8 md:px-10 md:py-10">
          <div className="flex flex-col items-center gap-8 text-center">
            <div>
              <Image
                src="/assets/BlankPaw.svg"
                alt=""
                width={48}
                height={42}
                className="mx-auto h-9 w-auto"
              />
              <h2 className="mt-2 text-2xl">What Does Patita Mean?</h2>
              <p className="mt-1 text-sm">A couple things actually.</p>
            </div>

            <div>
              <p>In Spanish, Patita is:</p>
              <ol className="mt-2 space-y-1">
                <li>1. An endearing nickname for Patricia</li>
                <li>2. A term for &ldquo;little paw&rdquo; or &ldquo;little foot&rdquo;</li>
                <li>3. A term for a female duckling</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
