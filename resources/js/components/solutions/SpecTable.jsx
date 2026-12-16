/**
 * Engineering spec table in the EXA card style. On small screens each row
 * collapses into a labelled card.
 *
 * columns: [{ key, label }]  — the first column is the row heading.
 */
export default function SpecTable({ columns, rows, caption }) {
  const [head, ...rest] = columns;

  return (
    <div className="overflow-hidden rounded-[2rem] border border-gray-200 bg-white shadow-sm">
      {/* Desktop table */}
      <table className="hidden w-full border-collapse text-left md:table">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr className="bg-dark-bg">
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className="px-7 py-5 text-xs font-bold uppercase tracking-[0.16em] text-primary"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={`${row[head.key]}-${i}`}
              className={`transition-colors hover:bg-primary/10 ${i % 2 ? "bg-light-bg" : "bg-white"}`}
            >
              <th scope="row" className="px-7 py-5 font-display text-base font-bold text-dark-bg">
                {row[head.key]}
              </th>
              {rest.map((col) => (
                <td key={col.key} className="px-7 py-5 text-sm text-gray-600">
                  {row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Mobile cards */}
      <ul className="divide-y divide-gray-200 md:hidden">
        {rows.map((row, i) => (
          <li key={`${row[head.key]}-${i}`} className="p-6">
            <h3 className="mb-4 font-display text-lg font-bold text-dark-bg">{row[head.key]}</h3>
            <dl className="space-y-2.5">
              {rest.map((col) => (
                <div key={col.key} className="flex items-baseline justify-between gap-4">
                  <dt className="shrink-0 text-xs font-bold uppercase tracking-wide text-text-muted">
                    {col.label}
                  </dt>
                  <dd className="text-right text-sm text-gray-700">{row[col.key]}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </div>
  );
}
