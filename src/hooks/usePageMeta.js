import { useEffect } from "react";
import { SITE } from "../data/site";

/** Sets document title and meta description per page. */
export default function usePageMeta({ title, description }) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE.name}` : `${SITE.name} | Music classes in ${SITE.city}`;
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    }
  }, [title, description]);
}
