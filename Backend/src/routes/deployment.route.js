const express = require("express")

const authMiddleware = require("../middleware/auth.middleware")
const deployController = require("../controllers/deployment.controller")


const router = express.Router();

router.get("/recent",authMiddleware.authToken,deployController.getRecentDeployments)


module.exports = router