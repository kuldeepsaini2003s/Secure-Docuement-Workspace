import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Clock, FileText } from "lucide-react";
import { api } from "../lib/api.js";
import { resolveLink } from "../features/share-links/links.api.js";
import FilePreview from "../components/FilePreview.js";
import { formatDate } from "../lib/format.js";

interface SharedDocument {
  filename: string;
  type: string;
  expiresAt: string;
  downloadUrl: string;
}

const SharePage = () => {
  const { token } = useParams();
  const [document, setDocument] = useState<SharedDocument | null>(null);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await resolveLink(token as string);
        const doc: SharedDocument = data?.data;
        setDocument(doc);
        if (doc.type !== "pdf") {
          const res = await api.get(doc.downloadUrl, { responseType: "text" });
          setText(res.data);
        }
      } catch (err) {
        setExpired(true);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [token]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-slate-500">
        Loading...
      </div>
    );
  }

  if (expired || !document) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-8 text-center">
          <Clock size={28} className="mx-auto text-slate-400" />
          <h1 className="mt-3 text-base font-medium text-slate-900">Link expired</h1>
          <p className="mt-1 text-sm text-slate-500">
            This link is no longer active. Ask the owner to share a new one.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-4xl px-4 py-8">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText size={20} className="text-slate-400" />
            <div>
              <h1 className="text-base font-medium text-slate-900">
                {document.filename}
              </h1>
              <p className="text-sm text-slate-500">View-only shared document</p>
            </div>
          </div>
          <span className="flex items-center gap-1.5 text-sm text-slate-500">
            <Clock size={14} className="text-slate-400" />
            Expires {formatDate(document.expiresAt)}
          </span>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-2">
          <FilePreview
            type={document.type}
            src={document.downloadUrl}
            text={text}
            height="80vh"
          />
        </div>
      </div>
    </div>
  );
};

export default SharePage;
