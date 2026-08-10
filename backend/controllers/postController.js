import Talk from "../models/Talk.js";
import Stats from "../models/Stats.js";
import User from "../models/User.js";
import jwt from 'jsonwebtoken';


const createPost=async (req,res)=>{
    const {title,talk}=req.body


    const token=req.headers.authorization?.split(" ")[1]
    const decoded=jwt.verify(token,'thisisareallyreallyhardcode')
    const email=decoded.email
    const userName=decoded.userName

    try{
        await Talk.create(
            {
                email:email,
                userName:userName,
                userid:decoded.id,
                title:title,
                talk:talk,
                time:Date.now(),
                likes:0,
                views:0
            }
        )
        console.log("Post Created")
        await Stats.findOneAndUpdate(
            {},
            { $inc: { totalPosts: 1 }},
            { returnDocument: "after" }
        )
        console.log("Stats Updated")
        await User.findByIdAndUpdate(
            decoded.id,
            { $inc: { postCounts: 1,
                experience: 10,
                pokeCoins: 100
            } },
            { returnDocument: "after" }
        )
        console.log("User Updated")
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

        res.status(200).json({
            msg:"Post Uploaded",
            statusCode:200
        })
        
    }catch(err){
        res.status(500).json({
            msg:"Something when wrong",
            statusCode:500
        })
    }   
}

export default createPost