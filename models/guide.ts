import { model, models, Schema, type InferSchemaType, type Model } from "mongoose";

/** Guide articles. Prepared for future content; only `published: true` guides are listed. */
const guideSchema = new Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, trim: true, unique: true, match: /^[a-z0-9]+(?:-[a-z0-9]+)*$/ },
  description: { type: String, required: true, trim: true },
  content: { type: String, required: true },
  author: { type: String, required: true, trim: true },
  publishedAt: { type: Date, required: true },
  updatedAt: { type: Date },
  published: { type: Boolean, default: false, index: true },
});

export type GuideDocument = InferSchemaType<typeof guideSchema>;

/** Reuses the compiled model across hot reloads. */
export const Guide: Model<GuideDocument> =
  (models.Guide as Model<GuideDocument> | undefined) ?? model<GuideDocument>("Guide", guideSchema);
