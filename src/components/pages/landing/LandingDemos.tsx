import React, { type FC } from "react";
import Link from "next/link";

import Card from "@/components/elements/base/card/Card";
import IconBox from "@/components/elements/base/iconbox/IconBox";

const journeys = [
  {
    title: "Customer journey",
    icon: "mingcute:user-3-fill",
    color: "primary",
    steps: [
      "Register and search for services or venues",
      "Bundle items into a single event plan",
      "Book, pay, and track progress in real time",
    ],
  },
  {
    title: "Vendor journey",
    icon: "mingcute:store-2-fill",
    color: "success",
    steps: [
      "Create a business profile and get approved",
      "Publish services, packages, prices, and media",
      "Manage requests, availability, and payouts",
    ],
  },
  {
    title: "Admin journey",
    icon: "mingcute:shield-check-fill",
    color: "warning",
    steps: [
      "Approve vendors and verify documents",
      "Monitor revenue, bookings, and disputes",
      "Adjust commissions and moderate listings",
    ],
  },
];

interface LandingDemosProps {
  limit?: number;
}

const LandingDemos: FC<LandingDemosProps> = () => {
  return (
    <div id="journey" className="bg-white py-24 dark:bg-muted-900">
      <div className="mx-auto w-full max-w-7xl px-4">
        <div className="mb-16 max-w-2xl">
          <p className="mb-4 inline-block rounded-full bg-success-400 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-teal-900">
            User flows
          </p>
          <h2 className="mx-auto mb-4 font-sans text-4xl font-light leading-tight text-muted-800 dark:text-white ltablet:text-3xl">
            Built around every stakeholder in the marketplace
          </h2>
          <p className="mx-auto mb-4 font-sans leading-normal text-muted-500 dark:text-muted-100 lg:mx-0 lg:max-w-xl ltablet:mx-0 ltablet:max-w-xl">
            IKANA connects people who need services with vendors who provide
            them, while giving administrators the tools to keep operations safe,
            measurable, and scalable.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {journeys.map((journey) => (
            <Card
              key={journey.title}
              color="contrast"
              shape="curved"
              className="group relative overflow-hidden p-6"
            >
              <div className="gridlines absolute inset-x-0 z-0 -mt-20 py-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
              <div className="mask mask-blob -ms-2 flex h-12 w-12 items-center justify-center bg-white dark:bg-muted-950">
                <IconBox
                  icon={journey.icon}
                  variant="pastel"
                  color={journey.color as any}
                  shape="straight"
                  mask="blob"
                  size="sm"
                  className="relative z-[1]"
                />
              </div>
              <div className="relative z-[1] mt-4 space-y-4">
                <h3 className="font-medium text-muted-800 dark:text-muted-100">
                  {journey.title}
                </h3>
                <ul className="space-y-3 text-sm text-muted-600 dark:text-muted-100 ptablet:text-xs">
                  {journey.steps.map((step) => (
                    <li key={step} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-500"></span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-12 flex items-center justify-center">
          <Link
            href="#platform"
            className="inline-flex items-center justify-center rounded-full border border-primary-500 px-6 py-3 text-sm font-medium text-primary-500 transition-colors duration-300 hover:bg-primary-500 hover:text-white"
          >
            Explore platform structure
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LandingDemos;
