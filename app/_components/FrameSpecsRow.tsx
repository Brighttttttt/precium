import { InputBox } from "@/components/ui/InputBox";
import { SelectBox } from "@/components/ui/SelectBox";

const FRAME_SIZES = [
  { value: "A4", label: "A4" },
  { value: "A3", label: "A3" },
  { value: "30x40", label: "30×40" },
  { value: "50x70", label: "50×70" },
  { value: "custom", label: "سفارشی" },
];

const PROFILE_SIZES = [
  { value: "2x2", label: "2×2" },
  { value: "2x3", label: "2×3" },
  { value: "2x4", label: "2×4" },
];

export function FrameSpecsRow() {
  return (
    <section className="grid grid-cols-3 gap-2">
      <SelectBox
        label="سایز قاب"
        options={FRAME_SIZES}
        defaultValue="A4"
      />
      <InputBox
        label="ابعاد قاب"
        inputMode="text"
        placeholder="21 × 30"
      />
      <SelectBox
        label="سایز پروفیل"
        options={PROFILE_SIZES}
        defaultValue="2x2"
      />
    </section>
  );
}