const repositoryModel = require("../models/repo.model");

const addRepository = async (req, res) => {
  try {
    const repo = req.body;

    const repository = await repositoryModel.create({
      userId: req.user.id,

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

// const getRepoFromDB = async (req,res)=>{
//   try{

//   }catch(e){
    

//   }
// }

module.exports = { addRepository };