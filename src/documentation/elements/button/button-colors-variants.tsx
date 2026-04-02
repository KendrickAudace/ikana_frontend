import React from "react";
import Button from "@/components/elements/base/button/Button";

const ButtonVariantsDocs = () => {
  return (
    <div className="flex gap-2 flex-wrap">
      <Button variant="solid" shape="smooth" color="primary">Button</Button>
      <Button variant="pastel" shape="smooth" color="primary">Button</Button>
      <Button variant="outlined" shape="smooth" color="primary">Button</Button>
    </div>
  );
};

export default ButtonVariantsDocs;
