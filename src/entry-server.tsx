import { renderToString } from "react-dom/server";
import { Navigate, Route, Routes } from "react-router-dom";
import { StaticRouter } from "react-router-dom/server";
import SiteLayout from "./components/site/SiteLayout";
import { HeadContext, type CollectedHead } from "./lib/usePageMeta";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Calculate from "./pages/Calculate";
import Contact from "./pages/Contact";
import Demo from "./pages/Demo";
import Index from "./pages/Index";
import InvestorDeck from "./pages/InvestorDeck";
import NotFound from "./pages/NotFound";
import Privacy from "./pages/Privacy";
import ProductDeckDc from "./pages/ProductDeckDc";
import Products from "./pages/Products";
import Solutions from "./pages/Solutions";

export function renderRoute(url: string): {
  appHtml: string;
  head: CollectedHead | null;
} {
  const collector: { current: CollectedHead | null } = { current: null };

  const appHtml = renderToString(
    <HeadContext.Provider value={collector}>
      <StaticRouter location={url}>
        <Routes>
          <Route path="investors" element={<InvestorDeck />} />
          <Route path="product-deck-dc" element={<ProductDeckDc />} />
          <Route element={<SiteLayout />}>
            <Route index element={<Index />} />
            <Route
              path="solutions"
              element={<Navigate to="/solutions/data-centers" replace />}
            />
            <Route path="solutions/:industry" element={<Solutions />} />
            <Route path="products" element={<Products />} />
            <Route path="calculate" element={<Calculate />} />
            <Route path="demo" element={<Demo />} />
            <Route path="blog" element={<Blog />} />
            <Route path="blog/:slug" element={<BlogPost />} />
            <Route path="contact" element={<Contact />} />
            <Route path="privacy" element={<Privacy />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </StaticRouter>
    </HeadContext.Provider>,
  );

  return { appHtml, head: collector.current };
}
