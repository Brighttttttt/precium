interface ReadOnlyBoxProps {
  label: string;
  value: string;
  highlight?: boolean;
}

export function ReadOnlyBox({
                              label,
                              value,
                              highlight = false,
                            }: ReadOnlyBoxProps) {
  return (
    <div className="flex flex-col gap-1 min-w-0">
      <span className="text-[11px] font-semibold text-espresso/85 truncate pr-0.5">
        {label}
      </span>
      <div
        dir="ltr"
        className={`h-10 w-full rounded-lg border-cream-mid px-2 flex items-center justify-center text-sm tabular-nums ${
          highlight
            ? "border-espresso bg-cream-dark font-bold text-espresso"
            : "border-espresso/40 bg-cream-dark/70 font-semibold text-espresso/90"
        }`}
      >
        {value}
      </div>
    </div>
  );
}