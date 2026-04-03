import React, { type FC } from "react";

import Avatar from "@/components/elements/base/avatar/Avatar";
import Button from "@/components/elements/base/button/Button";
import Card from "@/components/elements/base/card/Card";

interface LandingThemedCardProps {
  expanded?: boolean;
  variant?: string;
}

const roleMeta: Record<
  string,
  { title: string; subtitle: string; accent: string }
> = {
  straight: {
    title: "Customer booking",
    subtitle: "Plan, compare, and pay for a bundled event in one flow.",
    accent: "bg-primary-500",
  },
  relaxed: {
    title: "Vendor workspace",
    subtitle: "Manage listings, availability, requests, and payouts.",
    accent: "bg-success-500",
  },
  creative: {
    title: "Admin oversight",
    subtitle: "Approve vendors, moderate listings, and review performance.",
    accent: "bg-warning-500",
  },
};

const LandingThemedCard: FC<LandingThemedCardProps> = ({
  expanded,
  variant,
}) => {
  const meta = roleMeta[variant || "straight"] || roleMeta.straight;

  return (
    <Card
      color="contrast"
      shape="straight"
      shadow="flat"
      className={`flex w-full p-6 ${
        expanded
          ? "flex-row divide-x divide-muted-200 dark:divide-muted-800"
          : "flex-col"
      }`}
    >
      <div
        className={`flex w-full flex-col space-y-4 ${
          expanded ? "flex-row items-center justify-center" : ""
        }`}
      >
        <div className={`space-y-4 ${expanded ? "w-58" : "mx-auto w-24"}`}>
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-muted-200 bg-muted-50 dark:border-muted-800 dark:bg-muted-900">
            <Avatar
              src="/img/avatars/15.svg"
              shape={variant === "creative" ? "straight" : "rounded"}
              mask={variant === "creative" ? "hexed" : undefined}
              size="xl"
            />
          </div>
        </div>
        <div className="text-center">
          <div
            className={`mx-auto mb-3 h-2 w-16 rounded-full ${meta.accent}`}
          ></div>
          <h3 className="text-lg font-semibold text-muted-800 dark:text-muted-100">
            {meta.title}
          </h3>
          <p className="font-sans text-xs text-muted-400">
            IKANA platform preview
          </p>
        </div>
      </div>
      <div
        className={`mt-4 space-y-6 ${
          expanded ? "grow px-8 py-6" : "text-center"
        }`}
      >
        <p
          className={`text-muted-500 dark:text-muted-400 ${
            expanded ? "max-w-[260px] text-sm" : "mx-auto max-w-[220px] text-xs"
          }`}
        >
          {meta.subtitle}
        </p>
        <div className="mb-8 grid grid-cols-3 gap-3 font-sans">
          <div
            className={`flex flex-col rounded-xl bg-muted-100 px-3 py-3 text-center dark:bg-muted-900 ${
              expanded ? "" : ""
            }`}
          >
            <span className="block text-lg font-medium text-muted-700 dark:text-muted-200">
              12
            </span>
            <span className="block text-xs font-medium uppercase text-muted-400">
              Services
            </span>
          </div>
          <div className="flex flex-col rounded-xl bg-muted-100 px-3 py-3 text-center dark:bg-muted-900">
            <span className="block text-lg font-medium text-muted-700 dark:text-muted-200">
              3
            </span>
            <span className="block text-xs font-medium uppercase text-muted-400">
              Vendors
            </span>
          </div>
          <div className="flex flex-col rounded-xl bg-muted-100 px-3 py-3 text-center dark:bg-muted-900">
            <span className="block text-lg font-medium text-muted-700 dark:text-muted-200">
              1
            </span>
            <span className="block text-xs font-medium uppercase text-muted-400">
              Booking
            </span>
          </div>
        </div>
        <div
          className={`flex ${
            expanded
              ? "flex-row items-center justify-between"
              : "flex-col gap-6"
          }`}
        >
          <div className={`items-center gap-3 ${expanded ? "flex" : "hidden"}`}>
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary-100 text-primary-500 dark:bg-primary-500/10">
              <Avatar
                size="xxs"
                shape={variant === "creative" ? "straight" : "rounded"}
                src="/img/avatars/1.svg"
              />
            </div>
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-success-100 text-success-500 dark:bg-success-500/10">
              <Avatar
                size="xxs"
                shape={variant === "creative" ? "straight" : "rounded"}
                src="/img/avatars/2.svg"
              />
            </div>
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-warning-100 text-warning-500 dark:bg-warning-500/10">
              <Avatar
                size="xxs"
                shape={variant === "creative" ? "straight" : "rounded"}
                src="/img/avatars/3.svg"
              />
            </div>
          </div>
          <div className="flex gap-3">
            <Button
              color="primary"
              shape={
                variant === "relaxed"
                  ? "curved"
                  : variant === "creative"
                  ? "full"
                  : "straight"
              }
              className={`${expanded ? "w-32" : "w-full"}`}
            >
              View booking
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default LandingThemedCard;
