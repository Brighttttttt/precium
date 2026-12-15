export function FinalPriceBar() {
  return (
    <div className="fixed bottom-0 inset-x-0 z-50 border-t border-espresso bg-espresso text-cream shadow-[0_-4px_12px_rgba(67,41,31,0.18)]">
      <div className="mx-auto flex max-w-md items-center justify-between px-4 py-3.5">
        <span className="text-sm font-semibold">قیمت نهایی محصول</span>
        <div className="flex items-baseline gap-1.5">
          <span dir="ltr" className="text-xl font-bold tabular-nums">
            150,000
          </span>
          <span className="text-xs opacity-85">تومان</span>
        </div>
      </div>
    </div>
  );
}