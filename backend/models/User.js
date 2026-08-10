import mongoose from "mongoose";

const userSchema=new mongoose.Schema(
    {
        name:{
            type:String,
            required:true
        },
        email:{
            type:String,
            required:true,
            unique:true
        },
        password:{
            type:String,
            required:true
        },
        postCounts:{
            type:Number,
            required:true,
            default:0
        },
        likeCounts:{
            type:Number,
            required:true,
            default:0
        },
        pokemon:{
            type:[String],
            default:[]
        },
        pokeCoins:{
            type:Number,
            required:true,
            default:0
        },
        experience:{
            type:Number,
            required:true,
            default:0
        },
        level:{
            type:Number,
            required:true,
            default:1
        },
        createdDate:{
            type:Date,
            required:true
        }
    }
)

const User=mongoose.model("User",userSchema)

export default User