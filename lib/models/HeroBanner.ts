import mongoose, { Schema, Document } from "mongoose";

export interface IHeroBanner extends Document {
  title: string;
  subtitle: string;
  imageUrl: string;
  badgeText: string;
  status: string;
  ctaText: string;
  ctaLink: string;
}

const HeroBannerSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    subtitle: { type: String, required: true },
    imageUrl: { type: String, required: true },
    badgeText: { type: String, default: "" },
    status: { type: String, default: "🟢 Active (Visible on Homepage)" },
    ctaText: { type: String, default: "" },
    ctaLink: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.models.HeroBanner ||
  mongoose.model<IHeroBanner>("HeroBanner", HeroBannerSchema);