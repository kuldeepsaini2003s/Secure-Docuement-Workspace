import { Download, History, Share2, Trash2, FilePlus, File } from "lucide-react";
import Badge from "../../components/ui/Badge.js";
import UploadButton from "../../components/UploadButton.js";
import { formatDate } from "../../lib/format.js";
import { downloadUrl } from "./documents.api.js";
import { DocumentSummary } from "../../types/document.js";

interface DocumentTableProps {
  documents: DocumentSummary[];
  onVersions: (document: DocumentSummary) => void;
  onUploadVersion: (document: DocumentSummary, file: File) => void;
  onShare: (document: DocumentSummary) => void;
  onDelete: (document: DocumentSummary) => void;
}

const typeTone = {
  pdf: "danger",
  csv: "success",
  txt: "neutral",
} as const;

const DocumentTable = ({
  documents,
  onVersions,
  onUploadVersion,
  onShare,
  onDelete,
}: DocumentTableProps) => {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="grid grid-cols-[2.6fr_1fr_0.8fr_1.1fr_1.3fr] border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-medium text-slate-500">
        <span>Name</span>
        <span>Owner</span>
        <span>Type</span>
        <span>Updated</span>
        <span className="text-right">Actions</span>
      </div>
      {documents.map((document) => (
        <div
          key={document.id}
          className="grid grid-cols-[2.6fr_1fr_0.8fr_1.1fr_1.3fr] items-center border-b border-slate-100 px-4 py-3 last:border-b-0"
        >
          <span className="flex items-center gap-2 text-sm text-slate-900">
            <File size={16} className="text-slate-400" />
            {document.filename}
          </span>
          <span className="text-sm text-slate-500">{document.ownerName}</span>
          <span>
            <Badge tone={typeTone[document.type]}>{document.type}</Badge>
          </span>
          <span className="text-sm text-slate-500">
            {formatDate(document.updatedAt)}
          </span>
          <span className="flex justify-end gap-3 text-slate-400">
            {document.canDownload && (
              <a
                href={downloadUrl(document.id)}
                className="hover:text-slate-700"
                title="Download"
              >
                <Download size={16} />
              </a>
            )}
            {document.canEdit && (
              <UploadButton
                onFile={(file) => onUploadVersion(document, file)}
                className="hover:text-slate-700"
                title="Upload new version"
              >
                <FilePlus size={16} />
              </UploadButton>
            )}
            <button
              onClick={() => onVersions(document)}
              className="hover:text-slate-700"
              title="Version history"
            >
              <History size={16} />
            </button>
            {document.canShare && (
              <button
                onClick={() => onShare(document)}
                className="hover:text-slate-700"
                title="Share"
              >
                <Share2 size={16} />
              </button>
            )}
            {document.canDelete && (
              <button
                onClick={() => onDelete(document)}
                className="hover:text-red-600"
                title="Delete"
              >
                <Trash2 size={16} />
              </button>
            )}
          </span>
        </div>
      ))}
    </div>
  );
};

export default DocumentTable;
