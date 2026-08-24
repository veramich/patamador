import Image from "next/image";
import Link from "next/link";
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
        <div className="flex min-h-[22rem] flex-col items-center justify-center py-16 text-center sm:min-h-[26rem] sm:py-24">
          <div className="max-w-lg">
            <h1 className="font-serif text-4xl leading-tight text-cream sm:text-5xl md:text-6xl">
              {SITE_NAME}
            </h1>
            <p className="mx-auto mt-4 max-w-md text-lg leading-relaxed text-cream/90">
              {ROLE} building websites, brand identities, and digital products
              for small businesses
            </p>
            <div className="mt-7">
              <Link href="/work" className="btn btn-outline-light">
                View Work
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
