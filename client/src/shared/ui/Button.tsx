import { buttonClassName, type ButtonLookProps } from "./buttonStyles";

import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, ButtonLookProps {
  isLoading?: boolean;
}

export function Button({ variant, size, isFullWidth, isLoading = false, className, disabled, children, type = "button", ...rest }: ButtonProps) {
  return (
    <button
      {...rest}
      type={type}
      className={buttonClassName({ variant, size, isFullWidth }, className)}
      disabled={disabled === true || isLoading}
      aria-busy={isLoading}
    >
      {children}
    </button>
  );
}
