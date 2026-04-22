import { useState, useEffect } from "react";

export function PokemonFilters({ onFilterChange }) {
  const [habitats, setHabitats] = useState([]);
  const [species, setSpecies] = useState([]);
  const [pokeTypes, setPokeTypes] = useState([]);
  
  const [selectedHabitat, setSelectedHabitat] = useState("");
  const [selectedSpecies, setSelectedSpecies] = useState("");
  const [selectedPokeType, setSelectedPokeType] = useState("");

  
  useEffect(() => {
    async function loadFilterOptions() {
      try {
       
        const habitatsResponse = await fetch("https://pokemonsapi.herokuapp.com/habitats");
        if (habitatsResponse.ok) {
          const habitatsData = await habitatsResponse.json();
          setHabitats(habitatsData);
        }

        const speciesResponse = await fetch("https://pokemonsapi.herokuapp.com/species");
        if (speciesResponse.ok) {
          const speciesData = await speciesResponse.json();
          setSpecies(speciesData);
        }

   
        const pokeTypesResponse = await fetch("https://pokemonsapi.herokuapp.com/poketypes");
        if (pokeTypesResponse.ok) {
          const pokeTypesData = await pokeTypesResponse.json();
          setPokeTypes(pokeTypesData);
        }
      } catch (error) {
        console.error("Erreur lors du chargement des options de filtre:", error);
      }
    }

    loadFilterOptions();
  }, []);


useEffect(() => {
  onFilterChange({
    habitat: selectedHabitat,
    species: selectedSpecies,
    pokeType: selectedPokeType
  });
}, [selectedHabitat, selectedSpecies, selectedPokeType]); 

  return (
    <div className="filters container mb-4">
      <div className="columns">
        <div className="column">
          <div className="field">
            <label className="label">Habitat</label>
            <div className="control">
              <div className="select is-fullwidth">
                <select 
                  value={selectedHabitat}
                  onChange={(e) => setSelectedHabitat(e.target.value)}
                >
                  <option value="">Tous les habitats</option>
                  {habitats.map((habitat) => (
                    <option key={habitat.habitatId} value={habitat.name}>
                      {habitat.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="column">
          <div className="field">
            <label className="label">Species</label>
            <div className="control">
              <div className="select is-fullwidth">
                <select
                  value={selectedSpecies}
                  onChange={(e) => setSelectedSpecies(e.target.value)}
                >
                  <option value="">Toutes les espèces</option>
                  {species.map((specie) => (
                    <option key={specie.speciesId} value={specie.name}>
                      {specie.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="column">
          <div className="field">
            <label className="label">PokeType</label>
            <div className="control">
              <div className="select is-fullwidth">
                <select
                  value={selectedPokeType}
                  onChange={(e) => setSelectedPokeType(e.target.value)}
                >
                  <option value="">Tous les types</option>
                  {pokeTypes.map((pokeType) => (
                    <option key={pokeType.poketypeId} value={pokeType.name}>
                      {pokeType.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}