export default function PageHeader({ eyebrow, title, children }) {
  return (
    <section className="border-b border-line bg-sand">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-14 sm:px-6 lg:px-8">
        {eyebrow && (
          <p className="text-lg font-semibold text-saffron" lang="mr">
            {eyebrow}
          </p>
        )}
        <h1 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">
          {title}
        </h1>
        {children && (
          <p className="max-w-2xl text-lg leading-relaxed text-ink-soft">
            {children}
          </p>
        )}
      </div>
    </section>
  );
}
