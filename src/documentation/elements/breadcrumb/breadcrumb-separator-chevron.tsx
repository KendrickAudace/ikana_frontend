import React from "react";
import Breadcrumb from "@/components/elements/base/breadcrumb/Breadcrumb";

const BreadcrumbSeparatorChevronDocs = () => {
  const data = [
    {
      title: "Home",
      href: "#",
    },
    {
      title: "Products",
      href: "#",
    },
    {
      title: "Laptops",
      href: "#",
    },
  ];
  return (
    <div className="flex gap-2 flex-wrap">
      <Breadcrumb items={data} separator="chevron" />
    </div>
  );
};

export default BreadcrumbSeparatorChevronDocs;
