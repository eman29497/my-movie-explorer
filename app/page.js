'use client';

import { useState ,useEffect} from "react";

export default function App(){
  const [movie,setMovie] = useState([]);
  const [query,setQuery] = useState('');
  useEffect(()=>{
    fetch('https://api.themoviedb.org/3/trending/movie/day?api_key=fc25a46c1ffbb42b1f4b59a421b0120c')
    .then(res => res.json())
    .then(data =>setMovie(data.results));
  },[]);
 const searchMovie = async () => {
  const res = await fetch(`https://api.themoviedb.org/3/search/movie?api_key=fc25a46c1ffbb42b1f4b59a421b0120c&query=${query}`);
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
      {movie.map((movie)=>(
        <div key={movie.id}style={{border:'1px solid #ccc',margin:'10px',padding:'10px'}}>
        <h1>{movie.title}</h1>
        <img src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
        alt="movie.title"
        />
        <p>Rating:{movie.vote_average}</p>
        </div>


      )
      )}
    </div>
    </div>
  )
}
