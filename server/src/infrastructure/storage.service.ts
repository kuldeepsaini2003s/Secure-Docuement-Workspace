import { randomUUID, createHash } from "crypto";
import { createReadStream } from "fs";
import { mkdir, writeFile, rename, unlink } from "fs/promises";
import path from "path";
import { env } from "../config/env.js";

const filesDir = path.join(env.storageDir, "files");

const ensureDir = async () => {
  await mkdir(filesDir, { recursive: true });
};

const generateStorageKey = () => randomUUID();

const hashBuffer = (buffer: Buffer) => {
  return createHash("sha256").update(buffer).digest("hex");
};

const saveFile = async (buffer: Buffer): Promise<{ storageKey: string; checksum: string }> => {
  await ensureDir();
  const storageKey = generateStorageKey();
  const finalPath = path.join(filesDir, storageKey);
  const tempPath = `${finalPath}.${Date.now()}.tmp`;

  await writeFile(tempPath, buffer);
  await rename(tempPath, finalPath);

  return { storageKey, checksum: hashBuffer(buffer) };
};

const openFile = (storageKey: string) => {
  return createReadStream(path.join(filesDir, storageKey));
};

const removeFile = async (storageKey: string): Promise<void> => {
  try {
    await unlink(path.join(filesDir, storageKey));
  } catch (error) {
    console.log("Error while removing file", error);
  }
};

export { generateStorageKey, saveFile, openFile, removeFile };
