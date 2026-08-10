
import { decode } from "jsonwebtoken";
import User from "../models/User.js";
import jwt from 'jsonwebtoken'
import pokemons from "../pokemon2_151.json" with { type: "json" };

const shopController = async (req,res)=>{
    const token=req.headers.authorization?.split(" ")[1]
    const decoded=jwt.verify(token,'thisisareallyreallyhardcode')

    const allPokemons = pokemons.map((pokemon) => pokemon.id);

    try{
        const userOwn=await User.findById(decoded.id)
        const userCoins=userOwn.pokeCoins
        const result = allPokemons.filter(item => !userOwn.pokemon.includes(item));
        
        res.status(200).json({
            shop:result,
            coins:userCoins
        })

    }catch(err){
        console.error('Error fetching shop data:', err);
    }
}

const purchaseController = async (req,res)=>{
    const {pokemonId,cost}=req.body
    const token=req.headers.authorization?.split(" ")[1]
    const decoded=jwt.verify(token,'thisisareallyreallyhardcode')
    if(cost>decoded.pokeCoins){
        return res.status(400).json({
            msg:"Insufficient coins"
        })
    }
    await User.findByIdAndUpdate(
        decoded.id,
        { $inc: { 
            pokeCoins: -cost, 
        },
        $push: { pokemon: pokemonId } },
        { returnDocument: "after" }
    )
    res.status(200).json({
        msg:"Purchase successful"
    })
}
export {shopController, purchaseController}