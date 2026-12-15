import type { InputHTMLAttributes } from "react";

interface InputBoxProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export function InputBox({
                           label,
                           className = "",
                           inputMode = "numeric",
                           ...props
                         }: InputBoxProps) {
  return (
    <div className="flex flex-col gap-1 min-w-0">
      <label className="text-[11px] font-semibold text-espresso/85 truncate pr-0.5">
        {label}
      </label>
      <input
        inputMode={inputMode}
        dir="ltr"
        className={`h-10 w-full rounded-lg border border-espresso bg-cream-light px-2 text-center text-sm font-medium text-espresso placeholder:text-espresso/40 focus:outline-none focus:ring-2 focus:ring-espresso/30 ${className}`}
        {...props}
      />
    </div>
  );
}