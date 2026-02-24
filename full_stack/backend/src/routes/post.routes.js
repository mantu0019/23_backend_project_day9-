const express = require("express");
const postRouter = express.Router();
const postController  = require("../controller/post.controller");
const multer = require("multer");
const identifyUser = require("../middleware/post.middleware")

const upload  = multer({storage:multer.memoryStorage()})

 postRouter.post("/",upload.single("img"),identifyUser,postController.createPostController);
 postRouter.get("/",identifyUser,postController.getallPost)
 postRouter.get("/detail/:postId",identifyUser,postController.getFullDetailController)
 postRouter.post("/like/:postid",identifyUser,postController.likeController)











module.exports = postRouter;