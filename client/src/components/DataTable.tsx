import { ReactNode } from "react";

interface Column<T> {
  header: string;
  align?: "left" | "right";
  render: (row: T) => ReactNode;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  templateColumns: string;
}

const DataTable = <T,>({ columns, rows, rowKey, templateColumns }: DataTableProps<T>) => {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div
        className="grid border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-medium text-slate-500"
        style={{ gridTemplateColumns: templateColumns }}
      >
        {columns.map((column, i) => (
          <span key={i} className={column.align === "right" ? "text-right" : ""}>
            {column.header}
          </span>
        ))}
      </div>
      {rows.map((row) => (
        <div
          key={rowKey(row)}
          className="grid items-center border-b border-slate-100 px-4 py-3 last:border-b-0"
          style={{ gridTemplateColumns: templateColumns }}
        >
          {columns.map((column, i) => (
            <span
              key={i}
              className={column.align === "right" ? "flex justify-end" : ""}
            >
              {column.render(row)}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
};

export default DataTable;
