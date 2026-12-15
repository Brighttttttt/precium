import { CalculatorHeader } from "./_components/CalculatorHeader";
import { FrameSpecsRow } from "./_components/FrameSpecsRow";
import { MaterialRow } from "./_components/MaterialRow";
import { ExtrasRow } from "./_components/ExtrasRow";
import { CostAndWageRow } from "./_components/CostAndWageRow";
import { FinalPriceBar } from "./_components/FinalPriceBar";

export default function HomePage() {
  return (
    <>
      <main className="mx-auto flex min-h-dvh max-w-md flex-col gap-2.5 px-3 pt-2.5 pb-24">
        <CalculatorHeader />

        <FrameSpecsRow />

        <MaterialRow
          title="پروفیل"
          requiredAmount="113 cm"
          priceLabel="قیمت روز پروفیل"
          pricePlaceholder="وارد کنید"
          totalPrice="57,291"
        />

        <MaterialRow
          title="شیشه"
          requiredAmount="1"
          priceLabel="قیمت شیشه"
          pricePlaceholder="24,000"
          totalPrice="24,000"
        />

        <MaterialRow
          title="مقوا"
          requiredAmount="1"
          priceLabel="قیمت مقوا"
          pricePlaceholder="7,000"
          totalPrice="7,000"
        />

        <ExtrasRow />

        <CostAndWageRow />
      </main>

      <FinalPriceBar />
    </>
  );
}