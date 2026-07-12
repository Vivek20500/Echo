import dotenv from "dotenv"
import express from 'express'
import cors from 'cors'
import connectDB from "./db/db.js";
import User from "./models/User.js";
import Talk from "./models/Talk.js";
import Like from "./models/Likes.js";
import Stats from "./models/Stats.js";
import jwt from 'jsonwebtoken'
import auth from "./auth/auth.js";
import bcrypt from 'bcryptjs'

dotenv.config();



const app=express()
app.use(express.json());


app.use(cors({
    origin:process.env.FRONTEND
}))

connectDB();

app.post("/register",async (req,res)=>{
    const {name,email,password}=req.body

    try{
        const userExist= await User.findOne({email})
    
        if (userExist){
            return res.status(400).json({
                msg:"User Already Exist.."
            })
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);


        await User.create(
            {
                name:name,
                email:email,
                password:hashedPassword,
                createdDate:Date.now()
            }
        )
        await Stats.findOneAndUpdate(
            {},
            { $inc: { totalUsers: 1 }},
            { returnDocument: "after" }
        )
        return res.status(200).json({
            msg:"Account Created"
        })
    }catch(err){
        return res.status(500).json({
            msg:"unknown error"
        })
    }
    
})

app.post("/login",async(req,res)=>{
    const {email,password}=req.body

    

    try{
        const userExist=await User.findOne({email})
        if (userExist){
            if (await bcrypt.compare(password, userExist.password)){
                
                const payload={id:userExist._id,email:email,userName:userExist.name,password:userExist.password}
                const token=jwt.sign(payload,'thisisareallyreallyhardcode')

                return res.status(200).json({
                    token:token,
                    msg:"Welcome"
                })
            }else{
                return res.status(400).json({
                    msg:"Incorrect Email or Password"
                })
            }
        }else{
            return res.status(400).json({
                msg:"Email does not exist"
            })
        }
    }catch(err){
        return res.status(500).json({
            msg:"unknown error"
        })
    }
})
app.get("/auth",auth,async(req,res)=>{
    
    res.json({ success: true })

})
app.get("/", (req, res) => {
    res.send({msg:"Backend is running!"});
});

app.post("/post",async (req,res)=>{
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
        await Stats.findOneAndUpdate(
            {},
            { $inc: { totalPosts: 1 }},
            { returnDocument: "after" }
        )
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
})

app.post("/like/:id",async (req,res)=>{
    const {id}=req.params
    const token=req.headers.authorization?.split(" ")[1]
    const decoded=jwt.verify(token,'thisisareallyreallyhardcode')
    const userID=decoded.id

    await Talk.findByIdAndUpdate(
        id,
        { $inc: { likes: 1 } },
        { returnDocument: "after" }
    )
    await Like.create({
        userID:userID,
        postID:id,
        likedAt:Date.now()
    })
    await Stats.findOneAndUpdate(
        {},
        { $inc: { totalLikes: 1 }},
        { returnDocument: "after" }
    )
})
app.post("/unlike/:id",async (req,res)=>{
    const {id}=req.params
    const token=req.headers.authorization?.split(" ")[1]
    const decoded=jwt.verify(token,'thisisareallyreallyhardcode')
    const userID=decoded.id
    await Talk.findByIdAndUpdate(
        id,
        { $inc: { likes: -1 } },
        { returnDocument: "after" }
    )
    await Like.deleteOne({
        userID:userID,
        postID:id
    })
})




app.get("/lucky",async (req,res)=>{
    try{
        const talks = await Talk.aggregate([
            { $sample: { size: 5 } }
        ]);
        res.status(200).json({
            talks:talks
        })
    }catch(err){
        res.status(500).json({
            talks:["Something when wrong"]
        })
    }
})

app.get("/viewpost/:id",async (req,res)=>{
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
})

app.get("/me",async (req,res)=>{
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

    
})


app.get("/user/:id",async (req,res)=>{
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
})



app.get("/search/:query",async (req,res)=>{
    const {query}=req.params
    try{
        const trimmedQuery = query.trim()

        if (!trimmedQuery) {
            return res.status(200).json({
                results: []
            })
        }

        const results = await User.find({
            name: { $regex: trimmedQuery, $options: "i" }
        })
        .select("_id name email createdDate")
        .limit(10)

        res.status(200).json({
            results
        })
    }catch(err){
        res.status(500).json({
            msg:"Something when wrong"
        })
    }
})

app.get("/stats",async (req,res)=>{
    const responose=await Stats.find()
    res.status(200).json({
        stats:responose
    })
})


app.get("/test",async (req,res)=>{
    res.send("Testing is over")
})













const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});