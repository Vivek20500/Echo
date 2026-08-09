import User from "../models/User.js";


const searchController=async (req,res)=>{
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
}

export default searchController