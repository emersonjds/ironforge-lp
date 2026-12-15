import { describe, expect, it } from "vitest";
import { FAQ } from "./faq";
import { structuredDataJson } from "./structured-data";

const parsed = JSON.parse(structuredDataJson);
const nodeOfType = (type: string) =>
  parsed["@graph"].find((node: { "@type": string }) => node["@type"] === type);

describe("structured data", () => {
  it("describes the organization, site, software and FAQ in one graph", () => {
    expect(parsed["@context"]).toBe("https://schema.org");
    expect(
      parsed["@graph"].map((node: { "@type": string }) => node["@type"]),
    ).toEqual(["Organization", "WebSite", "SoftwareApplication", "FAQPage"]);
    expect(nodeOfType("Organization").logo).toBe(
      "https://web-production-fe757aee.up.railway.app/icon.svg",
    );
  });

  it("offers the plans as a BRL price range without ratings or reviews", () => {
    const software = nodeOfType("SoftwareApplication");
    expect(software.operatingSystem).toBe("Web, iOS, Android");
    expect(software.offers).toEqual({
      "@type": "AggregateOffer",
      lowPrice: 12.9,
      highPrice: 69.9,
      priceCurrency: "BRL",
      offerCount: 4,
    });
    expect(structuredDataJson).not.toMatch(/AggregateRating|Review/);
  });

  it("mirrors the visible FAQ", () => {
    expect(nodeOfType("FAQPage").mainEntity).toEqual(
      FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    );
  });

  it("escapes markup so the script cannot be closed early", () => {
    expect(structuredDataJson).not.toContain("<");
  });
});
