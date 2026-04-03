import React from "react";
import Link from "next/link";

const LandingFooter = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-muted-200 bg-white dark:border-muted-700 dark:bg-muted-900">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between px-6 py-8 lg:flex-row">
        <Link
          href="/"
          aria-label="Go to IKANA homepage"
          className="block w-full lg:w-1/5"
        >
          <span className="text-2xl font-semibold tracking-[0.2em] text-muted-900 dark:text-white">
            IKANA
          </span>
        </Link>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 lg:mt-0 lg:gap-6">
          <Link
            href="#services"
            className="text-sm text-muted-600 transition-colors duration-300 hover:text-primary-500 dark:text-muted-200 dark:hover:text-primary-400"
          >
            Services
          </Link>
          <Link
            href="#platform"
            className="text-sm text-muted-600 transition-colors duration-300 hover:text-primary-500 dark:text-muted-200 dark:hover:text-primary-400"
          >
            Platform
          </Link>
          <Link
            href="#pricing"
            className="text-sm text-muted-600 transition-colors duration-300 hover:text-primary-500 dark:text-muted-200 dark:hover:text-primary-400"
          >
            Pricing
          </Link>
          <Link
            href="#support"
            className="text-sm text-muted-600 transition-colors duration-300 hover:text-primary-500 dark:text-muted-200 dark:hover:text-primary-400"
          >
            Support
          </Link>
        </div>
        <div className="mt-6 flex w-full items-center justify-center text-sm text-muted-500 dark:text-muted-400 lg:mt-0 lg:w-1/5 lg:justify-end">
          <span>© IKANA {year}. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
};

export default LandingFooter;
