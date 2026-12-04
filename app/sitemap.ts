import { sections, url } from "@/lib/site";
export default function sitemap() {
  return ["", ...Object.keys(sections)].map((p) => ({
    url: new URL("/" + p, url).href,
  }));
}
