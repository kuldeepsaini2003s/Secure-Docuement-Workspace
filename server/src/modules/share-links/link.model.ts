import mongoose, { Schema } from "mongoose";

const linkSchema = new Schema(
  {
    token: {
      type: String,
      required: true,
      unique: true,
    },
    document: {
      type: Schema.Types.ObjectId,
      ref: "Document",
      required: true,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    expiresAt: {
      type: Date,
      required: true,
    },
    revokedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

linkSchema.index({ document: 1 });

export const ShareLink = mongoose.model("ShareLink", linkSchema);
