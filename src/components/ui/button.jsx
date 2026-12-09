import React from "react";
import classNames from "classnames";

export const buttonVariants = {
  primary: "bg-saffron text-white hover:bg-saffron-dark",
  secondary: "bg-ink text-paper hover:bg-ink-soft",
  outline: "bg-paper text-ink border border-ink hover:bg-ink hover:text-paper",
  light: "bg-paper text-ink hover:bg-white",
};

export const buttonSizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
};

export function buttonClasses({ variant = "primary", size = "md", className } = {}) {
  return classNames(
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold leading-none transition-colors duration-200 cursor-pointer",
    buttonVariants[variant],
    buttonSizes[size],
    className
  );
}

function Button({
  children,
  onClick,
  type = "button",
  variant = "primary",
  size = "md",
  className = "",
  ...props
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={buttonClasses({ variant, size, className })}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
