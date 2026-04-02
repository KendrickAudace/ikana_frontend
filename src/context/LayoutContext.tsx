import React, { createContext, useContext, useEffect, useState } from "react";

type LayoutContextType = ReturnType<typeof useLayout>;

const STORAGE_KEY = "PREFERED_LAYOUT";

export const LAYOUTS = [
  "sidebar-panel",
  "sidebar-panel-float",
  "sidebar-collapse",
  "sideblock",
  "sidedock",
  "top-navigation",
] as const;

export type LayoutType = (typeof LAYOUTS)[number];

const useLayout = () => {
  const [activeLayout, setActiveLayout] = useState<LayoutType>("sidebar-panel");

  useEffect(() => {
    const prefferedLayout = localStorage.getItem(STORAGE_KEY);

    if (prefferedLayout) {
      setActiveLayout(prefferedLayout as LayoutType);
    }
  }, []);

  return {
    activeLayout,
    setActiveLayout: (layout: LayoutType) => {
      setActiveLayout(layout);

      localStorage.setItem(STORAGE_KEY, layout);
    },
  };
};

export const LayoutContext = createContext<LayoutContextType | null>(null);

export const LayoutContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <LayoutContext.Provider value={useLayout()}>
      {children}
    </LayoutContext.Provider>
  );
};

export const useLayoutContext = () => {
  const layoutContext = useContext(LayoutContext);
  if (!layoutContext) {
    throw new Error(
      "Ensure useLayoutContext is used within <LayoutContextProvider>"
    );
  }

  return layoutContext;
};
