import jwt from 'jsonwebtoken'
import Like from "../models/Likes.js";
import Talk from "../models/Talk.js";
import User from "../models/User.js";
import Stats from "../models/Stats.js";

const likeController =async (req,res)=>{
    const {id}=req.params
    const token=req.headers.authorization?.split(" ")[1]
    const decoded=jwt.verify(token,'thisisareallyreallyhardcode')
    const userID=decoded.id

    await Like.create({
        userID:userID,
        postID:id,
        likedAt:Date.now()
    })
    await Talk.findByIdAndUpdate(
        id,
        { $inc: { likes: 1 } },
        { returnDocument: "after" }
    )
    await User.findByIdAndUpdate(
        decoded.id,
        { $inc: { 
            likeCounts: 1, 
            experience: 2 
        } },
        { returnDocument: "after" }
    )
    const userData = await User.findById(decoded.id);
    const currLevel = Math.floor(Math.pow(userData.experience, 1/1.83575))+1
    console.log("Current Level:", currLevel, "User Level:", userData.level);
    if (currLevel !== userData.level)  {
        await User.findByIdAndUpdate(
            decoded.id,
            { $set: { level: currLevel } },
            { returnDocument: "after" }
        )
    }
    await Stats.findOneAndUpdate(
        {},
        { $inc: { totalLikes: 1 }},
        { returnDocument: "after" }
    )
}

const unlikeController =async (req,res)=>{
    const {id}=req.params
    const token=req.headers.authorization?.split(" ")[1]
    const decoded=jwt.verify(token,'thisisareallyreallyhardcode')
    const userID=decoded.id
    await Talk.findByIdAndUpdate(
        id,
        { $inc: { likes: -1 } },
        { returnDocument: "after" }
    )
    await User.findByIdAndUpdate(
        decoded.id,
        { $inc: { 
            likeCounts: -1, 
            experience: -2 
        } },
        { returnDocument: "after" }
    )
    await Like.deleteOne({
        userID:userID,
        postID:id
    })
}

export {likeController,unlikeController}