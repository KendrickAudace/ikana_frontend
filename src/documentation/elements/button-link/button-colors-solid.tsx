import React from "react";
import ButtonLink from "@/components/elements/base/button-link/ButtonLink";

const ButtonColorsSolidDocs = () => {
  return (
    <div className="flex gap-2 flex-wrap">
      <ButtonLink href="#" variant="solid" color="default">Button</ButtonLink>
      <ButtonLink href="#" variant="solid" color="contrast">Button</ButtonLink>
      <ButtonLink href="#" variant="solid" color="muted">Button</ButtonLink>
      <ButtonLink href="#" variant="solid" color="primary">Button</ButtonLink>
      <ButtonLink href="#" variant="solid" color="info">Button</ButtonLink>
      <ButtonLink href="#" variant="solid" color="success">Button</ButtonLink>
      <ButtonLink href="#" variant="solid" color="warning">Button</ButtonLink>
      <ButtonLink href="#" variant="solid" color="danger">Button</ButtonLink>
    </div>
  );
};

export default ButtonColorsSolidDocs;
