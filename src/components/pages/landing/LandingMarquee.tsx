"use client";

import React, { type FC } from "react";
import Marquee from "react-marquee-slider";

const highlights = [
  "Weddings",
  "Funerals",
  "Parties",
  "Conferences",
  "Concerts",
  "Gardens",
  "Event halls",
  "Meeting rooms",
  "Accommodation",
  "Mobile Money",
  "Vendor subscriptions",
  "Commission control",
];

const LandingMarquee: FC = () => {
  return (
    <div id="marketplace" className="bg-white py-24 dark:bg-muted-900">
      <div className="mx-auto w-full max-w-7xl px-4">
        <div className="mb-10 max-w-2xl">
          <p className="mb-4 inline-block rounded-full bg-success-400 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-teal-900">
            Marketplace highlights
          </p>
          <h2 className="mx-auto mb-4 font-sans text-4xl font-light leading-tight text-muted-800 dark:text-white ltablet:text-3xl">
            Discover what IKANA can connect
          </h2>
          <p className="mx-auto mb-4 font-sans leading-normal text-muted-500 dark:text-muted-100 lg:mx-0 lg:max-w-xl ltablet:mx-0 ltablet:max-w-xl">
            Use the platform to discover event types, facilities, and service
            categories while keeping the booking journey simple and transparent.
          </p>
        </div>
      </div>
      <div className="flex max-h-[320px] w-full py-3">
        <Marquee
          velocity={28}
          resetAfterTries={200}
          scatterRandomly={false}
          direction="rtl"
          onInit={() => undefined}
          onFinish={() => undefined}
        >
          {highlights.map((item) => (
            <div key={item} className="w-[260px] px-3">
              <div className="rounded-2xl border border-muted-200 bg-white px-5 py-4 text-center shadow-lg shadow-muted-300/20 dark:border-muted-800 dark:bg-muted-950 dark:shadow-muted-800/20">
                <p className="text-sm font-medium text-muted-800 dark:text-muted-100">
                  {item}
                </p>
              </div>
            </div>
          ))}
        </Marquee>
      </div>
      <div className="flex max-h-[320px] w-full py-3">
        <Marquee
          velocity={28}
          resetAfterTries={200}
          scatterRandomly={false}
          direction="ltr"
          onInit={() => undefined}
          onFinish={() => undefined}
        >
          {highlights.map((item, index) => (
            <div key={`${item}-${index}`} className="w-[260px] px-3">
              <div className="rounded-2xl border border-muted-200 bg-muted-50 px-5 py-4 text-center shadow-lg shadow-muted-300/20 dark:border-muted-800 dark:bg-muted-900 dark:shadow-muted-800/20">
                <p className="text-sm font-medium text-muted-800 dark:text-muted-100">
                  {item}
                </p>
              </div>
            </div>
          ))}
        </Marquee>
      </div>
    </div>
  );
};

export default LandingMarquee;
