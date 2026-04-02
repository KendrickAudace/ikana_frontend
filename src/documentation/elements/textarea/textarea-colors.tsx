import React from "react";
import Textarea from "@/components/elements/form/textarea/Textarea";

const TextareaColorsDocs = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-xl">
      <Textarea
        label="Notes"
        shape="smooth"
        color="default"
        rows={4}
        placeholder="Write a quick note..."
      ></Textarea>
      <Textarea
        label="Notes"
        shape="smooth"
        color="contrast"
        rows={4}
        placeholder="Write a quick note..."
      ></Textarea>
      <Textarea
        label="Notes"
        shape="smooth"
        color="muted"
        rows={4}
        placeholder="Write a quick note..."
      ></Textarea>
      <Textarea
        label="Notes"
        shape="smooth"
        color="mutedContrast"
        rows={4}
        placeholder="Write a quick note..."
      ></Textarea>
    </div>
  );
};

export default TextareaColorsDocs;
