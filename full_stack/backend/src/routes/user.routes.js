const express = require("express");
const identifyUser = require("../middleware/post.middleware")
const followController = require("../controller/follow.controller")
const userRouter = express.Router();


userRouter.post("/follow/:username",identifyUser,followController.followUserController)
userRouter.post("/unfollow/:username",identifyUser,followController.unfollowUserController)

 



module.exports = userRouter;

