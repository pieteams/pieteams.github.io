import { defineConfig } from "vitepress";

const SITE_URL = "https://pieteams.github.io";
const GOOGLE_TAG_ID = "GTM-MRJKH4X8";

export default defineConfig({
  title: "PieTeams",
  titleTemplate: ":title — PieTeams",
  description:
    "PieTeams builds open-source, self-hostable software for knowledge management, master data management and product lifecycle management.",
  lang: "en",
  base: "/",
  cleanUrls: true,
  lastUpdated: true,

  head: [
    [
      "script",
      {
        async: "true",
        src: `https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_ID}`,
      },
    ],
    [
      "script",
      {},
      `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
    ],
    [
      "script",
      {
        async: "true",
        src: "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3177606357477709",
        crossorigin: "anonymous",
      },
    ],
    ["link", { rel: "icon", type: "image/svg+xml", href: "/logo.svg" }],
    ["meta", { name: "theme-color", content: "#3451b2" }],
    ["meta", { name: "author", content: "PieTeams" }],
    [
      "meta",
      {
        name: "google-adsense-account",
        content: "ca-pub-3177606357477709",
      },
    ],
    ["meta", { property: "og:type", content: "website" }],
    ["meta", { property: "og:site_name", content: "PieTeams" }],
    [
      "meta",
      {
        property: "og:description",
        content:
          "Open-source, self-hostable systems for knowledge, master data and product lifecycle management.",
      },
    ],
    ["meta", { name: "twitter:card", content: "summary" }],
  ],

  transformHtml(code) {
    const noscript = `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${GOOGLE_TAG_ID}" height="0" width="0" style="display:none;visibility:hidden" title="Google Tag Manager"></iframe></noscript>`;
    return code.replace(/<body([^>]*)>/i, `<body$1>${noscript}`);
  },

  transformHead({ pageData }) {
    if (pageData.isNotFound) {
      return [["meta", { name: "robots", content: "noindex, follow" }]];
    }

    const path = pageData.relativePath
      .replace(/(^|\/)index\.md$/, "$1")
      .replace(/\.md$/, "");
    const canonical = `${SITE_URL}/${path}`;
    const tags = [
      ["link", { rel: "canonical", href: canonical }],
      ["meta", { property: "og:url", content: canonical }],
      ["meta", { name: "robots", content: "index, follow" }],
    ];

    if (pageData.relativePath.startsWith("insights/") && pageData.frontmatter.date) {
      tags.push([
        "script",
        { type: "application/ld+json" },
        JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: pageData.title,
          description: pageData.description,
          datePublished: pageData.frontmatter.date,
          url: canonical,
          author: { "@type": "Organization", name: "PieTeams" },
          publisher: { "@type": "Organization", name: "PieTeams" },
        }),
      ] as any);
    }

    return tags;
  },

  sitemap: {
    hostname: `${SITE_URL}/`,
  },

  themeConfig: {
    logo: "/logo.svg",
    siteTitle: "PieTeams",

    nav: [
      { text: "Home", link: "/" },
      { text: "Projects", link: "/projects" },
      { text: "Insights", link: "/insights/", activeMatch: "/insights/" },
      { text: "About", link: "/about" },
      { text: "FAQ", link: "/faq" },
    ],

    sidebar: {
      "/insights/": [
        {
          text: "Insights",
          items: [
            { text: "Overview", link: "/insights/" },
            {
              text: "Search engines for agents",
              link: "/insights/agent-native-knowledge",
            },
            {
              text: "RAG vs. LLM wiki",
              link: "/insights/rag-vs-llm-wiki",
            },
            {
              text: "When to adopt MDM",
              link: "/insights/master-data-management",
            },
            {
              text: "PLM for small manufacturers",
              link: "/insights/plm-for-smes",
            },
          ],
        },
      ],
      "/": [
        {
          text: "PieTeams",
          items: [
            { text: "Projects", link: "/projects" },
            { text: "About", link: "/about" },
            { text: "FAQ", link: "/faq" },
            { text: "Contact", link: "/contact" },
          ],
        },
        {
          text: "Legal",
          items: [
            { text: "Privacy Policy", link: "/privacy" },
            { text: "Terms of Use", link: "/terms" },
          ],
        },
        {
          text: "Project documentation",
          items: [
            { text: "PieKBS", link: `${SITE_URL}/piekbs/` },
            { text: "PieMDM", link: `${SITE_URL}/piemdm/` },
            { text: "PiePLM", link: `${SITE_URL}/pieplm/` },
          ],
        },
      ],
    },

    socialLinks: [
      { icon: "github", link: "https://github.com/pieteams" },
    ],

    search: {
      provider: "local",
    },

    outline: {
      level: [2, 3],
      label: "On this page",
    },

    editLink: {
      pattern:
        "https://github.com/pieteams/pieteams.github.io/edit/main/:path",
      text: "Edit this page on GitHub",
    },

    lastUpdated: {
      text: "Last updated",
      formatOptions: {
        dateStyle: "medium",
      },
    },

    docFooter: {
      prev: "Previous page",
      next: "Next page",
    },

    footer: {
      message:
        'Open-source projects released under the MIT License. <a href="/privacy">Privacy Policy</a> · <a href="/terms">Terms of Use</a> · <a href="/contact">Contact</a>',
      copyright: 'Copyright © 2019-present <a href="https://github.com/pieteams">PieTeams</a>',
    },
  },
});
