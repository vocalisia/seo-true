import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    template: "%s - SEO-True Blog",
    default: "Blog SEO - SEO-True",
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
