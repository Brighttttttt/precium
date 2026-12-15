import { InputBox } from "@/components/ui/InputBox";

export function ExtrasRow() {
  return (
    <section className="grid grid-cols-2 gap-2.5">
      <InputBox label="یراق آلات" placeholder="2,000" />
      <InputBox label="فیبر" placeholder="7,000" />
    </section>
  );
}