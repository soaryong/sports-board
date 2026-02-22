import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { COMPANY, LEGAL_EFFECTIVE_DATE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy - Sports Board",
  description: "Sports Board Privacy Policy.",
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <article className="mx-auto max-w-3xl prose prose-slate">
          <h1 className="text-3xl font-bold text-text-primary mb-2">
            Privacy Policy
          </h1>
          <p className="text-sm text-text-tertiary mb-10">
            Effective: {LEGAL_EFFECTIVE_DATE}
          </p>

          <p className="text-text-secondary leading-relaxed mb-8">
            {COMPANY.name} (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;)
            is committed to protecting your privacy. This Privacy Policy explains
            how we collect, use, and safeguard your personal information when you
            use our mobile applications — SoccerBoard, BasketballBoard, and
            BaseballBoard (collectively, the &ldquo;Service&rdquo;).
          </p>

          <Section title="1. Information We Collect">
            <h4 className="font-bold text-text-primary mt-4 mb-2">
              Information You Provide
            </h4>
            <ul>
              <li>
                <strong>Account information:</strong> Email address, display name,
                and profile photo URL when you sign in with Google or Apple.
              </li>
              <li>
                <strong>User content:</strong> Team names, player names, and
                jersey numbers you enter into the app.
              </li>
            </ul>

            <h4 className="font-bold text-text-primary mt-4 mb-2">
              Information Collected Automatically
            </h4>
            <ul>
              <li>
                <strong>Device information:</strong> Device identifier, operating
                system version, and app version.
              </li>
              <li>
                <strong>Usage data:</strong> Board creation, editing, and sharing
                activity; session timestamps.
              </li>
              <li>
                <strong>Subscription status</strong> and purchase history (actual
                payment details are managed by Apple/Google).
              </li>
              <li>
                <strong>Crash logs</strong> and app performance data.
              </li>
            </ul>
          </Section>

          <Section title="2. How We Use Your Information">
            <ul>
              <li>
                <strong>Provide the Service:</strong> Board creation, storage,
                sharing, cloud sync, and team collaboration.
              </li>
              <li>
                <strong>Account management:</strong> User identification,
                authentication, and fraud prevention.
              </li>
              <li>
                <strong>Billing:</strong> Subscription management, purchase
                verification, and refund processing.
              </li>
              <li>
                <strong>Improvement:</strong> Usage analytics, feature
                optimization, and bug fixes.
              </li>
              <li>
                <strong>Support:</strong> Responding to inquiries and delivering
                service notices.
              </li>
            </ul>
          </Section>

          <Section title="3. Data Retention">
            <ul>
              <li>
                <strong>Account data:</strong> Retained until you delete your
                account. Deleted within 30 days of account closure.
              </li>
              <li>
                <strong>Usage data:</strong> Retained for 1 year from collection.
              </li>
              <li>
                <strong>Transaction records:</strong> Retained for 5 years as
                required by applicable e-commerce regulations.
              </li>
              <li>
                <strong>Crash logs:</strong> Retained for 90 days from collection.
              </li>
            </ul>
          </Section>

          <Section title="4. Third-Party Services">
            <p>
              We do not sell your personal information. We share data with the
              following third parties solely to operate the Service:
            </p>
            <table className="w-full text-sm border-collapse border border-border mt-2">
              <thead>
                <tr className="bg-surface-secondary">
                  <th className="border border-border p-2 text-left">Provider</th>
                  <th className="border border-border p-2 text-left">Purpose</th>
                  <th className="border border-border p-2 text-left">Data Shared</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-border p-2">Google LLC (Firebase)</td>
                  <td className="border border-border p-2">Authentication, data storage, analytics</td>
                  <td className="border border-border p-2">Email, device info, usage data</td>
                </tr>
                <tr>
                  <td className="border border-border p-2">Apple Inc.</td>
                  <td className="border border-border p-2">Apple Sign-In, payment processing</td>
                  <td className="border border-border p-2">Apple ID-related information</td>
                </tr>
                <tr>
                  <td className="border border-border p-2">Google LLC (Play Store)</td>
                  <td className="border border-border p-2">Payment processing</td>
                  <td className="border border-border p-2">Purchase history</td>
                </tr>
              </tbody>
            </table>
          </Section>

          <Section title="5. Data Processing Partners">
            <table className="w-full text-sm border-collapse border border-border mt-2">
              <thead>
                <tr className="bg-surface-secondary">
                  <th className="border border-border p-2 text-left">Partner</th>
                  <th className="border border-border p-2 text-left">Services</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-border p-2">Google LLC (Firebase)</td>
                  <td className="border border-border p-2">
                    Cloud infrastructure, data storage & backup, user
                    authentication, app analytics
                  </td>
                </tr>
              </tbody>
            </table>
            <p className="mt-3">
              Our contracts with data processing partners include obligations
              regarding confidentiality, data protection compliance, and
              restrictions on further sharing.
            </p>
          </Section>

          <Section title="6. Your Rights">
            <p>You have the right to:</p>
            <ul>
              <li>Access the personal data we hold about you</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of your data</li>
              <li>Request that we stop processing your data</li>
            </ul>
            <p className="mt-3">
              You can exercise these rights through the in-app settings or by
              emailing us at{" "}
              <a
                href={`mailto:${COMPANY.email}`}
                className="text-primary hover:underline"
              >
                {COMPANY.email}
              </a>
              . We will respond without undue delay.
            </p>
          </Section>

          <Section title="7. Data Deletion">
            <p>
              When your data is no longer needed — for example, after account
              deletion or expiry of the retention period — we will promptly
              destroy it.
            </p>
            <ul>
              <li>
                <strong>Electronic records:</strong> Permanently deleted using
                methods that prevent recovery.
              </li>
              <li>
                <strong>Physical records:</strong> Shredded or incinerated.
              </li>
            </ul>
          </Section>

          <Section title="8. Security Measures">
            <p>
              We implement the following measures to protect your personal
              information:
            </p>
            <ul>
              <li>SSL/TLS encryption for all data in transit</li>
              <li>Firebase Security Rules for access control</li>
              <li>Principle of least privilege for data access</li>
              <li>Regular security audits and updates</li>
            </ul>
          </Section>

          <Section title="9. Analytics & Tracking">
            <p>
              We use Firebase Analytics to understand how the Service is used. You
              can opt out of analytics data collection through your device
              settings. Opting out may limit some personalized features.
            </p>
          </Section>

          <Section title="10. Contact Us">
            <ul>
              <li>
                Email:{" "}
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="text-primary hover:underline"
                >
                  {COMPANY.email}
                </a>
              </li>
            </ul>
          </Section>

          <Section title="11. Changes to This Policy">
            <p>
              This Privacy Policy is effective as of {LEGAL_EFFECTIVE_DATE}. If we
              make changes, we will notify you through the app and update this
              page.
            </p>
          </Section>

          <div className="mt-12 pt-8 border-t border-border">
            <Link href="/" className="text-sm text-primary hover:underline">
              &larr; Back to Home
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-10">
      <h2 className="text-xl font-bold text-text-primary mb-4">{title}</h2>
      <div className="text-text-secondary leading-relaxed space-y-3">
        {children}
      </div>
    </section>
  );
}
