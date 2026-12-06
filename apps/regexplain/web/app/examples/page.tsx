import type { Metadata } from "next";

import ExampleGrid from "../components/ExampleGrid";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { createPageMetadata } from "../lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Regex Examples Library | Regexplain",
  description:
    "Browse practical JavaScript regular expression examples with token-by-token breakdowns, match tests, limitations, and common mistakes.",
  path: "/examples",
});

export default function ExamplesIndexPage() {
  return (
    <>
      <SiteHeader />
      <main className="site-main">
        <section className="hero" aria-labelledby="examples-hub-title">
          <div className="hero__intro">
            <p className="hero__eyebrow">REGEX LIBRARY / INDEX</p>
            <h1 id="examples-hub-title">Regex Examples</h1>
            <p className="hero__lede">
              Practical JavaScript regular expressions with clear token
              breakdowns, passing and failing test strings, and real-world
              tradeoffs.
            </p>
          </div>
        </section>
        <ExampleGrid />
      </main>
      <SiteFooter />
    </>
  );
}
