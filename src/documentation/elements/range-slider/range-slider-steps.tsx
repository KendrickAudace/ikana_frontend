import React, {useState} from "react";
import RangeSlider from "@/components/elements/addons/range-slider/RangeSlider";

const RangeSliderSteps = () => {
  const [rangeValue, setRangeValue] = useState(5);
  return (
    <div className="flex flex-col gap-12 w-full max-w-sm pt-2 pb-6">
      <RangeSlider legend min={0} max={9} steps={[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]} value={rangeValue} onSliderChange={(value) => setRangeValue(value)} />
    </div>
  );
};

export default RangeSliderSteps;
