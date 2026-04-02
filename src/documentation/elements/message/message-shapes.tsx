import React from "react";
import Message from "@/components/elements/base/message/Message";

const MessageShapesDocs = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
      <Message shape="straight" label="Iam a default message" />
      <Message shape="rounded" label="Iam a default message" />
      <Message shape="smooth" label="Iam a default message" />
      <Message shape="curved" label="Iam a default message" />
    </div>
  );
};

export default MessageShapesDocs;
