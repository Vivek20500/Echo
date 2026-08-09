import jwt from "jsonwebtoken"
import User from "../models/User.js"
import Talk from "../models/Talk.js"


const myProfileController = async (req,res)=>{
    const token=req.headers.authorization?.split(" ")[1]
    const decoded=jwt.verify(token,'thisisareallyreallyhardcode')

    try{
        const userProfile=await User.findById(decoded.id)
        const userPosts=await Talk.find({userid:decoded.id})
        res.status(200).json({
            user:userProfile,
            posts:userPosts
        })
    }catch(err){
        res.status(500).json({
            msg:"Something when wrong"
        })
    }
}

const otherProfileController = async (req,res)=>{
    const {id}=req.params
    try{
        const userProfile=await User.findById(id)
        const userPosts=await Talk.find({userid:id})
        res.status(200).json({
            user:userProfile,
            posts:userPosts
        })
    }catch(err){
        res.status(500).json({
            msg:"Something when wrong"
        })
    }
}

export { myProfileController, otherProfileController }