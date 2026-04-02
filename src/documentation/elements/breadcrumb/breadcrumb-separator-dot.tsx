import React from "react";
import Breadcrumb from "@/components/elements/base/breadcrumb/Breadcrumb";

const BreadcrumbSeparatorDotDocs = () => {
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
      <Breadcrumb items={data} separator="dot" />
    </div>
  );
};

export default BreadcrumbSeparatorDotDocs;
