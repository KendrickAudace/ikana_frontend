import React, {useState} from "react";
import RangeSlider from "@/components/elements/addons/range-slider/RangeSlider";

const RangeSliderInvert = () => {
  const [rangeValue, setRangeValue] = useState(125);
  return (
    <div className="flex flex-col gap-12 w-full max-w-sm pt-2 pb-6">
      <RangeSlider invert legend min={50} max={380} value={rangeValue} onSliderChange={(value) => setRangeValue(value)} />
    </div>
  );
};

export default RangeSliderInvert;
