import React from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";

import Button from "@/components/elements/base/button/Button";

const LandingContent = () => {
  return (
    <div id="pricing" className="bg-white py-24 dark:bg-muted-900">
      <div className="mx-auto w-full max-w-7xl px-4">
        <div className="max-w-2xl">
          <p className="mb-4 inline-block rounded-full bg-success-400 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-teal-900">
            Monetization
          </p>
          <h2 className="mx-auto mb-4 font-sans text-3xl font-light leading-normal text-muted-800 dark:text-white">
            Grow revenue from every successful booking
          </h2>
          <p className="mx-auto mb-4 font-sans leading-normal text-muted-500 dark:text-muted-100 lg:mx-0 lg:max-w-xl ltablet:mx-0 ltablet:max-w-xl">
            IKANA combines commission-based earnings, vendor subscriptions, and
            featured exposure into one flexible marketplace model.
          </p>
        </div>
        <div className="mx-auto px-4 py-16 sm:max-w-xl md:max-w-full md:px-24 lg:max-w-screen-xl lg:px-8 lg:py-20">
          <div className="row-gap-8 grid gap-24 lg:grid-cols-5">
            <div className="grid gap-8 lg:col-span-2">
              <div>
                <p className="mb-2 text-lg font-medium text-muted-800 dark:text-muted-100">
                  Commission model
                </p>
                <p className="text-sm text-muted-500 dark:text-muted-400">
                  Charge a configurable fee on completed bookings by category,
                  service type, or event bundle.
                </p>
              </div>
              <div>
                <p className="mb-2 text-lg font-medium text-muted-800 dark:text-muted-100">
                  Vendor subscriptions
                </p>
                <p className="text-sm text-muted-500 dark:text-muted-400">
                  Offer free, basic, and premium plans to control visibility,
                  featured placement, and listing limits.
                </p>
              </div>
            </div>
            <div className="grid divide-y divide-muted-200 rounded-xl border border-muted-200 bg-white shadow-lg shadow-muted-300/30 dark:divide-muted-800 dark:border-muted-800 dark:bg-muted-950 dark:shadow-muted-800/20 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:col-span-3">
              <div className="flex flex-col gap-6 p-10">
                <div>
                  <p className="text-sm font-medium text-muted-500 dark:text-muted-400">
                    Commission rate
                  </p>
                  <p className="text-2xl font-medium text-muted-700 dark:text-muted-100 sm:text-xl">
                    5-15%{" "}
                    <small className="text-base font-normal">per booking</small>
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-500 dark:text-muted-400">
                    Subscription tiers
                  </p>
                  <p className="text-2xl font-medium text-muted-700 dark:text-muted-100 sm:text-xl">
                    3 <small className="text-base font-normal">plans</small>
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-500 dark:text-muted-400">
                    Featured listings
                  </p>
                  <p className="text-2xl font-medium text-muted-700 dark:text-muted-100 sm:text-xl">
                    Priority{" "}
                    <small className="text-base font-normal">exposure</small>
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-6 p-10">
                <div>
                  <p className="text-sm font-medium text-muted-500 dark:text-muted-400">
                    Invoices
                  </p>
                  <p className="text-2xl font-medium text-muted-700 dark:text-muted-100 sm:text-xl">
                    Auto{" "}
                    <small className="text-base font-normal">generated</small>
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-500 dark:text-muted-400">
                    Payouts
                  </p>
                  <p className="text-2xl font-medium text-muted-700 dark:text-muted-100 sm:text-xl">
                    Transparent{" "}
                    <small className="text-base font-normal">tracking</small>
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-500 dark:text-muted-400">
                    Revenue analytics
                  </p>
                  <p className="text-2xl font-medium text-muted-700 dark:text-muted-100 sm:text-xl">
                    Live{" "}
                    <small className="text-base font-normal">insights</small>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div>
          <div className="mx-auto mb-3 max-w-md text-center">
            <h3 className="mb-1 font-sans text-xl font-medium leading-normal text-muted-800 dark:text-white">
              Ready to launch IKANA?
            </h3>
            <p className="mx-auto max-w-[280px] font-sans text-sm text-muted-500 dark:text-muted-500">
              Start with a revenue model that scales as customers, vendors, and
              facilities grow on the platform.
            </p>
          </div>
          <div className="my-2 flex justify-center gap-2">
            <Button color="primary" className="!h-11 w-48">
              <Icon icon="cib:envato" className="h-4 w-4" />
              <span>Launch platform</span>
            </Button>
          </div>
          <div>
            <p className="text-center font-sans text-sm text-muted-400">
              Built for event planning, booking, and marketplace growth by
              <Link
                className="underline-offset-4 transition-colors duration-200 hover:text-primary-500 hover:underline"
                href="https://cssninja.io"
              >
                IKANA
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingContent;
