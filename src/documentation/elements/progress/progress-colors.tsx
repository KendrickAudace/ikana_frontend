import React from "react";
import Progress from "@/components/elements/base/progress/Progress";

const ProgressColorsDocs = () => {
  return (
    <div className="flex flex-col gap-6 max-w-xs">
      <Progress size="sm" color="primary" value={25} />
      <Progress size="sm" color="info" value={45} />
      <Progress size="sm" color="success" value={85} />
      <Progress size="sm" color="warning" value={65} />
      <Progress size="sm" color="danger" value={75} />
    </div>
  );
};

export default ProgressColorsDocs;
