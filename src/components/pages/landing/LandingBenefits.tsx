import React from "react";
import LandingBox from "./LandingBox";

const LandingBenefits = () => {
  return (
    <div id="support" className="bg-white py-24 dark:bg-muted-900">
      <div className="mx-auto w-full max-w-7xl px-4">
        <div className="mb-16 max-w-2xl">
          <p className="mb-4 inline-block rounded-full bg-success-400 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-teal-900">
            Trust & support
          </p>
          <h2 className="mx-auto mb-4 font-sans text-3xl font-light leading-tight text-muted-800 dark:text-white">
            A safer marketplace for every booking
          </h2>
          <p className="mx-auto mb-4 font-sans leading-normal text-muted-500 dark:text-muted-100 lg:mx-0 lg:max-w-xl ltablet:mx-0 ltablet:max-w-xl">
            Verification, reviews, notifications, and dispute handling help
            customers and vendors work with confidence from the first search to
            the final payout.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-3 ptablet:grid-cols-2">
          <LandingBox
            character="/img/illustrations/characters/character-1.svg"
            title="Verified vendors"
            icon="mingcute:shield-check-fill"
            href="#platform"
          >
            Require document review and approval before vendors can publish
            listings or receive booking requests.
          </LandingBox>
          <LandingBox
            character="/img/illustrations/characters/character-2.svg"
            title="Ratings & reviews"
            icon="mingcute:star-smile-fill"
            href="#services"
          >
            Capture feedback and media after each event to improve trust and
            guide future customers.
          </LandingBox>
          <LandingBox
            character="/img/illustrations/characters/character-3.svg"
            title="Dispute handling"
            icon="mingcute:notification-fill"
            href="#pricing"
          >
            Keep refunds, penalties, and resolution workflows visible inside the
            admin control center.
          </LandingBox>
        </div>
      </div>
    </div>
  );
};

export default LandingBenefits;
