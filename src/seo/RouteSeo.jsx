import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SITE, ROUTE_SEO, NOT_FOUND_SEO } from "./seoConfig";

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

const normalise = (p) => (p.length > 1 ? p.replace(/\/+$/, "") : p);

/**
 * Updates <title>, meta description, canonical, Open Graph and Twitter tags
 * on every route change. Renders nothing. Mount once inside <BrowserRouter>.
 */
export default function RouteSeo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = normalise(pathname);
    const known = ROUTE_SEO[path];
    const seo = known || NOT_FOUND_SEO;
    const url = `${SITE.url}${path === "/" ? "/" : path}`;
    const image = `${SITE.url}${SITE.ogImage}`;

    document.title = seo.title;
    setMeta("name", "description", seo.description);
    setMeta("name", "robots", known ? "index, follow" : "noindex, follow");
    setLink("canonical", known ? url : `${SITE.url}/`);

    setMeta("property", "og:type", "website");
    setMeta("property", "og:site_name", SITE.name);
    setMeta("property", "og:locale", SITE.locale);
    setMeta("property", "og:title", seo.title);
    setMeta("property", "og:description", seo.description);
    setMeta("property", "og:url", url);
    setMeta("property", "og:image", image);

    setMeta("name", "twitter:card", SITE.twitterCard);
    setMeta("name", "twitter:title", seo.title);
    setMeta("name", "twitter:description", seo.description);
    setMeta("name", "twitter:image", image);
  }, [pathname]);

  return null;
}
