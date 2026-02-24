const jwt = require("jsonwebtoken");
const postModel = require("../models/post.model");
const imageKit = require("@imagekit/nodejs");
const { toFile } = require("@imagekit/nodejs");
const likeModel = require("../models/likes.model")
const ImageKit = new imageKit({
  privateKey: process.env.IMGKIT,
});

async function createPostController(req, res) {
  const file = await ImageKit.files.upload({
    file: await toFile(Buffer.from(req.file.buffer), "file"),
    fileName: "test",
    folder: "cohort_20_day_6",
  });

  const post = await postModel.create({
    caption: req.body.caption,
    imgUrl: file.url,
    user: req.user.id,
  });

  res.status(201).json({
    message: "post create successfully",
    post,
  });
}

// hme jitna bhi post hai use show krna hoga

async function getallPost(req, res) {
  try {
    const userId = req.user.id;
    const post = await postModel.find({
      user: userId,
    });

    res.status(200).json({
      message: "data fatched successfully",
      post,
    });
  } catch (err) {
    return res.status(500).json({
      message: "you have not any uploaded post",
    });
  }
}

// esme jo bhi post ka id dynamic url me send kre uska all detail aa jaye
async function getFullDetailController(req, res) {
  const userId = req.user.id;
  const postId = req.params.postId;

  const post = await postModel.findById(postId);

  if (!post) {
    return res.status(404).json({
      message: "post note found",
    });
  }

  const isValidUser = post.user.toString() === userId;

  if (!isValidUser) {
    res.status(403).json({
      message: "forbideen error",
    });
  }

  res.status(200).json({
    message: "post detail fatched successfully",
    post,
  });
}


async function likeController(req,res){

  const username = req.user.username;
  const postId = req.params.postid

  const post = await postModel.findById(postId);

  if(!post){
    return res.status(404).json({
      message:"post not found"
    })
  }



  const like = await likeModel.create({
    post:postId,
    user:username
  })


  res.status(200).json({
    message:"post liked successfully",
    like
  })

 


}












module.exports = {
  createPostController,
  getallPost,
  getFullDetailController,
  likeController
};
