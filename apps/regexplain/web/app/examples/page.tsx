import type { Metadata } from "next";

import ExampleGrid from "../components/ExampleGrid";
import SiteFooter from "../components/SiteFooter";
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
      <header className="site-header">
        <div className="site-header__inner">
          <a className="terminal-brand" href="/" aria-label="Regexplain home">
            <span className="terminal-brand__prompt" aria-hidden="true">
              &gt;_
            </span>
            <span>regexplain</span>
          </a>
          <div className="terminal-status" aria-label="JavaScript engine ready">
            <span className="terminal-status__light" aria-hidden="true" />
            ECMASCRIPT READY
          </div>
          <nav className="site-nav" aria-label="Examples navigation">
            <a href="/#workbench">Workbench</a>
            <a href="/#how-it-works">How It Works</a>
            <a href="#support">Support</a>
          </nav>
        </div>
      </header>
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
