import { useState } from "react";
import { Upload } from "lucide-react";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext.js";
import Button from "../components/ui/Button.js";
import Input from "../components/ui/Input.js";
import Select from "../components/ui/Select.js";
import { Loading, Empty, ErrorView } from "../components/ui/StateViews.js";
import DocumentTable from "../features/documents/DocumentTable.js";
import UploadDialog from "../features/documents/UploadDialog.js";
import VersionHistory from "../features/documents/VersionHistory.js";
import ShareDialog from "../features/sharing/ShareDialog.js";
import useDocuments from "../features/documents/useDocuments.js";
import { uploadVersion, deleteDocument } from "../features/documents/documents.api.js";
import { getErrorMessage } from "../lib/apiError.js";
import { DocumentSummary } from "../types/document.js";

const typeOptions = [
  { label: "All types", value: "" },
  { label: "PDF", value: "pdf" },
  { label: "CSV", value: "csv" },
  { label: "TXT", value: "txt" },
];

const DocumentsPage = () => {
  const { user } = useAuth();
  const { documents, loading, error, search, setSearch, type, setType, refresh } =
    useDocuments();
  const [uploadOpen, setUploadOpen] = useState(false);
  const [versionTarget, setVersionTarget] = useState<DocumentSummary | null>(null);
  const [shareTarget, setShareTarget] = useState<DocumentSummary | null>(null);

  const handleDelete = async (document: DocumentSummary) => {
    try {
      await deleteDocument(document.id);
      toast.success("Moved to trash");
      refresh();
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  const handleUploadVersion = async (document: DocumentSummary, file: File) => {
    try {
      const formData = new FormData();
      formData.append("file", file);
      await uploadVersion(document.id, formData);
      toast.success("New version uploaded");
      refresh();
    } catch (err) {
      toast.error(getErrorMessage(err, "Upload failed"));
    }
  };

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-medium text-slate-900">Documents</h1>
          <p className="mt-0.5 text-sm text-slate-500">
            {documents.length} {documents.length === 1 ? "document" : "documents"}
          </p>
        </div>
        {user?.role !== "viewer" && (
          <Button onClick={() => setUploadOpen(true)}>
            <Upload size={16} />
            Upload
          </Button>
        )}
      </div>

      <div className="mb-4 flex gap-2.5">
        <Input
          placeholder="Search by filename"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1"
        />
        <Select value={type} onChange={(e) => setType(e.target.value)} options={typeOptions} />
      </div>

      {loading ? (
        <Loading />
      ) : error ? (
        <ErrorView message={error} />
      ) : documents.length === 0 ? (
        <Empty
          title="No documents yet"
          description="Upload a PDF, CSV or TXT file to get started."
        />
      ) : (
        <DocumentTable
          documents={documents}
          onVersions={setVersionTarget}
          onUploadVersion={handleUploadVersion}
          onShare={setShareTarget}
          onDelete={handleDelete}
        />
      )}

      {uploadOpen && (
        <UploadDialog onClose={() => setUploadOpen(false)} onUploaded={refresh} />
      )}
      {versionTarget && (
        <VersionHistory document={versionTarget} onClose={() => setVersionTarget(null)} />
      )}
      {shareTarget && (
        <ShareDialog document={shareTarget} onClose={() => setShareTarget(null)} />
      )}
    </div>
  );
};

export default DocumentsPage;
