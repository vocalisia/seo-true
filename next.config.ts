import type { NextConfig } from "next";
import { legacySeo3000RecoveryRedirects } from "./lib/legacy-seo3000-404-redirects-20260829";

const nextConfig: NextConfig = {
  experimental: { globalNotFound: true },
  turbopack: {
    root: process.cwd(),
  },
  async redirects() {
    return [
      ...legacySeo3000RecoveryRedirects,
      {
        source: "/blog/google-penalite-contenu-genere-par-ia-2026",
        destination: "/blog/contenu-ia-et-google-penalite-ou-opportunite-en-2025",
        permanent: true,
      },
      {
        source: "/blog/link-building-2025-strategie-complete-pour-obtenir-des-backlinks",
        destination: "/blog/netlinking-strategie-complete-pour-obtenir-des-backlinks-puissants-2026",
        permanent: true,
      },
      {
        source: "/blog/link-building-2026-strategie-complete-pour-obtenir-des-backlinks",
        destination: "/blog/netlinking-strategie-complete-pour-obtenir-des-backlinks-puissants-2026",
        permanent: true,
      },
      {
        source: "/blog/getautoseo-review-2026-pricing-alternatives-and-honest-verdict",
        destination: "/blog/getautoseo-review-2026-honest-alternatives-and-limits",
        permanent: true,
      },
      {
        source: "/blog/best-autoseo-alternatives-2026-complete-comparison",
        destination: "/getautoseo-alternative",
        permanent: true,
      },
      {
        source: "/blog/best-autoseo-alternatives-2026-proof-and-workflow-comparison",
        destination: "/getautoseo-alternative",
        permanent: true,
      },
      {
        source: "/blog/autoseo-avis-2026-test-complet-et-meilleures-alternatives",
        destination: "/blog/autoseo-avis-2026-limites-preuves-et-alternatives",
        permanent: true,
      },
      {
        source: "/blog/seo-on-page-les-10-techniques-indispensables-en-2026",
        destination: "/blog/seo-on-page-les-10-techniques-indispensables-en-2025",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/index.html" },
        { source: "/admin", destination: "/index.html" },
        { source: "/register", destination: "/index.html" },
      ],
    };
  },
};

export default nextConfig;
