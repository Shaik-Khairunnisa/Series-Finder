import {useState,useEffect} from "react";

export default function App(){
  const [shows,setShows]=useState([]);
  const [search,setSearch]=useState("");
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState("");
  const  getShows= async()=>{
    try{
      setLoading(true);
      setError("");
      const response=await fetch("https://api.tvmaze.com/shows?page=0");
      const data= await response.json();
      setShows(data.slice(0,10));
    }
    catch(error){
      setError("error: something went wrong")
    }
    finally{
     setLoading(false)
    }

  }
 const searchShows=async(e)=>{
    e.preventDefault();
if(!search.trim()){
 
  getShows();
  return;
}
 try{
      setLoading(true);
      setError("");
      const response=await fetch(`https://api.tvmaze.com/search/shows?q=${search}`);
      const data= await response.json();
      setShows(data.map((item)=>item.show));
    }
    catch(error){
      setError("error: something went wrong")
    }
    finally{
     setLoading(false)
    }


 }
  useEffect(()=>{
    getShows()
  },[])
  return(
    <div>
    <h1>Series finder</h1>
    <p>Find your Favourite shows</p>
    <form onSubmit={searchShows}>
      <input value={search} onChange={(e)=>setSearch(e.target.value)}></input>
      <button>Enter your show</button>
      <button type="submit" >Submit</button>
    </form>
    <hr></hr>
      {loading &&<h3>Loading....</h3> }
        {error &&<h3>{error}</h3>}
    <div style={{display:"grid",
            gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:"10px",textAlign:"center"
        }}>
    {!loading && !error && shows.map((show)=>(
       <div key={show.id}>
          {show.image &&(<img src={show.image.medium} alt={show.name} style={{width:"50%",borderRadius:"8px"}}></img>
  )} 
     <p>Name: {show.name}</p> 
      <p>Rating: {show.rating.average}</p> 
      <p>Status:{show.status}</p>
       </div>
    ))}
    </div> 
    </div>
  )
}
