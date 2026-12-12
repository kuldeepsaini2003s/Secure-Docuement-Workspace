import { useState, useRef } from "react";
import { UploadCloud, File as FileIcon, X } from "lucide-react";
import { toast } from "react-toastify";
import Modal from "../../components/ui/Modal.js";
import Button from "../../components/ui/Button.js";
import { uploadDocument } from "./documents.api.js";
import { formatSize } from "../../lib/format.js";

interface UploadDialogProps {
  onClose: () => void;
  onUploaded: () => void;
}

const ACCEPTED = [".pdf", ".csv", ".txt"];
const MAX_BYTES = 5 * 1024 * 1024;

const UploadDialog = ({ onClose, onUploaded }: UploadDialogProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const pick = (selected: File | null) => {
    setError("");
    if (!selected) return;
    const ext = selected.name.slice(selected.name.lastIndexOf(".")).toLowerCase();
    if (!ACCEPTED.includes(ext)) {
      setError("Only PDF, CSV and TXT files are allowed");
      return;
    }
    if (selected.size > MAX_BYTES) {
      setError("File must be 5 MB or smaller");
      return;
    }
    setFile(selected);
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      await uploadDocument(formData);
      toast.success("Document uploaded");
      onUploaded();
      handleClose();
    } catch (err) {
      toast.error("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setFile(null);
    setError("");
    onClose();
  };

  return (
    <Modal open title="Upload document" onClose={handleClose}>
      <div className="flex flex-col gap-4">
        {!file ? (
          <button
            onClick={() => inputRef.current?.click()}
            className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center hover:border-slate-400"
          >
            <UploadCloud size={24} className="text-slate-400" />
            <span className="text-sm font-medium text-slate-700">
              Choose a file
            </span>
            <span className="text-xs text-slate-500">
              PDF, CSV or TXT up to 5 MB
            </span>
          </button>
        ) : (
          <div className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2.5">
            <span className="flex items-center gap-2 text-sm text-slate-900">
              <FileIcon size={16} className="text-slate-400" />
              {file.name}
              <span className="text-xs text-slate-500">
                {formatSize(file.size)}
              </span>
            </span>
            <button
              onClick={() => setFile(null)}
              className="text-slate-400 hover:text-slate-600"
            >
              <X size={16} />
            </button>
          </div>
        )}

        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED.join(",")}
          className="hidden"
          onChange={(e) => pick(e.target.files?.[0] || null)}
        />

        {error && <p className="text-xs text-red-600">{error}</p>}

        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button onClick={handleUpload} disabled={!file || loading}>
            {loading ? "Uploading..." : "Upload"}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default UploadDialog;
