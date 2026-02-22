import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { COMPANY, LEGAL_EFFECTIVE_DATE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Service - Sports Board",
  description: "Sports Board Terms of Service.",
};

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <article className="mx-auto max-w-3xl prose prose-slate">
          <h1 className="text-3xl font-bold text-text-primary mb-2">
            Terms of Service
          </h1>
          <p className="text-sm text-text-tertiary mb-10">
            Effective: {LEGAL_EFFECTIVE_DATE}
          </p>

          <Article num="Article 1" title="Purpose">
            <p>
              These Terms of Service govern the use of the SoccerBoard,
              BasketballBoard, and BaseballBoard mobile applications (the
              &ldquo;Service&rdquo;) provided by {COMPANY.name} (the &ldquo;Company&rdquo;).
            </p>
          </Article>

          <Article num="Article 2" title="Definitions">
            <ol>
              <li>
                &ldquo;Service&rdquo; means the sports tactics board creation, storage,
                sharing, and related services provided by the Company.
              </li>
              <li>
                &ldquo;User&rdquo; means any person using the Service under these Terms,
                including both members and non-members.
              </li>
              <li>
                &ldquo;Member&rdquo; means a user who has registered an account and can
                continuously use member features.
              </li>
              <li>
                &ldquo;Content&rdquo; means all information created by users through the
                Service, including tactics boards and lineups.
              </li>
            </ol>
          </Article>

          <Article num="Article 3" title="Publication and Amendment of Terms">
            <ol>
              <li>
                The Company publishes these Terms within the Service or on its
                website.
              </li>
              <li>
                The Company may amend these Terms to the extent permitted by
                applicable law and will provide notice at least 7 days before
                the effective date of the amendment.
              </li>
              <li>
                If a user does not agree to amended Terms, the user may stop
                using the Service and terminate membership.
              </li>
            </ol>
          </Article>

          <Article num="Article 4" title="Registration">
            <ol>
              <li>
                Registration is completed via social login using a Google or
                Apple account.
              </li>
              <li>
                Non-members may use basic features (board creation and image
                sharing), but some features such as cloud sync and team
                collaboration are only available to members.
              </li>
              <li>
                The Company may reject registration in cases including:
                <ol className="list-[lower-alpha] ml-4 mt-2">
                  <li>Use of another person&apos;s information</li>
                  <li>Failure to meet Company eligibility requirements</li>
                  <li>Violation of applicable laws or regulations</li>
                </ol>
              </li>
            </ol>
          </Article>

          <Article num="Article 5" title="Service Provision and Changes">
            <ol>
              <li>
                The Company provides services including:
                <ol className="list-[lower-alpha] ml-4 mt-2">
                  <li>Sport-specific tactics board creation and editing</li>
                  <li>Tactics board storage and cloud synchronization</li>
                  <li>Image and link sharing</li>
                  <li>Player and lineup management</li>
                  <li>Team collaboration features</li>
                  <li>Additional services designated by the Company</li>
                </ol>
              </li>
              <li>
                The Company may change or discontinue all or part of the
                Service and will provide prior notice where reasonably possible.
              </li>
            </ol>
          </Article>

          <Article num="Article 6" title="Paid Services and Billing">
            <ol>
              <li>
                Paid services (Pro and Team plans) are provided by subscription
                through in-app purchases via Apple App Store or Google Play
                Store.
              </li>
              <li>
                Subscription fees, billing cycles, and details are displayed in
                each app store listing.
              </li>
              <li>
                Subscriptions renew automatically unless canceled by the user.
              </li>
              <li>
                If a Free Trial is offered, it automatically converts to a paid
                subscription when the trial period ends.
              </li>
            </ol>
          </Article>

          <Article num="Article 7" title="Cancellation and Refunds">
            <ol>
              <li>
                Cancellation and refund of subscriptions purchased through
                in-app purchase are governed by the refund policies of Apple and
                Google.
              </li>
              <li>
                Users may cancel subscriptions from their app store subscription
                settings page.
              </li>
              <li>
                After cancellation, paid features remain available until the end
                of the current billing period.
              </li>
              <li>
                If Service interruption is attributable to the Company, the
                Company will provide reasonable compensation where applicable.
              </li>
            </ol>
          </Article>

          <Article num="Article 8" title="User Obligations">
            <p>Users must not engage in the following acts:</p>
            <ol>
              <li>Using another person&apos;s personal information</li>
              <li>Interfering with stable Service operation</li>
              <li>
                Distributing illegal materials or infringing third-party rights
                through the Service
              </li>
              <li>
                Abnormal use of the Service (including hacking or reverse
                engineering)
              </li>
              <li>
                Any act prohibited by applicable law or by these Terms
              </li>
            </ol>
          </Article>

          <Article num="Article 9" title="Intellectual Property">
            <ol>
              <li>
                All intellectual property rights in the Service, including
                software, design, and trademarks, belong to the Company.
              </li>
              <li>
                Copyright in user-created content (such as tactics boards)
                remains with the user.
              </li>
              <li>
                The Company may use user content for Service provision and
                improvement purposes (for example, de-identified analytics).
              </li>
            </ol>
          </Article>

          <Article num="Article 10" title="Restriction of Use">
            <ol>
              <li>
                If a user violates obligations under Article 8, the Company may
                restrict Service use or suspend membership after notice.
              </li>
              <li>
                In urgent cases, the Company may impose restrictions without
                prior notice and will provide notice afterward.
              </li>
            </ol>
          </Article>

          <Article num="Article 11" title="Account Termination">
            <ol>
              <li>
                Members may request account termination through in-app settings
                or by email at{" "}
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="text-primary hover:underline"
                >
                  {COMPANY.email}
                </a>
                .
              </li>
              <li>
                Upon termination, personal information and content are handled
                in accordance with the Privacy Policy.
              </li>
              <li>
                If subscribed to a paid plan, users must cancel the subscription
                before termination. If not canceled, automatic billing may
                continue according to app store policy.
              </li>
            </ol>
          </Article>

          <Article num="Article 12" title="Disclaimer">
            <ol>
              <li>
                The Company is not liable where Service cannot be provided due
                to force majeure, including natural disasters, war, or telecom
                service outages.
              </li>
              <li>
                The Company is not liable for Service issues caused by user
                fault.
              </li>
              <li>
                The Company is not liable for users&apos; failure to obtain expected
                outcomes from use of the Service.
              </li>
            </ol>
          </Article>

          <Article num="Article 13" title="Personal Information Protection">
            <p>
              The Company protects personal information in accordance with
              applicable data protection laws. For details, please refer to the{" "}
              <Link href="/privacy" className="text-primary hover:underline">
                Privacy Policy
              </Link>
              .
            </p>
          </Article>

          <Article num="Article 14" title="Dispute Resolution">
            <ol>
              <li>
                If disputes arise regarding use of the Service, the Company and
                user will seek resolution through good-faith consultation.
              </li>
              <li>
                If no agreement is reached, the Seoul Central District Court
                shall have jurisdiction.
              </li>
              <li>
                These Terms are governed by and interpreted under the laws of
                the Republic of Korea.
              </li>
            </ol>
          </Article>

          <section className="mb-10 mt-12 pt-8 border-t border-border">
            <h2 className="text-xl font-bold text-text-primary mb-4">Supplementary Provision</h2>
            <div className="text-text-secondary leading-relaxed space-y-3">
              <ol>
                <li>These Terms take effect on {LEGAL_EFFECTIVE_DATE}.</li>
              </ol>
            </div>
          </section>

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

function Article({
  num,
  title,
  children,
}: {
  num: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-10">
      <h2 className="text-xl font-bold text-text-primary mb-4">
        {num} ({title})
      </h2>
      <div className="text-text-secondary leading-relaxed space-y-3">
        {children}
      </div>
    </section>
  );
}
