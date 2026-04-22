import { useEffect, useState } from "react"; 
import { Pokemon } from "./Pokemon.jsx";
import { PokemonFilters } from "./PokemonFilters.jsx";

function App() {
  const [pokemons, setPokemons] = useState([]);
  const [filteredPokemons, setFilteredPokemons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  
  useEffect(() => {
    async function getPokemons() {
      try {
        setLoading(true);
        const rep = await fetch("https://pokemonsapi.herokuapp.com/pokemons");
        
        if (rep.ok) {
          const data = await rep.json();
          setPokemons(data);
          setFilteredPokemons(data);
        } else {
          setError("Erreur lors de la récupération des pokemons");
        }
      } catch (err) {
        console.error("Erreur:", err);
        setError("Une erreur s'est produite");
      } finally {
        setLoading(false);
      }
    }
    
    getPokemons();
  }, []);
  
  const handleFilterChange = (filters) => {
    let result = pokemons;
    
    if (filters.habitat) {
      result = result.filter(p => p.habitat.name === filters.habitat);
    }
    
    if (filters.species) {
      result = result.filter(p => p.species.name === filters.species);
    }
    
    if (filters.pokeType) {
      result = result.filter(p => 
        p.poketypes.some(type => type.name === filters.pokeType)
      );
    }
    
    setFilteredPokemons(result);
  };
  
  if (loading) {
    return (
      <div className="container">
        <div className="section has-text-centered">
          <progress className="progress is-large is-primary" max="100"></progress>
        </div>
      </div>
    );
  }
  
  if (error) {
    return (
      <div className="container">
        <div className="section">
          <div className="notification is-danger">{error}</div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="container">
      <PokemonFilters onFilterChange={handleFilterChange} />
      
      <div className="section">
        <div className="row columns is-multiline is-mobile">
          {filteredPokemons.map((p) => (
            <Pokemon key={p.pokemonId} pokemon={p} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;