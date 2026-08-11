import dotenv from "dotenv"
import express from 'express'
import cors from 'cors'
import connectDB from "./db/db.js";
import User from "./models/User.js";
import Talk from "./models/Talk.js";
import Like from "./models/Likes.js";
import Stats from "./models/Stats.js";
import jwt from 'jsonwebtoken';
import auth from "./auth/auth.js";
import bcrypt from 'bcryptjs'


import createPost from "./controllers/postController.js";
import {likeController,unlikeController} from "./controllers/likeController.js";
import scrollController from "./controllers/scrollController.js";
import viewpostController from "./controllers/viewpostController.js";
import {myProfileController,otherProfileController} from "./controllers/profileController.js";
import searchController from "./controllers/searchController.js";
import {shopController,purchaseController} from "./controllers/shopController.js";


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
    console.log("got ittt")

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
                setTimeout(()=>{
                    return res.status(400).json({
                        msg:"Incorrect Email or Password"
                    })
                },2000)
                // return res.status(400).json({
                //     msg:"Incorrect Email or Password"
                // })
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
app.get("/login", (req, res) => {
    res.send({msg:"Backend is running!"});
});

app.get("/auth",auth,async(req,res)=>{
   res.json({ success: true })

})
app.get("/", (req, res) => {
    res.send({msg:"Backend is running!"});
});

app.post("/post",auth,createPost)

app.post("/like/:id",auth,likeController)

app.post("/unlike/:id",auth,unlikeController)




app.get(`/scroll`,scrollController)


app.get("/viewpost/:id",viewpostController)


app.get("/me",myProfileController)

app.get("/coins",async (req,res)=>{
    const token=req.headers.authorization?.split(" ")[1]
    const decoded=jwt.verify(token,'thisisareallyreallyhardcode')
    const user=await User.findById(decoded.id)
    res.status(200).json({
        pokeCoins:user.pokeCoins
    })
})

app.get("/shop",shopController)
app.post("/shop/purchase",auth,purchaseController)

app.get("/user/:id",otherProfileController)



app.get("/search/:query",searchController)

app.get("/stats",async (req,res)=>{
    const responose=await Stats.find()
    res.status(200).json({
        stats:responose
    })
})


app.get("/test",async (req,res)=>{
    const testt=[1,2,3,4,23,5,6,7,8,9,10]
    const test2=[1,2,3,4]
    testt.map((item)=>{
        if (test2.includes(item)){
            console.log(item)
        }
    })
})











const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});