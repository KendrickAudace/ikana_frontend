import React, { type FC } from "react";
import { useRouter } from "next/router";
import { useDashboardContext } from "@/context/DashboardContext";
import Link from "next/link";


interface SubMenuItemProps {
  href: string;
  title: string;
}

const SubMenuItem: FC<SubMenuItemProps> = ({ href, title }) => {
  const { setIsSidebarOpenedMobile, setSidebarOpened } = useDashboardContext();

  const router = useRouter();

  const isActive = router.pathname === href;

  return (
    <li>
      <Link
        onClick={() => {
          setIsSidebarOpenedMobile(false);
          setSidebarOpened(false);
        }}
        className={`border-primary-800 relative ms-6 me-9 flex min-h-[34px] items-center border-r-[3px] text-sm transition-colors duration-300 ${
          isActive
            ? "text-white after:bg-primary-400 after:absolute after:-end-[3px] after:top-0 after:h-full after:w-1 after:rounded-full after:content-['']"
            : "text-white/70 hover:text-white"
        }`}
        href={href}
      >
        {title}
      </Link>
    </li>
  );
};

export default SubMenuItem;
