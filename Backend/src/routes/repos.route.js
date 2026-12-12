const express = require("express")

const authMiddleware = require("../middleware/auth.middleware")
const repoController = require("../controllers/repos.controller")


const router = express.Router();

router.post("/repos",authMiddleware.authToken,repoController.addRepository)
router.get("/repos/sync",authMiddleware.authToken,repoController.getRepoFromDB)

module.exports = router