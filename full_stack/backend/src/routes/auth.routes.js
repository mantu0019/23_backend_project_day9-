const express = require("express");
const authRouter = express.Router();
const userController = require("../controller/user.controller");
const  identifyUser = require("../middleware/post.middleware")


authRouter.post('/register',userController.registerController)
authRouter.post('/login',userController.loginController)
authRouter.get('/get-me',identifyUser,userController.getMeController)


 






module.exports = authRouter