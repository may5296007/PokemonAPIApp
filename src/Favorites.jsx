import { useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import { Pokemon } from "./Pokemon";

export function Favorites() {
  const { token } = useContext(AuthContext);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getFavorites() {
      try {
        const response = await fetch("https://pokemonsapi.herokuapp.com/favorites", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          setFavorites(data);
        } else {
          setError("Failed to fetch favorites");
        }
      } catch (err) {
        setError("An error occurred while fetching favorites");
      } finally {
        setLoading(false);
      }
    }

    if (token) {
      getFavorites();
    }
  }, [token]);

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
      <div className="section">
        <h2 className="title is-2 has-text-centered">My Favorite Pokémon</h2>
        {favorites.length === 0 ? (
          <div className="notification is-info">
            You don't have any favorite Pokémon yet. Add some from the details page!
          </div>
        ) : (
          <div className="row columns is-multiline is-mobile">
            {favorites.map((pokemon) => (
              <Pokemon key={pokemon.pokemonId} pokemon={pokemon} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}