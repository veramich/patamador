"use client";

import Script from "next/script";

// JotForm website widget hosting the reviews section.
//
// The embed script injects the widget into the div below, matched by id.
const JOTFORM_WIDGET_ID = "019f5852d3b870008db523ec769df575b34c";

const TRUSTPILOT_PROFILE_URL =
  "https://www.trustpilot.com/review/patitacreative.com";

export default function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-24 py-16 md:py-20">
      <div className="container-page">
        <h2 className="text-center text-3xl md:text-4xl">Reviews</h2>

        {/* Tighter than the usual `mt-10`: the JotForm embed ships with its own
            padding above the review cards. */}
        <div className="mt-2">
          <div id={`JFWebsiteWidget-${JOTFORM_WIDGET_ID}`} />
          <Script
            src={`https://www.jotform.com/website-widgets/embed/${JOTFORM_WIDGET_ID}`}
            strategy="afterInteractive"
          />
        </div>

        <div className="mt-2 text-center">
          <a
            href={TRUSTPILOT_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            View on Trustpilot
          </a>
        </div>
      </div>
    </section>
  );
}
