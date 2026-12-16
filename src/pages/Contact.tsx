import ContactSection from "@/components/site/ContactSection";
import {
  contactCopy,
  defaultContactCopy,
  isContactContext,
} from "@/content/contact";
import { breadcrumbJsonLd, usePageMeta } from "@/lib/usePageMeta";
import { useLocation, useSearchParams } from "react-router-dom";
import { Toaster } from "sonner";

const Contact = () => {
  const location = useLocation();
  const [params] = useSearchParams();
  const stateFrom = (location.state as { from?: string } | null)?.from;
  const from = stateFrom ?? params.get("from");
  const context = isContactContext(from) ? from : undefined;
  const copy = context ? contactCopy[context] : defaultContactCopy;

  usePageMeta(
    "Contact Our Cooling Engineering Team",
    "Talk to Garvata Labs in Delhi about AI native cooling and EC fan retrofits for your data center, IT park or pharma site. Book a call or send a message.",
    "/contact",
    {
      jsonLd: breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Contact", path: "/contact" },
      ]),
    },
  );

  return (
    <>
      <ContactSection {...copy} source={context ?? "direct"} />
      {/* Only the contact form shows toasts, so the toaster ships with this
          page rather than in the main bundle. */}
      <Toaster position="bottom-center" theme="light" />
    </>
  );
};

export default Contact;
