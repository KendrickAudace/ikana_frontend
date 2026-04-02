import React from "react";
import Textarea from "@/components/elements/form/textarea/Textarea";

const TextareaShapesDocs = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-xl">
      <Textarea
        label="Notes"
        shape="straight"
        rows={4}
        placeholder="Write a quick note..."
      ></Textarea>
      <Textarea
        label="Notes"
        shape="rounded"
        rows={4}
        placeholder="Write a quick note..."
      ></Textarea>
      <Textarea
        label="Notes"
        shape="smooth"
        rows={4}
        placeholder="Write a quick note..."
      ></Textarea>
      <Textarea
        label="Notes"
        shape="curved"
        rows={4}
        placeholder="Write a quick note..."
      ></Textarea>
    </div>
  );
};

export default TextareaShapesDocs;
