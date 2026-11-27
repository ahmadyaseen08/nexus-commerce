import { Fragment } from 'react';
import './DataTable.css';

// columns: [{ key, label, align?, render?(row) }]. Optional expandable detail row.
export default function DataTable({ columns, rows, rowKey, emptyMessage = 'Nothing to show yet.', expandedKey = null, renderExpanded }) {
  if (rows.length === 0) return <p className="table-empty">{emptyMessage}</p>;

  const alignClass = (c) => (c.align === 'right' ? 'is-right' : undefined);

  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.key} scope="col" className={alignClass(c)}>{c.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const key = row[rowKey];
            const open = expandedKey === key;
            return (
              <Fragment key={key}>
                <tr className={open ? 'is-expanded' : undefined}>
                  {columns.map((c) => (
                    <td key={c.key} className={alignClass(c)}>{c.render ? c.render(row) : row[c.key]}</td>
                  ))}
                </tr>
                {open && renderExpanded && (
                  <tr className="data-table__expanded">
                    <td colSpan={columns.length}>{renderExpanded(row)}</td>
                  </tr>
                )}
              </Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
