import React from "react";
import Input from "@/components/elements/form/input/Input";

const InputShapesDocs = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 ltablet:grid-cols-3 lg:grid-cols-3 gap-4">
      <Input label="Email Address" placeholder="Ex: Johndoe@mail.com" shape="straight" />
      <Input label="Email Address" placeholder="Ex: Johndoe@mail.com" shape="rounded" />
      <Input label="Email Address" placeholder="Ex: Johndoe@mail.com" shape="smooth" />
      <Input label="Email Address" placeholder="Ex: Johndoe@mail.com" shape="curved" />
      <Input label="Email Address" placeholder="Ex: Johndoe@mail.com" shape="full" />
    </div>
  );
};

export default InputShapesDocs;
