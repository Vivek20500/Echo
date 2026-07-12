import mongoose from "mongoose";

const likeSchema=new mongoose.Schema(
    {
        userID:{
            type:String,
            require:true
        },
        postID:{
            type:String,
            require:true
        },
        likedAt:{
            type:Date,
            require:true
        }
    }
)

const Like=mongoose.model("Like",likeSchema)

export default Like
