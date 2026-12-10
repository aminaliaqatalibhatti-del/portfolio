type DefinitionRow = {
  term: React.ReactNode;
  description: React.ReactNode;
};

export default function DefinitionList({ rows }: { rows: DefinitionRow[] }) {
  return (
    <dl className="rows">
      {rows.map((row, index) => (
        <div key={String(index)}>
          <dt>{row.term}</dt>
          <dd>{row.description}</dd>
        </div>
      ))}
    </dl>
  );
}
