import {React,useState,useEffect} from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'


function SearchBar() {
//   const navigate = useNavigate()
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const apiURL = import.meta.env.VITE_API_URL

    if(searchQuery.length=== ""){
        setSearchQuery(null)
    }
  useEffect(() => {
    if (!searchQuery) return;

    const timer = setTimeout(async () => {
        const response=await axios.get(`${apiURL}/search/${searchQuery}`)
        setSearchResults(response.data.results);
    }, 1000);

    return () => clearTimeout(timer);
}, [searchQuery]);


  return (
    <>
      {searchOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#183618]/35 backdrop-blur-sm"
          onClick={() => setSearchOpen(false)}
        />
      )}

      <div className="relative z-50 flex justify-center">
        <div className="relative w-full max-w-lg">
          <input
            type="text"
            placeholder="Search user by name"
            value={searchQuery}
            onFocus={() => {
              setSearchOpen(true)
            }}
            onChange={(e)=>{
                setSearchQuery(e.target.value)
            }}
            className="w-full border-4 border-[#233b1d] bg-[#fffef5] px-3 py-2 text-sm text-[#183618] outline-none placeholder:text-[#78905c]"
          />

          {searchOpen && (
            <div className="absolute left-0 right-0 mt-2 overflow-hidden border-4 border-[#233b1d] bg-[#f8f7de] text-[#183618] shadow-xl">
              {searchResults.map((result, index) => (
                <Link to={`/user/${result._id}`} key={index} onClick={()=>{
                    setSearchOpen(false)
                    setSearchQuery("")
                }}>
                  <div className="cursor-pointer border-b-2 border-[#233b1d] px-3 py-2.5 transition last:border-b-0 hover:bg-[#fff8db]">
                    <p className="text-sm text-[#183618]">{result.name}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default SearchBar
