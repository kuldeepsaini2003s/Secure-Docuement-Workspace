import mongoose, { Schema } from "mongoose";

const shareSchema = new Schema(
  {
    document: {
      type: Schema.Types.ObjectId,
      ref: "Document",
      required: true,
    },
    principal: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    level: {
      type: String,
      enum: ["view", "edit"],
      required: true,
    },
    grantedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

shareSchema.index({ document: 1, principal: 1 }, { unique: true });
shareSchema.index({ principal: 1 });

export const Share = mongoose.model("Share", shareSchema);
