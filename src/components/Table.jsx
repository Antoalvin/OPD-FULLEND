export default function Table({ columns, data }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200/80 overflow-hidden">
      <table className="min-w-full divide-y divide-slate-200/80">
        <thead className="bg-slate-50/80">
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-slate-200/80">
          {data.map((row, i) => (
            <tr
              key={row.id || i}
              className="hover:bg-slate-50/60 transition-colors duration-150"
            >
              {columns.map((col) => (
                <td key={col.key} className="px-6 py-4 text-sm font-medium text-slate-700">
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
