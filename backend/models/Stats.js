import mongoose from "mongoose";

const statsSchema=new mongoose.Schema(
    {
        totalUsers:{
            type:Number,
            require:true
        },
        totalPosts:{
            type:Number,
            require:true
        },
        totalLikes:{
            type:Number,
            require:true
        },
        totalViews:{
            type:Number,
            require:true
        }
    }
)

const Stats=mongoose.model("Stats",statsSchema)

export default Stats