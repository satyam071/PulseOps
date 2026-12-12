const mongoose = require("mongoose");

const repositorySchema = new mongoose.Schema(
  {
    // Owner of this repository in your application
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    githubId: {
      type: Number,
      required: true,
    },

    name: {
      type: String,
      required: true,
    },

    fullName: {
      type: String,
      required: true,
    },

    htmlUrl: {
      type: String,
      required: true,
    },

    cloneUrl: {
      type: String,
      required: true,
    },

    homepage: {
      type: String,
      default: null,
    },

    description: {
      type: String,
      default: null,
    },

    defaultBranch: {
      type: String,
      default: "main",
    },

    language: {
      type: String,
      default: null,
    },

    private: {
      type: Boolean,
      default: false,
    },

    archived: {
      type: Boolean,
      default: false,
    },

    ownerLogin: {
      type: String,
      required: true,
    },

    ownerAvatarUrl: {
      type: String,
      default: null,
    },

    githubCreatedAt: {
      type: Date,
      required: true,
    },

    githubUpdatedAt: {
      type: Date,
      required: true,
    },

    pushedAt: {
      type: Date,
      default: null,
    },

    stars: {
      type: Number,
      default: 0,
    },

    forks: {
      type: Number,
      default: 0,
    },

    openIssues: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate repositories for the same user
repositorySchema.index(
  { userId: 1, githubId: 1 },
  { unique: true }
);

const repositoryModel = mongoose.model("Repository", repositorySchema);

module.exports = repositoryModel