import ContactForm from "@/components/ContactForm";
import { openCalendly } from "@/lib/calendly";
import { Mail, MapPin } from "lucide-react";
import { Container, PillLink, SectionHeading } from "./ui";

type ContactSectionProps = {
  title: string;
  accent: string;
  description: string;
  /** Where the visitor came from; tags the enquiry email */
  source: string;
};

// Body of the /contact page: intro and call booking beside the message form.
export default function ContactSection({
  title,
  accent,
  description,
  source,
}: ContactSectionProps) {
  return (
    <section id="contact" className="pb-16 pt-28 sm:pb-24 sm:pt-36">
      <Container>
        <div className="rounded-[1.75rem] border border-gray-200 bg-gray-50 p-6 sm:p-10 lg:p-14">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading
                as="h1"
                title={title}
                accent={accent}
                layout="stacked"
              >
                <p className="max-w-md">{description}</p>
              </SectionHeading>
              <div className="mt-8 flex flex-wrap gap-3">
                <PillLink
                  onClick={openCalendly}
                >
                  Schedule a call
                </PillLink>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-gray-200 pt-6 text-sm text-gray-600">
                <a
                  href="mailto:hello@garvata.com"
                  className="inline-flex items-center gap-2 font-medium text-gray-700 hover:text-primary"
                >
                  <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
                  hello@garvata.com
                </a>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                  Delhi, India
                </span>
              </div>
            </div>
            <div className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
              <h2 className="mb-6 font-serif text-xl font-semibold text-gray-900">
                Send us a message
              </h2>
              <ContactForm source={source} />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
