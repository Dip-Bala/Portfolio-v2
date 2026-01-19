import mongoose, { Schema, models, model } from "mongoose";

const BlogSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
    },

    excerpt: {
      type: String,
      required: true,
      maxlength: 200,
    },

    content: {
      type: String, // Markdown or HTML
      required: true,
    },

    coverImage: {
      type: String, // Cloudinary URL
    },

    tags: {
      type: [String],
      index: true,
    },

    readingTime: {
      type: Number, // in minutes
    },

    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
    },

    publishedAt: {
      type: Date,
    },

    featured: {
      type: Boolean,
      default: false,
    },

    seo: {
      title: String,
      description: String,
      keywords: [String],
    },
  },
  { timestamps: true }
);

export const Blog =
  models.Blog || model("Blog", BlogSchema);
