import React from "react";
import Link from "next/link";
import Image from "next/image";

import LogoText from "@/components/vector/LogoText";

const LandingFooter = () => {
  const year = new Date().getFullYear()

  return (
    <footer
    className="dark:bg-muted-900 border-muted-200 dark:border-muted-700 relative border-t bg-white"
  >
    <Link
      href="https://cssninja.io"
      className="dark:bg-muted-900 absolute inset-x-0 -top-4 mx-auto flex h-9 w-14 items-center justify-center bg-white"
    >
      <Image
        className="h-7 w-7"
        src="/img/logo/cssninja-logo-icon.svg"
        alt="Css Ninja logo"
        height={28}
        width={28}
        loading="lazy"
        decoding="async"
      />
    </Link>
    <div
      className="ltablet:flex-row mx-auto flex max-w-7xl flex-col items-center justify-between px-6 py-8 lg:flex-row"
    >
      <Link
        href="/"
        aria-label="Go to Xpulse homepage"
        className="ltablet:w-1/5 block w-full lg:w-1/5"
      >
        <LogoText
          className="text-muted-900 dark:text-white ltablet:mx-0 mx-auto h-7 transition-all duration-200 lg:mx-0"
        />
      </Link>
      <div
        className="ltablet:mt-0 ltablet:gap-6 mt-6 flex flex-wrap items-center justify-center gap-4 lg:mt-0 lg:gap-6"
      >
        <Link
          href="/demos"
          className="text-muted-600 hover:text-primary-500 dark:text-muted-200 dark:hover:text-primary-400 text-sm transition-colors duration-300"
        >
          Demo pages
        </Link>

        <Link
          href="/documentation"
          className="text-muted-600 hover:text-primary-500 dark:text-muted-200 dark:hover:text-primary-400 text-sm transition-colors duration-300"
        >
          Documentation
        </Link>
        <Link
          href="https://docs.cssninja.io/xpulse"
          target="_blank"
          rel="noopener"
          className="text-muted-600 hover:text-primary-500 dark:text-muted-200 dark:hover:text-primary-400 text-sm transition-colors duration-300"
        >
          User Guide
        </Link>
        <Link
          href="https://cssninja.io/faq/support"
          target="_blank"
          rel="noopener"
          className="text-muted-600 hover:text-primary-500 dark:text-muted-200 dark:hover:text-primary-400 text-sm transition-colors duration-300"
        >
          Support
        </Link>
      </div>
      <div
        className="text-muted-500 dark:text-muted-400 ltablet:w-1/5 ltablet:justify-end ltablet:mt-0 mt-6 flex w-full items-center justify-center text-sm lg:mt-0 lg:w-1/5 lg:justify-end"
      >
        <span>
          ©
          <Link
            href="https://cssninja.io"
            target="_blank"
            rel="noopener"
            className="text-muted-600 hover:text-primary-500 dark:text-muted-200 dark:hover:text-primary-400 text-sm transition-colors duration-300"
          >
            Css Ninja
          </Link>
          2018-{ year }.
        </span>
      </div>
    </div>
  </footer>
  );
};

export default LandingFooter;
