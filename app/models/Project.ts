import mongoose, { Schema, models, model } from "mongoose";

const ProjectSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
    },

    description: {
      type: String,
      required: true,
    },

    techStack: {
      type: [String],
      required: true,
    },

    startDate: {
      type: Date,
      required: true,
    },

    endDate: {
      type: Date,
      default: null, // null = Present
    },

    isOngoing: {
      type: Boolean,
      default: false,
    },

    links: {
      github: {
        type: String,
      },
      live: {
        type: String,
      },
    },

    preview: {
      type: String, // Cloudinary URL
      required: true,
    },

    type: {
      type: String,
      enum: ["project", "experiment", "freelance", "open-source"],
      required: true,
    },

    featured: {
      type: Boolean,
      default: false,
    },

    order: {
      type: Number,
      default: 0,
    },

    isPublished: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export const Project =
  models.Project || model("Project", ProjectSchema);
