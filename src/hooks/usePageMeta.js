import { useEffect } from "react";
import { SITE } from "../data/site";

/** Sets the browser tab title per page. The meta description stays the live site's one (index.html). */
export default function usePageMeta({ title } = {}) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE.name}` : SITE.name;
  }, [title]);
}
