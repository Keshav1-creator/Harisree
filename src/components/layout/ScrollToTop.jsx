import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

/** Jump to top on route change, unless the URL targets an anchor. */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useLayoutEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);
  return null;
}
