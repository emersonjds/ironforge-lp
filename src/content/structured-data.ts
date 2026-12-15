import { FAQ } from "./faq";
import { NETWORK_PLAN, PLANS, PRODUCT, SITE_URL } from "./product";

const offers = [...PLANS, NETWORK_PLAN];

const monthlyPrices = offers.map((plan) =>
  Number(plan.monthly.replace("R$ ", "").replace(",", ".")),
);

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: PRODUCT.name,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/icon.svg`,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: PRODUCT.name,
      url: `${SITE_URL}/`,
      inLanguage: "pt-BR",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      name: PRODUCT.name,
      description: PRODUCT.summary,
      url: `${SITE_URL}/`,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web, iOS, Android",
      offers: {
        "@type": "AggregateOffer",
        lowPrice: Math.min(...monthlyPrices),
        highPrice: Math.max(...monthlyPrices),
        priceCurrency: "BRL",
        offerCount: offers.length,
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ],
};

export const structuredDataJson = JSON.stringify(structuredData).replaceAll(
  "<",
  "\\u003c",
);
