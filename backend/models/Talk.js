import mongoose from "mongoose";

const postSchema=new mongoose.Schema(
    {
        email:{
            type:String,
            require:true
        },
        userName:{
            type:String,
            require:true
        },
        userid:{
            type:String,
            require:true
        },
        title:{
            type:String,
            require:true
        },
        talk:{
            type:String,
            require:true
        },
        time:{
            type:Date,
            require:true
        },
        likes:{
            type:Number,
            require:true
        },
        views:{
            type:Number,
            require:true
        }
    }
)

const Talk=mongoose.model("Talk",postSchema)

export default Talk