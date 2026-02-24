const followModel = require('../models/followers.model');








async function followUserController(req,res){
 const followerUsername = req.user.username
 const followeeUsername  = req.params.username

if(followeeUsername==followerUsername){
    return res.status(400).json({
        message:'you connot follow your self'
    })
}

const isAlreadyFollowing = await followModel.find({
    follower:followerUsername,
    followee :followeeUsername
})

const isFolloweeExists = await followModel.findOne({
      username:followeeUsername
})


if(!isFolloweeExists){
    return res.status(404).json({
        message:`you'r trying to follow ${followeeUsername} does not exists`
    })
}


if(isAlreadyFollowing){
    return res.status(409).json({
        message:`You are already following ${followerUsername}`
    })
}










 
 const followRecord = await followModel.create({
     follower :followerUsername,
     followee:followeeUsername
 })

res.status(201).json({
    message:`you are now following ${followeeUsername}`,
     follow:followRecord

})






}
async function unfollowUserController(req,res){

const followUsername = req.user.id
const followeeUsername = req.params.username

const isUserFollowing = await followModel.findOne({
    follow:followUsername,
    followee:followeeUsername
})

 if(!isUserFollowing){
    return res.status(200).json({
        message:`you are not followed ${followeeUsername}`
    })
 }

 await followModel.findByIdAndDelete(isUserFollowing._id);

 res.status(200).json({
    message:`you have unfollow ${followeeUsername}`
 })



}





module.exports = {
    followUserController,
    unfollowUserController
}