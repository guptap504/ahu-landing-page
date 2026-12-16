import PageHero from "@/components/site/PageHero";
import { HowItWorks, RoiCallout } from "@/components/site/sections";
import {
  Container,
  PillLink,
  SectionHeading,
  StatGrid,
} from "@/components/site/ui";
import { SITE_URL, usePageMeta } from "@/lib/usePageMeta";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const stats = [
  {
    value: "60%",
    label: "Energy savings",
    detail: "Up to 60% lower AHU fan energy versus conventional drives.",
  },
  {
    value: "10%",
    label: "Maintenance savings",
    detail: "Additional savings from fewer breakdowns and planned service.",
  },
  {
    value: "18–20",
    label: "Months to payback",
    detail: "Typical payback for demand-based fan control.",
  },
  {
    value: "24/7",
    label: "Autonomous",
    detail: "Always on, with no manual oversight or tuning.",
  },
];

const solutionLinks = [
  {
    eyebrow: "Data centers",
    title: "Garvata Cooling OS & CRAH optimization",
    description:
      "Predict thermal risk, coordinate CRAC and CRAH units as one system, and control fans and valves against rack-inlet conditions.",
    to: "/solutions/data-centers",
  },
  {
    eyebrow: "Commercial IT parks",
    title: "AHU EC fan retrofits & autonomous control",
    description:
      "Replace belt-driven blowers with direct-drive EC plug fans and AI speed control to cut AHU fan energy by up to 60%.",
    to: "/solutions/commercial",
  },
  {
    eyebrow: "Pharma manufacturing",
    title: "Cleanroom AHU energy savings within GMP limits",
    description:
      "Hold positive or negative room pressure differentials and air-change bounds while trimming fixed-speed fan waste.",
    to: "/solutions/pharma",
  },
];

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Garvata Labs",
  url: `${SITE_URL}/`,
  description:
    "AI native cooling from Garvata Labs. Autonomous control and EC fans that cut cooling energy for data centers, commercial IT parks and pharma manufacturing.",
};

const Index = () => {
  usePageMeta(
    "AI Native Cooling for Data Centers & AHUs",
    "AI native cooling from Garvata Labs. Autonomous control and EC fans that cut cooling energy for data centers, commercial IT parks and pharma manufacturing.",
    "/",
    { jsonLd: websiteJsonLd },
  );

  return (
    <>
      <PageHero
        eyebrow="Garvata Labs"
        title="AI native cooling"
        accent="for data centers, IT parks and pharma."
        description="Cooling that runs itself. Garvata pairs AI that predicts, coordinates and controls with EC fans and controllers built to take its commands, cutting energy without letting conditions drift."
        actions={
          <>
            <PillLink to="/contact" variant="light">
              Talk to us
            </PillLink>
            <PillLink to="/calculate" variant="outline-dark">
              Calculate ROI
            </PillLink>
          </>
        }
        visual={
          <img
            src="/products/ec-fan.webp"
            srcSet="/products/ec-fan-520.webp 520w, /products/ec-fan-680.webp 680w, /products/ec-fan.webp 1000w"
            sizes="(min-width: 1024px) 512px, (min-width: 640px) 384px, 208px"
            width={1000}
            height={944}
            // The hero render is the page's largest paint: fetch it first.
            // index.html preloads it with the same srcset and sizes.
            // Lowercase because React 18 doesn't know the fetchPriority prop.
            {...{ fetchpriority: "high" }}
            alt="Garvata EC plug fan"
            className="mx-auto w-full max-w-[13rem] sm:max-w-sm lg:max-w-lg"
          />
        }
      />

      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            title="Cooling that runs itself,"
            accent="engineered by Garvata"
            action={
              <PillLink variant="outline" href="#how-it-works">
                How it works
              </PillLink>
            }
          >
            <p>
              Most cooling still runs on static rules written for the day the
              building opened. Garvata replaces them with a control layer that
              learns your site, predicts thermal load and drives every fan and
              valve to the lowest-energy safe setpoint, running on hardware we
              design to work with it.
            </p>
          </SectionHeading>
          <div className="mt-12">
            <StatGrid stats={stats} />
          </div>
        </Container>
      </section>

      <section className="border-t border-gray-200 py-16 sm:py-24">
        <Container>
          <SectionHeading
            title="Built for spaces"
            accent="where cooling is critical"
            action={
              <PillLink variant="outline" to="/products">
                Explore products
              </PillLink>
            }
          >
            <p>
              Data halls, commercial floors and GMP cleanrooms operate under
              different constraints, so Garvata adapts its control loop and EC
              fan hardware to each environment.
            </p>
          </SectionHeading>
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {solutionLinks.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-gray-50 p-6 transition-colors hover:border-gray-400 sm:p-8"
                >
                  <p className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
                    {item.eyebrow}
                  </p>
                  <h3 className="mt-3 font-serif text-xl font-semibold leading-snug text-gray-900 group-hover:text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600">
                    {item.description}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    View solution
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <div className="border-t border-gray-200">
        <HowItWorks />
      </div>

      <RoiCallout />
    </>
  );
};

export default Index;
