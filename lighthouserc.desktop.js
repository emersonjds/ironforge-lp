module.exports = {
  ci: {
    collect: {
      staticDistDir: "./out",
      url: [
        "http://localhost/",
        "http://localhost/privacidade/",
        "http://localhost/termos/",
        "http://localhost/modelo-2/",
        "http://localhost/modelo-4/",
        "http://localhost/modelo-5/",
        "http://localhost/modelo-6/",
        "http://localhost/modelo-1/",
      ],
      numberOfRuns: 3,
      settings: {
        // page is noindex while personas are live (IRON-141)
        skipAudits: ["is-crawlable"],
        preset: "desktop",
        chromeFlags: "--headless=new --no-sandbox",
      },
    },
    assert: {
      assertions: {
        "categories:performance": ["error", { minScore: 1 }],
        "categories:accessibility": ["error", { minScore: 1 }],
        "categories:best-practices": ["error", { minScore: 1 }],
        "categories:seo": ["error", { minScore: 1 }],
        // page is noindex while personas are live (IRON-141)
        "is-crawlable": "off",
      },
    },
    upload: {
      target: "filesystem",
      outputDir: "./.lighthouseci/desktop",
    },
  },
};
