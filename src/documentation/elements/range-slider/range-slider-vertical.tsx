import React, {useState} from "react";
import RangeSlider from "@/components/elements/addons/range-slider/RangeSlider";

const RangeSliderVertical = () => {
  const [rangeValue, setRangeValue] = useState(125);
  return (
    <div className="flex flex-col gap-12 w-full max-w-sm pt-2 pb-6 min-h-[280px] ps-4">
      <RangeSlider orientation="vertical" legend min={50} max={380} valuePrefix="$" valueSuffix="USD" value={rangeValue} onSliderChange={(value) => setRangeValue(value)} />
    </div>
  );
};

export default RangeSliderVertical;
