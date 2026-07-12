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
          className="fixed inset-0 z-40 bg-slate-950/45 backdrop-blur-sm"
          onClick={() => setSearchOpen(false)}
        />
      )}

      <div className="relative z-50 flex justify-center">
        <div className="relative w-full max-w-lg">
          <input
            type="text"
            placeholder="Search user by name"
            value={searchQuery}
            onFocus={() => setSearchOpen(true)}
            onChange={(e)=>{
                setSearchQuery(e.target.value)
            }}
            className="w-full rounded-md border border-slate-800 bg-slate-900 px-3 py-2 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 hover:border-slate-700 focus:border-slate-500"
          />

          {searchOpen && (
            <div className="absolute left-0 right-0 mt-2 overflow-hidden rounded-md border border-slate-800 bg-slate-950 text-slate-100 shadow-xl shadow-slate-950/30">

              {searchResults.map((result, index) => (
                <Link to={`/user/${result._id}`} key={index} onClick={()=>{
                    setSearchOpen(false)
                    setSearchQuery("")
                }}>
                  <div className="cursor-pointer border-b border-slate-900 px-3 py-2.5 transition last:border-b-0 hover:bg-slate-900">
                    <p className="text-sm text-slate-100">{result.name}</p>  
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
