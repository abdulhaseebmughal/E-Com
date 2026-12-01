import { useEffect } from "react";
import { SITE } from "../data/site";

const setMeta = (name: string, content: string, attr: "name" | "property" = "name") => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

export function PageMeta({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  useEffect(() => {
    const full = `${title} | ${SITE.brandName}`;
    document.title = full;
    const desc =
      description ??
      "OSHALLO is an editorial luxury fashion store for women, men, kids and accessories.";
    setMeta("description", desc);
    setMeta("og:title", full, "property");
    setMeta("og:description", desc, "property");
    setMeta("og:type", "website", "property");
  }, [title, description]);

  return null;
}
