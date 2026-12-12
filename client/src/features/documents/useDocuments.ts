import { useEffect, useState } from "react";
import { listDocuments } from "./documents.api.js";
import { DocumentSummary } from "../../types/document.js";

const useDocuments = () => {
  const [documents, setDocuments] = useState<DocumentSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");

  const refresh = async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await listDocuments({ search, type: type || undefined });
      setDocuments(data?.data || []);
    } catch (err) {
      setError("Could not load documents. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(refresh, 300);
    return () => clearTimeout(timer);
  }, [search, type]);

  return { documents, loading, error, search, setSearch, type, setType, refresh };
};

export default useDocuments;
