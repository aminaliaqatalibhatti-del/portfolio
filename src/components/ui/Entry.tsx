export default function Entry({
  title,
  period,
  children,
}: {
  title: React.ReactNode;
  period?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <article className="entry">
      <header>
        <h3>{title}</h3>
        {period && <span>{period}</span>}
      </header>
      {children}
    </article>
  );
}
