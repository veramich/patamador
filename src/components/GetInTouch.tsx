import Link from "next/link";

/**
 * Closing call-to-action, shown at the bottom of the home page and every case
 * study.
 *
 * Replaces the business site's "Ready to Chat?" section, which embedded a
 * Calendly booking widget. A portfolio isn't selling a scheduled consultation,
 * so this points at /contact instead — and keeps the site free of third-party
 * scripts. The section rhythm (py-16/md:py-20, centered h2) matches the
 * sections above it so the page cadence is unchanged.
 */
export default function GetInTouch() {
  return (
    <section id="contact" className="scroll-mt-24 py-16 md:py-20">
      <div className="container-page">
        <div className="mx-auto max-w-2xl rounded-[1.5rem] border border-pine/25 bg-cream px-6 py-10 text-center md:px-10">
          <h2 className="text-3xl md:text-4xl">Let&apos;s Work Together</h2>
          <p className="mx-auto mt-4 max-w-md leading-relaxed">
            Have a project in mind, or just want to talk shop? I&apos;d love to
            hear what you&apos;re building.
          </p>
          <div className="mt-8">
            <Link href="/contact" className="btn btn-primary">
              Get in Touch
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
