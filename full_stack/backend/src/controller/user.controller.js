const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");




async function registerController(req,res){
const {username,email,password,bio,imgProfile} = req.body;


const emailCheck = await userModel.findOne({email});


if(emailCheck){
    return res.status(409).json({
        message:"this email is already exists"
    })
}

const passConvertToHash= await bcrypt.hash(password,10);
const user = await userModel.create({
    username,email,password:passConvertToHash,bio,imgProfile
})


const token = jwt.sign({
    id:user._id,
    email:user.email,
    username:user.username
},process.env.JWT_SECRET,{expiresIn:"1d"});


res.cookie("jwtToken",token)



res.status(201).json({
    message:"user registered successfully",
    user:{
        username:user.username,
        email:user.email,
        bio:user.bio,
        imgProfile:user.imgProfile
    }
})

 
}
 
async function loginController(req,res){

const {username,email,password} =req.body;
const user = await userModel.findOne({
    $or: [
        {username:username},
        {email:email}
    ]
 
})
if(!user){
    return res.status(409).json({
        message:"not found data"
    })
}

const checkpass =await bcrypt.compare(password,user.password) 

if(!checkpass){
    return res.status(401).json({
        message:"password invalid"
    })
}

const token   = jwt.sign({
    id:user._id,
    username:user.username
},process.env.JWT_SECRET,{expiresIn:"1d"})

res.cookie("jwtToken",token)

   res.status(200).json({
    message:"you'r logged in"
   })



}

async function getMeController(req,res){


    const userId = req.user.id;
    const user = await userModel.findById(userId);

    res.status(200).json({
        message:"find user successfully",
        user:{
            username:user.username,
            email:user.email,
            bio:user.bio,
            imgProfile:user.imgProfile
        }
    })


}




 

module.exports = {
    registerController,
    loginController,
    getMeController
}


