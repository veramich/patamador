import EmailLink from "./EmailLink";
import { EMAIL_ARIA_LABEL, LINKEDIN_URL } from "@/lib/site";

export default function GetInTouch() {
  return (
    <section id="contact" className="scroll-mt-24 py-16 md:py-20">
      <div className="container-page">
        <div className="mx-auto max-w-2xl rounded-[1.5rem] border border-pine/25 bg-cream px-6 py-10 text-center md:px-10">
          <h2 className="text-3xl md:text-4xl">Let's Work Together</h2>
          <p className="mx-auto mt-4 max-w-md leading-relaxed">
            Seems like I'm a great fit for your team! Let's Connect.
            <br />
            I'm available Monday - Friday, 9 am - 2 pm
          </p>
          {/* Same outline-button pair as the hero, in the light variant for
              this cream card. */}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <EmailLink aria-label={EMAIL_ARIA_LABEL} className="btn btn-outline">
              Email Me
            </EmailLink>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              Connect on LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
