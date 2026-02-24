const express = require("express");
const app = express();
const cookieParser = require("cookie-parser")
const authRouter = require("../src/routes/auth.routes")
const postRouter  = require("../src/routes/post.routes");
const userRouter = require("../src/routes/user.routes")
const cors = require("cors")
 
app.use(express.json())
app.use(cookieParser())
app.use(cors({
  origin: "http://localhost:5173",  // Vite default
  credentials: true
}));

app.use("/api/auth",authRouter)
app.use("/api/post",postRouter)
app.use("/api/users",userRouter)

  


module.exports = app