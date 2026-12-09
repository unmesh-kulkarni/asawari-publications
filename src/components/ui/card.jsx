import React from "react";
import classNames from "classnames";

function Card({ className, ...props }) {
  return (
    <div
      className={classNames(
        "rounded-xl bg-white text-ink shadow-[0_2px_0_var(--color-line)]",
        className
      )}
      {...props}
    />
  );
}

function CardHeader({ className, ...props }) {
  return (
    <div
      className={classNames("flex flex-col space-y-1.5 p-6", className)}
      {...props}
    />
  );
}

function CardTitle({ className, ...props }) {
  return (
    <div
      className={classNames(
        "font-display text-2xl font-semibold leading-tight",
        className
      )}
      {...props}
    />
  );
}

function CardDescription({ className, ...props }) {
  return (
    <div className={classNames("text-sm text-muted", className)} {...props} />
  );
}

function CardContent({ className, ...props }) {
  return <div className={classNames("p-6 pt-0", className)} {...props} />;
}

function CardFooter({ className, ...props }) {
  return (
    <div
      className={classNames("flex items-center p-6 pt-0", className)}
      {...props}
    />
  );
}

export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
};
