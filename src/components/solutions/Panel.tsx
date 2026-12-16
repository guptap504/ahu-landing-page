import ProductCards from "@/components/site/ProductCards";
import { SectionHeading, StatusBadge, type Availability } from "@/components/site/ui";
import type { ProductId } from "@/content/catalog";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";

// Opening block of an industry tab: primary page H1 and copy beside a visual.
export function PanelIntro({
  title,
  accent,
  description,
  status,
  actions,
  footnote,
  visual,
}: {
  title: string;
  accent: string;
  description: string;
  status?: Availability;
  actions?: ReactNode;
  footnote?: ReactNode;
  visual: ReactNode;
}) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div>
        {status && (
          <div className="mb-5">
            <StatusBadge status={status} />
          </div>
        )}
        <h1 className="font-serif text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1.02] tracking-tight">
          <span className="block text-gray-900">{title}</span>
          <span className="block text-primary">{accent}</span>
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg">
          {description}
        </p>
        {actions && (
          <div className="mt-8 flex flex-wrap items-center gap-3">{actions}</div>
        )}
        {footnote && <div className="mt-5">{footnote}</div>}
      </div>
      <div>{visual}</div>
    </div>
  );
}

// A titled block within a tab, separated from the previous one by a hairline.
export function PanelSection({
  id,
  title,
  accent,
  description,
  children,
}: {
  id?: string;
  title: string;
  accent: string;
  description?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mt-14 border-t border-gray-200 pt-14 lg:mt-20 lg:pt-20">
      <SectionHeading title={title} accent={accent} as="h2">
        {description}
      </SectionHeading>
      <div className="mt-10 lg:mt-12">{children}</div>
    </section>
  );
}

export function PanelProducts({
  industry,
  ids,
}: {
  industry: string;
  ids: ProductId[];
}) {
  return (
    <PanelSection
      title="Explore products"
      accent={`for ${industry}`}
      description={
        <p>The Garvata software and equipment behind this solution.</p>
      }
    >
      <ProductCards ids={ids} />
    </PanelSection>
  );
}

export function PanelGuides({
  industry,
  guides,
}: {
  industry: string;
  guides: { slug: string; title: string; summary: string }[];
}) {
  return (
    <PanelSection
      title="Engineering guides"
      accent={`for ${industry}`}
      description={
        <p>
          Worked examples, energy benchmarks and retrofit economics for Indian
          facilities.
        </p>
      }
    >
      <ul className="grid gap-4 md:grid-cols-3">
        {guides.map((guide) => (
          <li key={guide.slug}>
            <Link
              to={`/blog/${guide.slug}`}
              className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6 transition-colors hover:border-gray-400"
            >
              <h3 className="font-serif text-lg font-semibold leading-snug text-gray-900 group-hover:text-primary">
                {guide.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">
                {guide.summary}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                Read guide
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </PanelSection>
  );
}
