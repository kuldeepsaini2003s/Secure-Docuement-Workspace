import mongoose, { Schema } from "mongoose";

const versionSchema = new Schema(
  {
    versionNumber: {
      type: Number,
      required: true,
    },
    size: {
      type: Number,
      required: true,
    },
    storageKey: {
      type: String,
      required: true,
    },
    checksum: {
      type: String,
    },
    uploadedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    uploadedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: true }
);

const documentSchema = new Schema(
  {
    filename: {
      type: String,
      required: true,
      trim: true,
    },
    owner: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    type: {
      type: String,
      enum: ["pdf", "csv", "txt"],
      required: true,
    },
    versions: [versionSchema],
    currentVersion: {
      type: Schema.Types.ObjectId,
    },
    deletedAt: {
      type: Date,
      default: null,
    },
    deletedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  { timestamps: true }
);

documentSchema.index({ owner: 1 });
documentSchema.index({ deletedAt: 1 });
documentSchema.index({ filename: "text" });

export const Document = mongoose.model("Document", documentSchema);
