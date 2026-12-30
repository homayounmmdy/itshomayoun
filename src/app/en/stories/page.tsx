import type { Metadata } from "next";
import StoriesIndex from "@/components/site/stories-index";

export const metadata: Metadata = {
  title: "Stories",
  description: "Homayoun's stories: about himself, what he has lived and what he loves, in English and Persian.",
  alternates: { canonical: "/en/stories", languages: { fa: "/stories", en: "/en/stories", "x-default": "/stories" } },
};

export default function Page() {
  return <StoriesIndex lang="en" />;
}
