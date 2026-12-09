import React from "react";

export default function InfoCard({ icon, title, children, button }) {
  return (
    <div className="flex flex-col gap-3 rounded-xl bg-white p-7 shadow-[0_2px_0_var(--color-line)]">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sand text-saffron">
        {icon}
      </div>
      <h2 className="font-display text-2xl font-semibold">{title}</h2>
      <div className="leading-relaxed text-ink-soft">{children}</div>
      {button && <div className="mt-auto pt-2">{button}</div>}
    </div>
  );
}
