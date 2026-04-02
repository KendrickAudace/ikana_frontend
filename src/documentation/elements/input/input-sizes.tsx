import React from "react";
import Input from "@/components/elements/form/input/Input";

const InputSizesDocs = () => {
  return (
    <div className="flex flex-col md:flex-row items-end gap-4 w-full">
      <Input label="Email Address" placeholder="Ex: Johndoe@mail.com" shape="smooth" size="sm" />
      <Input label="Email Address" placeholder="Ex: Johndoe@mail.com" shape="smooth" size="md" />
      <Input label="Email Address" placeholder="Ex: Johndoe@mail.com" shape="smooth" size="lg" />
    </div>
  );
};

export default InputSizesDocs;
