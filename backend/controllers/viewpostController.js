import Talk from "../models/Talk.js";
import User from "../models/User.js";
import Like from "../models/Likes.js";
import Stats from "../models/Stats.js";
import jwt from 'jsonwebtoken';

const viewpostController = async (req,res)=>{
    const {id}=req.params
    const token=req.headers.authorization?.split(" ")[1]
    const decoded=jwt.verify(token,'thisisareallyreallyhardcode')
    const userID=decoded.id

    try{
        const post=await Talk.findByIdAndUpdate(
            id,
            { $inc: { views: 1 } },
            { returnDocument: "after" }
        )
        await Stats.findOneAndUpdate(
            {},
            { $inc: { totalViews: 1 }},
            { returnDocument: "after" }
        )
        await User.findByIdAndUpdate(
            decoded.id,
            { returnDocument: "after" }
        )

        const likeExist=await Like.findOne({userID:userID,postID:id})
        if (likeExist){
        }

        res.status(200).json({
            post:post,
            likeExist:likeExist
        })
    }catch(err){
        res.status(500).json({
            msg:"Something when wrong"
        })
    }
}
export default viewpostController