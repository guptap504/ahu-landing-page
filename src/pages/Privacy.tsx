import { usePageMeta } from "@/lib/usePageMeta";

const Privacy = () => {
  usePageMeta(
    "Privacy Policy",
    "Read the Garvata Labs privacy policy to learn how we handle contact enquiries, meeting bookings and technical data at garvata.com.",
    "/privacy",
  );

  return (
    <div className="mx-auto max-w-3xl px-6 pb-16 pt-36 sm:pb-24 sm:pt-44">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
          Privacy Policy
        </h1>
        <p className="text-sm text-gray-500 mb-12">
          Last updated: December 16, 2026
        </p>

        <div className="space-y-10 text-gray-600 leading-relaxed">
          <section>
            <h2 className="font-serif text-xl font-semibold text-gray-900 mb-3">
              Overview
            </h2>
            <p>
              Garvata Labs ("we", "us", "our") operates the website at
              garvata.com. This policy describes what information we collect,
              how we use it, and the choices you have. We are committed to
              protecting the privacy of our visitors and customers.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-gray-900 mb-3">
              Information We Collect
            </h2>
            <p className="mb-3">
              We collect information that you provide directly and information
              gathered automatically when you visit our site.
            </p>
            <h3 className="font-semibold text-gray-900 mb-2">
              Information you provide
            </h3>
            <p className="mb-3">
              When you submit our contact form, we collect your name, email
              address, company name, and message. When you schedule a call
              through our Calendly integration, Calendly collects the
              information you provide during booking.
            </p>
            <h3 className="font-semibold text-gray-900 mb-2">
              Information collected automatically
            </h3>
            <p>
              We don't use analytics, advertising or tracking tools on this
              site. Like any web host, Netlify processes technical data such as
              your IP address and browser type in order to serve and secure the
              site.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-gray-900 mb-3">
              How We Use Your Information
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>To respond to your inquiries submitted through our contact form</li>
              <li>To schedule and manage meetings requested through Calendly</li>
              <li>To send follow-up communications related to your inquiry</li>
              <li>To comply with legal obligations</li>
            </ul>
            <p className="mt-3">
              We do not sell your personal information to third parties.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-gray-900 mb-3">
              Third-Party Services
            </h2>
            <p className="mb-3">
              We use the following third-party services that may process your
              data:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <span className="text-gray-900 font-medium">Calendly</span> --
                Meeting scheduling. See{" "}
                <a
                  href="https://calendly.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-700 hover:text-cyan-900 underline"
                >
                  Calendly's privacy policy
                </a>
                .
              </li>
              <li>
                <span className="text-gray-900 font-medium">Resend</span> --
                Transactional email delivery for contact form submissions. See{" "}
                <a
                  href="https://resend.com/legal/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-700 hover:text-cyan-900 underline"
                >
                  Resend's privacy policy
                </a>
                .
              </li>
              <li>
                <span className="text-gray-900 font-medium">Netlify</span> --
                Website hosting and serverless functions. See{" "}
                <a
                  href="https://www.netlify.com/privacy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-700 hover:text-cyan-900 underline"
                >
                  Netlify's privacy policy
                </a>
                .
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-gray-900 mb-3">
              Cookies
            </h2>
            <p>
              We don't set cookies for analytics or advertising. If you choose
              to schedule a call, the Calendly scheduler loads and may set its
              own cookies, as described in Calendly's privacy policy. You can
              control cookies through your browser settings.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-gray-900 mb-3">
              Data Retention
            </h2>
            <p>
              Contact form submissions and related communications are retained
              for as long as necessary to fulfill your request and maintain our
              business relationship. You may request deletion of your personal
              data at any time by contacting us.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-gray-900 mb-3">
              Your Rights
            </h2>
            <p className="mb-3">
              Depending on your jurisdiction, you may have the right to:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Access the personal data we hold about you</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your personal data</li>
              <li>Object to or restrict processing of your data</li>
              <li>Request a portable copy of your data</li>
            </ul>
            <p className="mt-3">
              To exercise any of these rights, please contact us using the
              details below.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-gray-900 mb-3">
              Data Security
            </h2>
            <p>
              We implement appropriate technical and organizational measures to
              protect your personal information. However, no method of
              transmission over the Internet is completely secure, and we cannot
              guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-gray-900 mb-3">
              Changes to This Policy
            </h2>
            <p>
              We may update this privacy policy from time to time. Changes will
              be posted on this page with an updated revision date. We encourage
              you to review this policy periodically.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-gray-900 mb-3">
              Contact Us
            </h2>
            <p>
              If you have questions about this privacy policy or how we handle
              your data, contact Garvata Labs (Delhi, India) at{" "}
              <a
                href="mailto:hello@garvata.com"
                className="text-cyan-700 hover:text-cyan-900 underline"
              >
                hello@garvata.com
              </a>
              .
            </p>
          </section>
        </div>
    </div>
  );
};

export default Privacy;
