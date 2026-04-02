import React from "react";
import Input from "@/components/elements/form/input/Input";

const InputLoadingDocs = () => {
  return (
    <div className="flex flex-col md:flex-row items-end gap-4">
      <Input label="Email Address" placeholder="Ex: Johndoe@mail.com" shape="smooth" size="sm" loading />
      <Input label="Email Address" placeholder="Ex: Johndoe@mail.com" shape="smooth" size="md" loading />
      <Input label="Email Address" placeholder="Ex: Johndoe@mail.com" shape="smooth" size="lg" loading />
    </div>
  );
};

export default InputLoadingDocs;
