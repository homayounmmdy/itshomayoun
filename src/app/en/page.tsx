import type { Metadata } from "next";
import Home from "@/components/site/home";

export const metadata: Metadata = {
  title: { absolute: "Homayoun · Stories and experiences" },
  description: "Homayoun Mohammadi writes about what he has lived, the books he reads and the things he loves, in English and Persian.",
  alternates: { canonical: "/en", languages: { fa: "/", en: "/en", "x-default": "/" } },
  openGraph: { locale: "en_US" },
};

export default function Page() {
  return <Home lang="en" />;
}
