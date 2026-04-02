import React, {useState} from "react";
import RangeSlider from "@/components/elements/addons/range-slider/RangeSlider";

const RangeSliderValueSuffix = () => {
  const [rangeValue, setRangeValue] = useState(125);
  return (
    <div className="flex flex-col gap-12 w-full max-w-sm pt-2 pb-6">
      <RangeSlider legend min={50} max={380} value={rangeValue} valueSuffix="USD" onSliderChange={(value) => setRangeValue(value)} />
    </div>
  );
};

export default RangeSliderValueSuffix;
