import React from "react";
import Button from "@/components/elements/base/button/Button";

const ButtonColorsSolidDocs = () => {
  return (
    <div className="flex gap-2 flex-wrap">
      <Button variant="solid" color="default">Button</Button>
      <Button variant="solid" color="contrast">Button</Button>
      <Button variant="solid" color="muted">Button</Button>
      <Button variant="solid" color="primary">Button</Button>
      <Button variant="solid" color="info">Button</Button>
      <Button variant="solid" color="success">Button</Button>
      <Button variant="solid" color="warning">Button</Button>
      <Button variant="solid" color="danger">Button</Button>
    </div>
  );
};

export default ButtonColorsSolidDocs;
