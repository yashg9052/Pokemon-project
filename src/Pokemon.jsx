import { useEffect } from "react";

import { useState } from "react";

import "./pokemon.css";

export const Pokemon = () => {
  const [pokemon, setPokemon] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);

  const [input, setInput] = useState("");

  const API = "https://pokeapi.co/api/v2/pokemon?limit=124";

  const handleInput = (event) => {
    setInput(event.target.value);
  };


  async function fetchapi() {
    try {
      const res = await fetch(API);
      const data = await res.json();

      const detailedPokemonData=data.results.map(async (elem)=>{
        const res = await fetch(elem.url);
        const data = await res.json();
        return data;
      })
      const detailedResponses = await Promise.all(detailedPokemonData);
      console.log(detailedResponses)
      
      setPokemon(detailedResponses);
      
      
      setLoading(false);
    } catch (error) {
      setError(error);
    }
  }
  
  const filteredPokemon=pokemon.filter((elem)=>elem.name.toLowerCase().includes(input.toLowerCase()));
  // console.log(filteredPokemon.map((elem)=>console.log(elem.url)))
  
  
  useEffect(() => {
    fetchapi();
  }, []);

  return (
    <>
      <section className="container">
      <header>
        <h1>Let's Catch Pokémon</h1>
      </header>
      <input
        type="text"
        placeholder="Enter Pokemon Name"
        value={input}
        onChange={handleInput}
        autoComplete="off"
      />
       <ul className="card-demo">
       {filteredPokemon.map((elem)=>
      <li className="pokemon-card" key={elem.name}>
         <figure>
            <img  src={elem.sprites.other.dream_world.front_default}
          alt={elem.name}
          className="pokemon-image"
             
            />
          </figure>

          <h1 className="pokemon-name">{elem.name}</h1>
          
          
          <div className="grid-three-cols">
            <p className="pokemon-info">
              Height: {elem.height}
            </p>
            <p className="pokemon-info">
              Weight: {elem.weight}
            </p>
            <p className="pokemon-info">
              Speed:<p>{elem.stats[5].base_stat}</p>
            </p>
            <p className="pokemon-info">
              Experience:<p>{elem.base_experience}</p>
            </p>
            <p className="pokemon-info">
              Abilities:<p>{elem.abilities.map((e)=>  {return <span key={e.ability.name}>{e.ability.name},</span>})}</p>
            </p>

            <p className="pokemon-info">
              Type:{elem.types.map((currelem)=>{return <span key={currelem.slot}>{currelem.type.name}</span>})}
            </p>
          </div>
      
          
      
      
      </li>
      )}

       </ul>
      </section>

      
   
      
    </>
  );
};
