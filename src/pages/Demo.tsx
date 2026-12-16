import { Container, PillLink, SectionHeading } from "@/components/site/ui";
import { breadcrumbJsonLd, usePageMeta } from "@/lib/usePageMeta";

const demoVideoJsonLd = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: "Garvata Autonomous AHU Control Product Demo",
  description:
    "Guided walkthrough of the Garvata platform showing how operators monitor AHU and EC fan telemetry, configure operating bounds, and optimize cooling energy.",
  thumbnailUrl: "https://i.ytimg.com/vi/MYFq11-nYx4/hqdefault.jpg",
  uploadDate: "2026-03-20T00:00:00+05:30",
  contentUrl: "https://www.youtube.com/watch?v=MYFq11-nYx4",
  embedUrl: "https://www.youtube.com/embed/MYFq11-nYx4",
  publisher: {
    "@type": "Organization",
    name: "Garvata Labs",
    logo: {
      "@type": "ImageObject",
      url: "https://garvata.com/logo.png",
    },
  },
};

const Demo = () => {
  usePageMeta(
    "Autonomous AHU Control Live Product Demo",
    "Watch a guided walkthrough of the Garvata platform, see real-time fan telemetry and setpoint optimization, and try the live autonomous AHU control demo.",
    "/demo",
    {
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Product Demo", path: "/demo" },
        ]),
        demoVideoJsonLd,
      ],
    },
  );

  return (
    <section id="demo" className="pb-8 pt-28 sm:pb-12 sm:pt-36">
      <Container>
        <div className="rounded-[1.75rem] bg-navy px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
          <SectionHeading
            as="h1"
            title="See autonomous"
            accent="AHU control in action"
            tone="dark"
            action={
              <PillLink
                variant="outline-dark"
                href="https://demo.garvata.com"
                external
              >
                Try the live demo
              </PillLink>
            }
          >
            <p>
              Watch a guided walkthrough of the Garvata platform and see how
              operators monitor real-time EC fan telemetry, set room limits and
              automate AHU energy savings.
            </p>
          </SectionHeading>
          <div className="mt-10 aspect-video overflow-hidden rounded-2xl border border-white/10 bg-black">
            <iframe
              className="h-full w-full"
              src="https://www.youtube.com/embed/MYFq11-nYx4"
              title="Garvata autonomous AHU control product demo"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Demo;
