import Link from "next/link";
import GlobalFooter from "@/components/layout/GlobalFooter";
import ProjectShowcaseCard from "@/components/projects/ProjectShowcaseCard";
import {
  Icon,
  primaryButton,
  secondaryButton,
  textLink,
} from "@/components/ui/marketing";
import {
  buildTiers,
  type Currency,
  formatPrice,
  managedPlans,
} from "@/lib/pricing";
import type { ShowcaseProject } from "@/lib/projects";
import type { ServiceDetails } from "@/lib/serviceDetails";
import type { ServiceGroup } from "@/lib/services";

const headingClass =
  "font-display text-3xl sm:text-4xl font-black tracking-tight leading-tight mb-8";
const cardClass =
  "rounded-3xl border border-foreground/10 bg-background/70 p-6 sm:p-7";

export default function ServiceDetail({
  service,
  details,
  projects,
  currency,
}: {
  service: ServiceGroup;
  details: ServiceDetails;
  projects: ShowcaseProject[];
  currency: Currency;
}) {
  const prices = [
    ...buildTiers
      .filter((tier) => tier.serviceId === service.id)
      .map((tier) => ({
        id: tier.id,
        name: tier.name,
        summary: tier.summary,
        price: `From ${formatPrice(tier.price[currency], currency)}`,
      })),
    ...managedPlans
      .filter((plan) => plan.serviceId === service.id)
      .map((plan) => ({
        id: plan.id,
        name: `${plan.name} plan`,
        summary: plan.summary,
        price: `${formatPrice(plan.monthly[currency], currency)} a month`,
      })),
  ];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans flex flex-col overflow-x-hidden">
      <main className="grow px-4 sm:px-6 pt-32 sm:pt-40 pb-20 sm:pb-28">
        <div className="max-w-7xl mx-auto flex flex-col gap-20 sm:gap-24">
          <header>
            <Link href="/services" className={`${textLink} mb-10 text-sm`}>
              <Icon name="arrow_back" className="text-lg" />
              All services
            </Link>
            <h1 className="font-display text-4xl sm:text-6xl font-black tracking-tight leading-[1.04] text-balance mb-6">
              {service.title}
            </h1>
            <p className="text-lg sm:text-xl text-foreground/80 leading-relaxed max-w-3xl mb-4">
              {service.summary}
            </p>
            <p className="text-lg text-foreground/70 leading-relaxed max-w-3xl mb-10">
              {service.description}
            </p>
            <Link
              href={`/contact?service=${service.id}`}
              className={primaryButton}
            >
              Discuss Your Project
            </Link>
          </header>

          <section aria-labelledby="provide-heading">
            <h2 id="provide-heading" className={headingClass}>
              What we provide
            </h2>
            <ul className="grid sm:grid-cols-2 gap-x-10 gap-y-4">
              {service.includes.map((item) => (
                <li key={item} className="flex gap-3 text-lg leading-relaxed">
                  <Icon
                    name="check"
                    className="text-primary text-2xl leading-7 shrink-0"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            {service.note && (
              <p className="text-foreground/70 leading-relaxed max-w-3xl mt-8">
                {service.note}
              </p>
            )}
          </section>

          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
            {[
              { title: "This is useful when", items: service.needs },
              {
                title: "You may not need this if",
                items: details.notNeeded,
              },
            ].map((column) => (
              <section key={column.title} className={cardClass}>
                <h2 className="font-display text-2xl font-bold mb-6">
                  {column.title}
                </h2>
                <ul className="space-y-4">
                  {column.items.map((item) => (
                    <li
                      key={item}
                      className="border-l-2 border-primary/40 pl-4 text-foreground/75 leading-relaxed"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <section aria-labelledby="prices-heading">
            <h2 id="prices-heading" className={headingClass}>
              Starting prices
            </h2>
            {prices.length > 0 ? (
              <ul className="grid sm:grid-cols-2 gap-6 mb-8">
                {prices.map((item) => (
                  <li key={item.id} className={cardClass}>
                    <h3 className="font-display text-xl font-bold">
                      {item.name}
                    </h3>
                    <p className="font-display text-2xl font-black text-primary mt-2 mb-3">
                      {item.price}
                    </p>
                    <p className="text-foreground/70 leading-relaxed">
                      {item.summary}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-lg text-foreground/75 leading-relaxed max-w-3xl mb-6">
                This work is quoted for each project. You get a written quote
                before anything starts.
              </p>
            )}
            <Link href="/pricing" className={textLink}>
              See everything on the pricing page
              <Icon name="arrow_forward" className="text-lg" />
            </Link>
          </section>

          {projects.length > 0 && (
            <section aria-labelledby="related-heading">
              <h2 id="related-heading" className={headingClass}>
                Related projects
              </h2>
              <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
                {projects.map((project) => (
                  <ProjectShowcaseCard key={project._id} project={project} />
                ))}
              </div>
            </section>
          )}

          <section aria-labelledby="questions-heading">
            <h2 id="questions-heading" className={headingClass}>
              Common questions
            </h2>
            <dl className="max-w-3xl">
              {details.questions.map((item) => (
                <div
                  key={item.q}
                  className="border-t border-foreground/15 py-6"
                >
                  <dt className="font-display text-xl font-bold mb-3">
                    {item.q}
                  </dt>
                  <dd className="text-lg text-foreground/75 leading-relaxed">
                    {item.a}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="rounded-3xl border border-primary/25 bg-primary/5 p-7 sm:p-12">
            <h2 className="font-display text-2xl sm:text-3xl font-black tracking-tight mb-4">
              Tell us what you are trying to do
            </h2>
            <p className="text-lg text-foreground/75 leading-relaxed max-w-2xl mb-8">
              Describe the problem in your own words. We will ask questions,
              talk through the options and tell you if you need something
              smaller.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Link
                href={`/contact?service=${service.id}`}
                className={primaryButton}
              >
                Discuss Your Project
              </Link>
              <Link href="/projects" className={secondaryButton}>
                View Our Projects
              </Link>
            </div>
          </section>
        </div>
      </main>

      <GlobalFooter />
    </div>
  );
}
