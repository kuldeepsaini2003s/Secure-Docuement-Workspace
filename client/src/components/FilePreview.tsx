interface FilePreviewProps {
  type: string;
  src: string;
  text: string;
  height?: string;
}

const FilePreview = ({ type, src, text, height = "70vh" }: FilePreviewProps) => {
  if (type === "pdf") {
    return (
      <iframe
        src={src}
        title="Document preview"
        className="w-full rounded-lg border border-slate-200"
        style={{ height }}
      />
    );
  }

  if (type === "csv") {
    const rows = text
      .trim()
      .split("\n")
      .map((line) => line.split(","));
    return (
      <div
        className="overflow-auto rounded-lg border border-slate-200"
        style={{ maxHeight: height }}
      >
        <table className="w-full text-sm">
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className={i === 0 ? "bg-slate-50 font-medium" : ""}>
                {row.map((cell, j) => (
                  <td
                    key={j}
                    className="border-b border-slate-100 px-3 py-1.5 text-slate-700"
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <pre
      className="overflow-auto whitespace-pre-wrap rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700"
      style={{ maxHeight: height }}
    >
      {text}
    </pre>
  );
};

export default FilePreview;
