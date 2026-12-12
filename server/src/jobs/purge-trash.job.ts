import { connectDB, disconnectDB } from "../config/db.js";
import { env } from "../config/env.js";
import { Document } from "../modules/documents/document.model.js";
import { Share } from "../modules/sharing/share.model.js";
import { ShareLink } from "../modules/share-links/link.model.js";
import { removeFile } from "../infrastructure/storage.service.js";

const purgeExpiredTrash = async () => {
  const cutoff = new Date(
    Date.now() - env.trashRetentionDays * 24 * 60 * 60 * 1000
  );

  const documents = await Document.find({ deletedAt: { $lte: cutoff } });

  for (const document of documents) {
    for (const version of document.versions) {
      await removeFile(version.storageKey);
    }
    await Share.deleteMany({ document: document._id });
    await ShareLink.deleteMany({ document: document._id });
    await Document.deleteOne({ _id: document._id });
  }

  return documents.length;
};

const run = async () => {
  await connectDB();
  const count = await purgeExpiredTrash();
  console.log(`Purged ${count} expired documents`);
  await disconnectDB();
};

const isMain = process.argv[1]?.endsWith("purge-trash.job.ts") ||
  process.argv[1]?.endsWith("purge-trash.job.js");

if (isMain) {
  run().catch((error) => {
    console.log("Error while purging trash", error);
    process.exit(1);
  });
}

export { purgeExpiredTrash };
