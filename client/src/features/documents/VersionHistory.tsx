import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { toast } from "react-toastify";
import Modal from "../../components/ui/Modal.js";
import Badge from "../../components/ui/Badge.js";
import { Loading, Empty } from "../../components/ui/StateViews.js";
import { listVersions, downloadUrl } from "./documents.api.js";
import { formatSize, formatDate } from "../../lib/format.js";
import { DocumentSummary, VersionInfo } from "../../types/document.js";

interface VersionHistoryProps {
  document: DocumentSummary;
  onClose: () => void;
}

const VersionHistory = ({ document, onClose }: VersionHistoryProps) => {
  const [versions, setVersions] = useState<VersionInfo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const { data } = await listVersions(document.id);
        setVersions(data?.data || []);
      } catch (err) {
        toast.error("Could not load versions");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [document.id]);

  return (
    <Modal
      open
      size="lg"
      title={`Versions of "${document.filename}"`}
      onClose={onClose}
    >
      {loading ? (
        <Loading />
      ) : versions.length === 0 ? (
        <Empty title="No versions" />
      ) : (
        <div className="overflow-hidden rounded-xl border border-slate-200">
          {versions.map((version) => (
            <div
              key={version.id}
              className="flex items-center justify-between border-b border-slate-100 px-4 py-3 last:border-b-0"
            >
              <span className="flex items-center gap-2 text-sm text-slate-900">
                Version {version.versionNumber}
                {version.isCurrent && <Badge tone="success">Current</Badge>}
              </span>
              <span className="flex items-center gap-4">
                <span className="text-sm text-slate-500">
                  {version.uploadedByName} · {formatSize(version.size)} ·{" "}
                  {formatDate(version.uploadedAt)}
                </span>
                {document.canDownload && (
                  <a
                    href={downloadUrl(document.id, version.id)}
                    className="text-slate-400 hover:text-slate-700"
                    title="Download this version"
                  >
                    <Download size={16} />
                  </a>
                )}
              </span>
            </div>
          ))}
        </div>
      )}
    </Modal>
  );
};

export default VersionHistory;
