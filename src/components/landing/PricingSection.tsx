import { PRICING } from "@/lib/constants";

const plans = [PRICING.free, PRICING.pro, PRICING.team];

export default function PricingSection() {
  return (
    <section id="pricing" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-14 text-center">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-primary-light">
            Pricing
          </p>
          <h2 className="mt-3 text-4xl font-bold text-text-primary sm:text-5xl">
            Plans for every coaching setup
          </h2>
          <p className="mt-4 text-lg text-text-secondary">
            Start free and upgrade when you need more.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-3xl border p-8 ${
                plan.highlighted
                  ? "scale-[1.02] border-primary-light bg-[#f2fbff] shadow-xl shadow-primary-light/20"
                  : "border-border bg-white"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="rounded-full bg-primary px-4 py-1.5 text-xs font-bold text-white">
                    Recommended
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-bold text-text-primary">
                  {plan.name}
                </h3>
                <p className="text-sm text-text-secondary mt-1">
                  {plan.description}
                </p>
              </div>

              <div className="mb-6">
                <span className="text-5xl font-black text-text-primary">
                  {plan.price}
                </span>
                {plan.period && (
                  <span className="text-lg text-text-secondary">{plan.period}</span>
                )}
                {"annualPrice" in plan && plan.annualPrice && (
                  <p className="text-sm text-text-tertiary mt-1">
                    or {plan.annualPrice}
                  </p>
                )}
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm text-text-secondary"
                  >
                    <svg
                      className={`w-4 h-4 mt-0.5 shrink-0 ${
                        plan.highlighted ? "text-primary" : "text-green-500"
                      }`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                className={`w-full rounded-full py-3 text-sm font-bold uppercase tracking-[0.12em] transition-colors ${
                  plan.highlighted
                    ? "bg-primary text-white hover:bg-primary-dark"
                    : "bg-surface-secondary text-text-primary hover:bg-slate-200"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-text-tertiary mt-8">
          Paid plans are billed as in-app subscriptions and can be canceled anytime.
        </p>
      </div>
    </section>
  );
}
