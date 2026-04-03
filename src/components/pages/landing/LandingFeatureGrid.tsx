import React, { type FC } from "react";

import Card from "@/components/elements/base/card/Card";
import IconBox from "@/components/elements/base/iconbox/IconBox";

const features = [
  {
    title: "Event bundles",
    text: "Combine venues, catering, media, transport, and entertainment into one coordinated booking.",
    icon: "mingcute:gift-2-fill",
    color: "primary",
  },
  {
    title: "Facility booking",
    text: "Help customers reserve gardens, halls, meeting rooms, and accommodation with live availability.",
    icon: "mingcute:building-2-fill",
    color: "info",
  },
  {
    title: "Vendor marketplace",
    text: "Let photographers, caterers, decorators, planners, and car rental businesses showcase services.",
    icon: "mingcute:store-2-fill",
    color: "success",
  },
  {
    title: "Smart search",
    text: "Filter by location, price, ratings, capacity, and availability to find the right match quickly.",
    icon: "mingcute:search-2-fill",
    color: "warning",
  },
  {
    title: "Subscriptions",
    text: "Support Free, Basic, and Premium vendor plans with featured listings and flexible exposure.",
    icon: "mingcute:membership-card-fill",
    color: "primary",
  },
  {
    title: "Commission control",
    text: "Configure platform fees per service category with transparent earnings and payout tracking.",
    icon: "mingcute:percent-circle-fill",
    color: "danger",
  },
  {
    title: "Reviews & trust",
    text: "Capture ratings, comments, and optional media uploads to improve trust across the platform.",
    icon: "mingcute:star-smile-fill",
    color: "warning",
  },
  {
    title: "Payments & alerts",
    text: "Accept mobile money, bank payments, and deliver instant notifications for every booking change.",
    icon: "mingcute:notification-fill",
    color: "success",
  },
];

const LandingFeatureGrid: FC = () => {
  return (
    <div id="services" className="bg-white py-24 dark:bg-muted-900">
      <div className="mx-auto w-full max-w-7xl px-4">
        <div className="mb-10 max-w-2xl">
          <p className="mb-4 inline-block rounded-full bg-success-400 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-teal-900">
            Core modules
          </p>
          <h2 className="mx-auto mb-4 font-sans text-4xl font-light leading-tight text-muted-800 dark:text-white ltablet:text-3xl">
            Everything needed to run an event marketplace
          </h2>
          <p className="mx-auto mb-4 font-sans leading-normal text-muted-500 dark:text-muted-100 lg:mx-0 lg:max-w-xl ltablet:mx-0 ltablet:max-w-xl">
            IKANA is designed around the full booking lifecycle: discovery,
            comparison, reservation, coordination, payment, and post-event
            review.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => (
            <Card
              key={feature.title}
              color="contrast"
              shape="curved"
              className="group relative overflow-hidden p-6"
            >
              <div className="gridlines absolute inset-x-0 z-0 -mt-20 py-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
              <div className="mask mask-blob -ms-2 flex h-12 w-12 items-center justify-center bg-white dark:bg-muted-950">
                <IconBox
                  icon={feature.icon}
                  variant="pastel"
                  color={feature.color as any}
                  shape="straight"
                  mask="blob"
                  size="sm"
                  className="relative z-[1]"
                />
              </div>
              <div className="relative z-[1] mt-4 space-y-2">
                <h3 className="font-medium text-muted-800 dark:text-muted-100">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-600 dark:text-muted-100 ptablet:text-xs">
                  {feature.text}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LandingFeatureGrid;
