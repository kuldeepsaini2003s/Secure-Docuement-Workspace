import { useEffect, useState } from "react";
import { Trash2, Link2, Copy, Clock } from "lucide-react";
import { toast } from "react-toastify";
import Modal from "../../components/ui/Modal.js";
import Button from "../../components/ui/Button.js";
import Input from "../../components/ui/Input.js";
import Badge from "../../components/ui/Badge.js";
import { listShares, grantShare, revokeShare } from "./sharing.api.js";
import {
  listLinks,
  createLink,
  revokeLink,
} from "../share-links/links.api.js";
import { formatDate } from "../../lib/format.js";
import { copyToClipboard } from "../../lib/clipboard.js";
import { DocumentSummary } from "../../types/document.js";
import { ShareInfo, ShareLinkInfo } from "../../types/share.js";

interface ShareDialogProps {
  document: DocumentSummary;
  onClose: () => void;
}

const durations = [
  { label: "15 minutes", value: 15 },
  { label: "1 hour", value: 60 },
  { label: "24 hours", value: 1440 },
];

const ShareDialog = ({ document, onClose }: ShareDialogProps) => {
  const [shares, setShares] = useState<ShareInfo[]>([]);
  const [links, setLinks] = useState<ShareLinkInfo[]>([]);
  const [email, setEmail] = useState("");
  const [level, setLevel] = useState<"view" | "edit">("view");
  const [duration, setDuration] = useState(60);


  const refresh = async () => {
    try {
      const [sharesRes, linksRes] = await Promise.all([
        listShares(document.id),
        listLinks(document.id),
      ]);
      setShares(sharesRes.data?.data || []);
      setLinks(linksRes.data?.data || []);
    } catch (err) {
      toast.error("Could not load sharing details");
    }
  };

  useEffect(() => {
    refresh();
  }, [document.id]);

  const handleGrant = async () => {
    if (!document || !email) return;
    try {
      await grantShare(document.id, { principalId: email, level });
      setEmail("");
      toast.success("Access granted");
      refresh();
    } catch (err) {
      toast.error("Could not grant access");
    }
  };

  const handleRevoke = async (shareId: string) => {
    try {
      await revokeShare(document.id, shareId);
      refresh();
    } catch (err) {
      toast.error("Could not revoke access");
    }
  };

  const handleCreateLink = async () => {
    try {
      await createLink(document.id, duration);
      toast.success("Link created");
      refresh();
    } catch (err) {
      toast.error("Could not create link");
    }
  };

  const handleRevokeLink = async (token: string) => {
    try {
      await revokeLink(token);
      refresh();
    } catch (err) {
      toast.error("Could not revoke link");
    }
  };

  const copy = async (url: string) => {
    const ok = await copyToClipboard(url);
    if (ok) {
      toast.success("Link copied");
    } else {
      toast.error("Could not copy. Copy it manually.");
    }
  };

  return (
    <Modal
      open
      size="lg"
      title={`Share "${document.filename}"`}
      onClose={onClose}
    >
      <div className="flex flex-col gap-6">
        <div>
          <p className="mb-2 text-sm font-medium text-slate-700">People</p>
          <div className="flex gap-2">
            <Input
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1"
            />
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value as "view" | "edit")}
              className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-slate-400"
            >
              <option value="view">Can view</option>
              <option value="edit">Can edit</option>
            </select>
            <Button onClick={handleGrant} disabled={!email}>
              Add
            </Button>
          </div>

          <div className="mt-3 flex flex-col gap-1.5">
            {shares.length === 0 && (
              <p className="text-sm text-slate-500">No one else has access yet.</p>
            )}
            {shares.map((share) => (
              <div
                key={share.id}
                className="flex items-center justify-between rounded-lg border border-slate-100 px-3 py-2"
              >
                <span className="text-sm text-slate-900">
                  {share.principalName}
                </span>
                <span className="flex items-center gap-3">
                  <Badge tone={share.level === "edit" ? "success" : "neutral"}>
                    {share.level === "edit" ? "Can edit" : "Can view"}
                  </Badge>
                  <button
                    onClick={() => handleRevoke(share.id)}
                    className="text-slate-400 hover:text-red-600"
                  >
                    <Trash2 size={15} />
                  </button>
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-100 pt-5">
          <p className="mb-2 text-sm font-medium text-slate-700">
            Temporary view-only link
          </p>
          <div className="flex gap-2">
            <select
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
              className="h-10 flex-1 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-slate-400"
            >
              {durations.map((option) => (
                <option key={option.value} value={option.value}>
                  Expires in {option.label}
                </option>
              ))}
            </select>
            <Button variant="secondary" onClick={handleCreateLink}>
              <Link2 size={16} />
              Create link
            </Button>
          </div>

          <div className="mt-3 flex flex-col gap-1.5">
            {links.length === 0 && (
              <p className="text-sm text-slate-500">No active links.</p>
            )}
            {links.map((link) => (
              <div
                key={link.token}
                className="flex items-center justify-between rounded-lg border border-slate-100 px-3 py-2"
              >
                <span className="flex min-w-0 flex-col">
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="truncate text-sm text-slate-700 hover:underline"
                  >
                    {link.url}
                  </a>
                  <span className="flex items-center gap-1 text-xs text-slate-400">
                    <Clock size={12} />
                    Expires {formatDate(link.expiresAt)}
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-3 pl-3">
                  <button
                    onClick={() => copy(link.url)}
                    className="text-slate-400 hover:text-slate-700"
                    title="Copy link"
                  >
                    <Copy size={15} />
                  </button>
                  <button
                    onClick={() => handleRevokeLink(link.token)}
                    className="text-slate-400 hover:text-red-600"
                  >
                    <Trash2 size={15} />
                  </button>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default ShareDialog;
