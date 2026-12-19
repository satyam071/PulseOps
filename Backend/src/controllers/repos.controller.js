const Repo = require("../models/repo.model");
const User = require("../models/user.model");
const jwt = require("jsonwebtoken");

const addRepository = async (req, res) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(400).json({
        message: "No Token Found",
      });
    }

    const decode = jwt.verify(token, process.env.JWT_SECRET);

    if (!token) {
      return res.status(400).json({
        message: "No Token Found/not decoded",
      });
    }

    const repo = req.body;

    const repository = await Repo.create({
      userId: decode.id,

      githubId: repo.id,
      name: repo.name,
      fullName: repo.full_name,
      htmlUrl: repo.html_url,
      cloneUrl: repo.clone_url,
      homepage: repo.homepage,
      description: repo.description,
      defaultBranch: repo.default_branch,
      language: repo.language,
      private: repo.private,
      archived: repo.archived,

      ownerLogin: repo.owner?.login,
      ownerAvatarUrl: repo.owner?.avatar_url,

      githubCreatedAt: repo.created_at,
      githubUpdatedAt: repo.updated_at,
      pushedAt: repo.pushed_at,

      stars: repo.stargazers_count,
      forks: repo.forks_count,
      openIssues: repo.open_issues_count,
    });

    return res.status(201).json({
      message: "Repository added successfully",
      repository,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Repository already exists",
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: error.message,
      });
    }

    return res.status(500).json({
      message: "Failed to add repository",
    });
  }
};

const getRepoFromDB = async (req, res) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(400).json({
        message: "No Token Found",
      });
    }

    const decode = jwt.verify(token, process.env.JWT_SECRET);

    if (!token) {
      return res.status(400).json({
        message: "No Token Found/not decoded",
      });
    }

    // const user = User.findById(decode.id)

    // if(!user){
    //   return res.status(404).json({
    //     message:"Cannot Found User"
    //   })
    // }

    const repos = Repo.findById({ userId: decode.id });

    if (!repos) {
      return res.status(404).json({
        message: "No repos found",
      });
    }

    return res.status(200).json({
      message: "Repositories Fetched Successfully",
      repos,
    });
  } catch (e) {
    return res.status(403).json({
      message: "Forbidden",
    });
  }
};

module.exports = { addRepository, getRepoFromDB };
