import type { SelectHTMLAttributes } from "react";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectBoxProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: SelectOption[];
}

export function SelectBox({
                            label,
                            options,
                            className = "",
                            ...props
                          }: SelectBoxProps) {
  return (
    <div className="flex flex-col gap-1 min-w-0">
      <label className="text-[11px] font-semibold text-espresso/85 truncate pr-0.5">
        {label}
      </label>
      <select
        className={`h-10 w-full rounded-lg border border-espresso bg-cream-light px-2 text-center text-sm font-medium text-espresso focus:outline-none focus:ring-2 focus:ring-espresso/30 ${className}`}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}