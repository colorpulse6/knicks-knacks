import { within } from "@testing-library/dom";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { examples } from "../data/examples";
import { siteConfig } from "../lib/site";
import ExamplesIndexPage, { metadata } from "./page";

function renderExamplesHub() {
  const container = document.createElement("div");
  container.innerHTML = renderToStaticMarkup(<ExamplesIndexPage />);
  return container;
}

describe("examples hub route", () => {
  it("publishes self-referencing canonical and social metadata", () => {
    expect(metadata.alternates?.canonical).toBe(`${siteConfig.url}/examples`);
    expect(metadata.openGraph?.url).toBe(`${siteConfig.url}/examples`);
  });

  it("renders a working subpage header back to home and homepage sections", () => {
    const container = renderExamplesHub();
    const header = container.querySelector("header.site-header");
    expect(header).not.toBeNull();

    const homeLink = within(header as HTMLElement).getByRole("link", {
      name: "Regexplain home",
    });
    expect(homeLink).toHaveAttribute("href", "/");

    const nav = header?.querySelector("nav");
    expect(nav).not.toBeNull();
    const links = within(nav as HTMLElement).getAllByRole("link");
    expect(
      links.map((link) => [
        link.textContent?.trim(),
        link.getAttribute("href"),
      ]),
    ).toEqual([
      ["Workbench", "/#workbench"],
      ["How It Works", "/#how-it-works"],
      ["Support", "#support"],
    ]);

    expect(container.querySelector("footer#support")).not.toBeNull();
  });

  it("renders all five checked-in example links without a redundant self-link", () => {
    const container = renderExamplesHub();
    const links = Array.from(
      container.querySelectorAll<HTMLAnchorElement>(
        '#examples a[href^="/examples/"]',
      ),
    );

    expect(links).toHaveLength(5);
    expect(links.map((link) => link.getAttribute("href"))).toEqual(
      examples.map((example) => `/examples/${example.slug}`),
    );
    expect(container.querySelector('#examples a[href="/examples"]')).toBeNull();
  });
});
