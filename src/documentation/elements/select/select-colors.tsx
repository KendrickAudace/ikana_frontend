import React from "react";
import Select from "@/components/elements/form/select/Select";

const SelectColorsDocs = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 ltablet:grid-cols-4 lg:grid-cols-4 gap-4">
      <Select
        label="Event type"
        shape="smooth"
        color="default"
        options={["Standard", "Meeting", "Call", "Presentation", "Other"]}
      />
      <Select
        label="Event type"
        shape="smooth"
        color="contrast"
        options={["Standard", "Meeting", "Call", "Presentation", "Other"]}
      />
      <Select
        label="Event type"
        shape="smooth"
        color="muted"
        options={["Standard", "Meeting", "Call", "Presentation", "Other"]}
      />
      <Select
        label="Event type"
        shape="smooth"
        color="mutedContrast"
        options={["Standard", "Meeting", "Call", "Presentation", "Other"]}
      />
    </div>
  );
};

export default SelectColorsDocs;
