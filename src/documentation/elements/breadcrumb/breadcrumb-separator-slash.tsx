import React from "react";
import Breadcrumb from "@/components/elements/base/breadcrumb/Breadcrumb";

const BreadcrumbSeparatorSlashDocs = () => {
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
      <Breadcrumb items={data} separator="slash" />
    </div>
  );
};

export default BreadcrumbSeparatorSlashDocs;
