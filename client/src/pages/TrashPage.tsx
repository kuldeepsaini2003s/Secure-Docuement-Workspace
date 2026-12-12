import { RotateCcw, Trash2, File } from "lucide-react";
import { toast } from "react-toastify";
import Badge from "../components/ui/Badge.js";
import Button from "../components/ui/Button.js";
import DataTable from "../components/DataTable.js";
import { Loading, Empty, ErrorView } from "../components/ui/StateViews.js";
import useFetch from "../hooks/useFetch.js";
import { listTrash, restoreDocument, purgeDocument } from "../features/trash/trash.api.js";
import { getErrorMessage } from "../lib/apiError.js";
import { formatDate } from "../lib/format.js";
import { TrashedDocument } from "../types/document.js";

const typeTone = { pdf: "danger", csv: "success", txt: "neutral" } as const;

const TrashPage = () => {
  const { data, loading, error, refetch } = useFetch<TrashedDocument[]>(listTrash);
  const documents = data || [];

  const handleRestore = async (id: string) => {
    try {
      await restoreDocument(id);
      toast.success("Document restored");
      refetch();
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  const handlePurge = async (id: string) => {
    try {
      await purgeDocument(id);
      toast.success("Deleted permanently");
      refetch();
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  return (
    <div>
      <div className="mb-4">
        <h1 className="text-lg font-medium text-slate-900">Trash</h1>
        <p className="mt-0.5 text-sm text-slate-500">
          Items are removed permanently after 7 days.
        </p>
      </div>

      {loading ? (
        <Loading />
      ) : error ? (
        <ErrorView message={error} />
      ) : documents.length === 0 ? (
        <Empty title="Trash is empty" description="Deleted documents appear here." />
      ) : (
        <DataTable
          rows={documents}
          rowKey={(row) => row.id}
          templateColumns="2.2fr 0.8fr 1.4fr 1.2fr"
          columns={[
            {
              header: "Name",
              render: (row) => (
                <span className="flex items-center gap-2 text-sm text-slate-900">
                  <File size={16} className="text-slate-400" />
                  {row.filename}
                </span>
              ),
            },
            {
              header: "Type",
              render: (row) => <Badge tone={typeTone[row.type]}>{row.type}</Badge>,
            },
            {
              header: "Deleted by",
              render: (row) => (
                <span className="text-sm text-slate-500">
                  {row.deletedByName} · {formatDate(row.deletedAt)}
                </span>
              ),
            },
            {
              header: "Actions",
              align: "right",
              render: (row) =>
                row.canManage ? (
                  <span className="flex gap-2">
                    <Button size="sm" variant="secondary" onClick={() => handleRestore(row.id)}>
                      <RotateCcw size={14} />
                      Restore
                    </Button>
                    <Button size="sm" variant="danger" onClick={() => handlePurge(row.id)}>
                      <Trash2 size={14} />
                    </Button>
                  </span>
                ) : (
                  <span className="text-xs text-slate-400">No access</span>
                ),
            },
          ]}
        />
      )}
    </div>
  );
};

export default TrashPage;
