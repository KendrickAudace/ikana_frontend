import React from "react";
import ProgressCircle from "@/components/elements/base/progress/ProgressCircle";

const ProgressCircleSizesDocs = () => {
  return (
    <div className="flex items-end gap-6 max-w-xl">
      <ProgressCircle size={45} value={25} color="primary" />
      <ProgressCircle size={55} value={45} color="primary" />
      <ProgressCircle size={75} value={85} color="primary" />
      <ProgressCircle size={85} value={65} color="primary" />
    </div>
  );
};

export default ProgressCircleSizesDocs;
