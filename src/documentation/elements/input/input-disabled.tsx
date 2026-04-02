import React from "react";
import Input from "@/components/elements/form/input/Input";

const InputDisabledDocs = () => {
  return (
    <div className="flex flex-col md:flex-row items-end gap-4">
      <Input label="Email Address" placeholder="Ex: Johndoe@mail.com" shape="smooth" size="sm" disabled />
      <Input label="Email Address" placeholder="Ex: Johndoe@mail.com" shape="smooth" size="md" disabled />
      <Input label="Email Address" placeholder="Ex: Johndoe@mail.com" shape="smooth" size="lg" disabled />
    </div>
  );
};

export default InputDisabledDocs;
