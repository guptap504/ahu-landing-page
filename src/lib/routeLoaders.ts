// Lazy route loaders shared by App.tsx and main.tsx so initial route chunks
// resolve before React mounts over prerendered HTML.

export const routeLoaders = {
  solutions: () => import("../pages/Solutions"),
  products: () => import("../pages/Products"),
  calculate: () => import("../pages/Calculate"),
  demo: () => import("../pages/Demo"),
  blog: () => import("../pages/Blog"),
  blogPost: () => import("../pages/BlogPost"),
  contact: () => import("../pages/Contact"),
  privacy: () => import("../pages/Privacy"),
  notFound: () => import("../pages/NotFound"),
};

export const deckLoaders = {
  investors: () => import("../pages/InvestorDeck"),
  productDeckDc: () => import("../pages/ProductDeckDc"),
};

export function preloadRoute(pathname: string): Promise<unknown> {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/") return Promise.resolve();
  if (clean === "/solutions" || clean.startsWith("/solutions/")) {
    return routeLoaders.solutions();
  }
  if (clean === "/products") return routeLoaders.products();
  if (clean === "/calculate") return routeLoaders.calculate();
  if (clean === "/demo") return routeLoaders.demo();
  if (clean === "/blog") return routeLoaders.blog();
  if (clean.startsWith("/blog/")) return routeLoaders.blogPost();
  if (clean === "/contact") return routeLoaders.contact();
  if (clean === "/privacy") return routeLoaders.privacy();
  if (clean === "/investors") return deckLoaders.investors();
  if (clean === "/product-deck-dc") return deckLoaders.productDeckDc();
  return routeLoaders.notFound();
}
