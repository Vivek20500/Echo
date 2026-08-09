import axios from "axios";
const pokeController = async (req,res) => {
    const pokemons= await axios.get("https://pokeapi.co/api/v2/pokemon/1")
    console.log(pokemons.data.sprites.front_default)
    
    res.json(pokemons.data.sprites.front_default)
    
}
export default pokeController