import { InputBox } from "@/components/ui/InputBox";
import { ReadOnlyBox } from "@/components/ui/ReadOnlyBox";

interface MaterialRowProps {
  title: string;
  requiredAmount: string;
  priceLabel?: string;
  pricePlaceholder?: string;
  totalPrice: string;
}

export function MaterialRow({
                              title,
                              requiredAmount,
                              priceLabel = "قیمت روز",
                              pricePlaceholder = "",
                              totalPrice,
                            }: MaterialRowProps) {
  return (
    <section className="rounded-xl bg-cream/60 py-1.5">
      <h2 className="mb-1.5 text-xs font-bold text-espresso">{title}</h2>
      <div className="grid grid-cols-3 gap-2">
        <ReadOnlyBox label="مقدار مورد نیاز" value={requiredAmount} />
        <InputBox label={priceLabel} placeholder={pricePlaceholder} />
        <ReadOnlyBox label="قیمت کل" value={totalPrice} />
      </div>
    </section>
  );
}