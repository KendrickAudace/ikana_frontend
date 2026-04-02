import React, {useState} from "react";
import RangeSlider from "@/components/elements/addons/range-slider/RangeSlider";

const RangeSliderPrimary = () => {
  const [rangeValue, setRangeValue] = useState(55);
  return (
    <div className="flex flex-col gap-12 w-full max-w-sm pt-2 pb-6">
      <RangeSlider value={rangeValue} onSliderChange={(value) => setRangeValue(value)} />
      <RangeSlider color="info" value={rangeValue} onSliderChange={(value) => setRangeValue(value)} />
      <RangeSlider color="success" value={rangeValue} onSliderChange={(value) => setRangeValue(value)} />
      <RangeSlider color="warning" value={rangeValue} onSliderChange={(value) => setRangeValue(value)} />
      <RangeSlider color="danger" value={rangeValue} onSliderChange={(value) => setRangeValue(value)} />
    </div>
  );
};

export default RangeSliderPrimary;
