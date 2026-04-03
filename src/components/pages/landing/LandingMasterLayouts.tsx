import React, { type FC } from "react";
import Link from "next/link";

import Card from "@/components/elements/base/card/Card";
import IconBox from "@/components/elements/base/iconbox/IconBox";

const sections = [
  {
    title: "Home page",
    text: "A clear landing experience that highlights the marketplace, trust signals, and conversion paths.",
    icon: "mingcute:home-3-fill",
    color: "primary",
  },
  {
    title: "Explore services",
    text: "Search, filter, and compare vendors, packages, and event services in one place.",
    icon: "mingcute:search-2-fill",
    color: "info",
  },
  {
    title: "Facilities listing",
    text: "Present gardens, halls, rooms, and meeting spaces with calendars, pricing, and capacity.",
    icon: "mingcute:building-2-fill",
    color: "success",
  },
  {
    title: "Vendor dashboard",
    text: "Let service providers manage profiles, availability, bookings, earnings, and payouts.",
    icon: "mingcute:store-2-fill",
    color: "warning",
  },
  {
    title: "Event planner dashboard",
    text: "Help customers track bundled services, schedules, payments, and booking status.",
    icon: "mingcute:calendar-fill",
    color: "danger",
  },
  {
    title: "Admin control center",
    text: "Approve vendors, configure commissions, resolve disputes, and monitor revenue trends.",
    icon: "mingcute:shield-check-fill",
    color: "primary",
  },
];

const LandingMasterLayouts: FC = () => {
  return (
    <div id="platform" className="bg-white py-24 dark:bg-muted-900">
      <div className="mx-auto w-full max-w-7xl px-4">
        <div className="mb-10 max-w-2xl">
          <p className="mb-4 inline-block rounded-full bg-success-400 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-teal-900">
            Platform structure
          </p>
          <h2 className="mx-auto mb-4 font-sans text-4xl font-light leading-tight text-muted-800 dark:text-white ltablet:text-3xl">
            Built for customers, vendors, and admins
          </h2>
          <p className="mx-auto mb-4 font-sans leading-normal text-muted-500 dark:text-muted-100 lg:mx-0 lg:max-w-xl ltablet:mx-0 ltablet:max-w-xl">
            IKANA brings the marketplace, booking engine, and management tools
            together so each stakeholder can focus on their role without losing
            visibility across the platform.
          </p>
        </div>

        <div className="rounded-2xl border border-transparent md:border-muted-200 md:p-4 md:dark:border-muted-800">
          <div className="rounded-xl bg-muted-50 p-4 dark:bg-muted-800/60 md:p-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {sections.map((section) => (
                <Card
                  key={section.title}
                  color="contrast"
                  shape="curved"
                  className="group relative overflow-hidden p-6"
                >
                  <div className="gridlines absolute inset-x-0 z-0 -mt-20 py-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
                  <div className="mask mask-blob -ms-2 flex h-12 w-12 items-center justify-center bg-white dark:bg-muted-950">
                    <IconBox
                      icon={section.icon}
                      variant="pastel"
                      color={section.color as any}
                      shape="straight"
                      mask="blob"
                      size="sm"
                      className="relative z-[1]"
                    />
                  </div>
                  <div className="relative z-[1] mt-4 space-y-2">
                    <h3 className="font-medium text-muted-800 dark:text-muted-100">
                      {section.title}
                    </h3>
                    <p className="text-sm text-muted-600 dark:text-muted-100 ptablet:text-xs">
                      {section.text}
                    </p>
                  </div>
                </Card>
              ))}
            </div>

            <div className="mt-8 flex justify-center">
              <Link
                href="#pricing"
                className="inline-flex items-center justify-center rounded-full border border-primary-500 px-6 py-3 text-sm font-medium text-primary-500 transition-colors duration-300 hover:bg-primary-500 hover:text-white"
              >
                Review revenue model
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingMasterLayouts;
