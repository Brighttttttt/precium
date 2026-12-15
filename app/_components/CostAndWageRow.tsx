import { InputBox } from "@/components/ui/InputBox";
import { ReadOnlyBox } from "@/components/ui/ReadOnlyBox";

export function CostAndWageRow() {
  return (
    <section className="grid grid-cols-2 gap-2.5 pt-5 border-t border-espresso/25">
      <ReadOnlyBox
        label="قیمت کل مواد اولیه"
        value="100,000"
        highlight
      />
      <InputBox label="اجرت" placeholder="50,000" />
    </section>
  );
}