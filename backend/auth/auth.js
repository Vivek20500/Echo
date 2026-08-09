import jwt from 'jsonwebtoken'
import User from '../models/User.js'


async function auth(req,res,next){
    console.log("Auth middleware called")
    const token=req.headers.authorization?.split(" ")[1]
    try{
        const decoded=jwt.verify(token,'thisisareallyreallyhardcode')
        
        const userExist=await User.findOne({email:decoded.email})
        
        if(userExist){
            if (userExist.email===decoded.email &&
                userExist.password===decoded.password
            ){
                // console.log("Token verified")
                next()
            }else{
                return res.status(400).json({success:false})
            }
        }else{
            return res.status(400).json({success:false})
        }

    }catch(err){
        console.log(err)
    }
    
}

export default auth