'use client';

import { useState ,useEffect} from "react";

export default function App(){
  const [movie,setMovie] = useState([]);
  const [query,setQuery] = useState('');
  useEffect(()=>{
    fetch(`https://api.themoviedb.org/3/trending/movie/day?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}`)
    .then(res => res.json())
    .then(data =>setMovie(data.results));
  },[]);
 const searchMovie = async () => {
  const res = await fetch(`https://api.themoviedb.org/3/search/movie?api_key={process.env.NEXT_PUBLIC_TMDB_API_KEY}${query}`);
  const data = await res.json();
  setMovie(data.results);
};
  return(
    <div>
      <div style={{ padding: '20px', textAlign: 'center' }}>
  <input 
    type="text" 
    placeholder="Search for a movie..." 
    value={query}
    onChange={(e) => setQuery(e.target.value)}
    style={{ padding: '10px', width: '300px', borderRadius: '5px', color: 'black' }}
  />
  <button onClick={searchMovie} style={{ padding: '10px 20px', marginLeft: '10px' }}>
    Search
  </button>
</div>
<div style={{display:'flex',flexWrap:'wrap',gap:'20px',justifyContent:'center'}}>
      {movie?.map((movie)=>(
        <div key={movie.id}style={{border:'1px solid #ccc',margin:'10px',padding:'10px'}}>
        <h1>{movie.title}</h1>
        <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
        />
        <p>Rating:{movie.vote_average}</p>
        </div>


      )
      )}
    </div>
    </div>
  )
}
