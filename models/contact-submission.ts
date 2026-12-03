import { model, models, Schema, type InferSchemaType, type Model } from "mongoose";

const contactSubmissionSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
    subject: { type: String, required: true, trim: true, maxlength: 150 },
    message: { type: String, required: true, trim: true, maxlength: 5000 },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

export type ContactSubmissionDocument = InferSchemaType<typeof contactSubmissionSchema>;

/** Reuses the compiled model across hot reloads. */
export const ContactSubmission: Model<ContactSubmissionDocument> =
  (models.ContactSubmission as Model<ContactSubmissionDocument> | undefined) ??
  model<ContactSubmissionDocument>("ContactSubmission", contactSubmissionSchema);
