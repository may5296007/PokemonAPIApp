import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { AuthContext } from "./AuthContext";

export function Details() {
  const params = useParams();
  const { token } = useContext(AuthContext);
  const [detailsPokemon, setDetailsPokemon] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getDetailsPokemon() {
      try {
        const rep = await fetch(
          `https://pokemonsapi.herokuapp.com/pokemon?pokemonId=${params.pokemonId}`
        );
        if (rep.ok) {
          const data = await rep.json();
          setDetailsPokemon(data);
        }
      } catch (error) {
        console.error("Error fetching pokemon details:", error);
      } finally {
        setLoading(false);
      }
    }

    getDetailsPokemon();
  }, [params.pokemonId]);

  useEffect(() => {
    async function checkIfFavorite() {
      if (!token) {
        setIsFavorite(false);
        return;
      }

      try {
        const response = await fetch("https://pokemonsapi.herokuapp.com/favorites", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const favorites = await response.json();
          const isPokemonFavorite = favorites.some(
            (pokemon) => pokemon.pokemonId === params.pokemonId
          );
          setIsFavorite(isPokemonFavorite);
        }
      } catch (error) {
        console.error("Error checking if pokemon is favorite:", error);
      }
    }

    if (detailsPokemon) {
      checkIfFavorite();
    }
  }, [detailsPokemon, params.pokemonId, token]);

  const handleAddToFavorites = async () => {
    try {
      
      const response = await fetch(
        `https://pokemonsapi.herokuapp.com/favorite?pokemonId=${params.pokemonId}`,
        {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${token}`,
          },
        }
      );

      if (response.ok) {
        setIsFavorite(true);
      } else {
        console.error("Failed to add to favorites:", await response.text());
      }
    } catch (error) {
      console.error("Error adding pokemon to favorites:", error);
    }
  };

  const handleRemoveFromFavorites = async () => {
    try {
      const response = await fetch(
        `https://pokemonsapi.herokuapp.com/favorite?pokemonId=${params.pokemonId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.ok) {
        setIsFavorite(false);
      }
    } catch (error) {
      console.error("Error removing pokemon from favorites:", error);
    }
  };

  if (loading) {
    return (
      <div id="app" className="container">
        <div className="section has-text-centered">
          <progress className="progress is-large is-primary" max="100"></progress>
        </div>
      </div>
    );
  }

  return (
    <div id="app" className="container">
      {detailsPokemon !== null && (
        <div className="section has-text-centered">
          <ul>
            <li>
              <h4 className="has-text-weight-bold is-size-4">
                {detailsPokemon.name}
              </h4>
            </li>
            <li>
              <img src={detailsPokemon.imgURL} alt={detailsPokemon.name} />
            </li>
            <li>
              <span className="has-text-weight-bold">HP: </span>
              {detailsPokemon.hp}
            </li>
            <li>
              <span className="has-text-weight-bold">Attack: </span>
              {detailsPokemon.attack}
            </li>
            <li>
              <span className="has-text-weight-bold">Defense: </span>
              {detailsPokemon.defense}
            </li>
            <li>
              <span className="has-text-weight-bold">Height: </span>
              {detailsPokemon.height}
            </li>
            <li>
              <span className="has-text-weight-bold">SpecialAttack: </span>
              {detailsPokemon.specialattack}
            </li>
            <li>
              <span className="has-text-weight-bold">SpecialDefense: </span>
              {detailsPokemon.specialdefense}
            </li>
            <li>
              <span className="has-text-weight-bold">Speed: </span>
              {detailsPokemon.speed}
            </li>
            <li>
              <span className="has-text-weight-bold">Weight: </span>
              {detailsPokemon.weight}
            </li>
            <li>
              <span className="has-text-weight-bold">Habitat: </span>
              {detailsPokemon.habitat.name}
            </li>
            <li>
              <span className="has-text-weight-bold">Species: </span>
              {detailsPokemon.species.name}
            </li>
            <li>
              <span className="has-text-weight-bold">Poketypes: </span>
              {detailsPokemon.poketypes.map((p) => p.name).join(", ")}
            </li>
            <li>
              <audio controls src={detailsPokemon.cryURL}>
                <source type="audio/ogg" />
                Your browser does not support the audio element.
              </audio>
            </li>
          </ul>

          {token && (
            <div className="buttons is-centered mt-4">
              {!isFavorite ? (
                <button
                  className="button is-primary"
                  onClick={handleAddToFavorites}
                >
                  Ajouter aux Favoris
                </button>
              ) : (
                <button
                  className="button is-danger"
                  onClick={handleRemoveFromFavorites}
                >
                  Supprimer des Favoris
                </button>
              )}
            </div>
          )}

          <div className="columns">
            {detailsPokemon.evolution !== null && (
              <div className="column">
                <h4 className="has-text-weight-bold is-size-4">
                  {detailsPokemon.evolution.name}
                </h4>
                <img
                  src={detailsPokemon.evolution.imgURL}
                  alt={detailsPokemon.evolution.name}
                />
              </div>
            )}
            {detailsPokemon.evolution !== null &&
              detailsPokemon.evolution.evolution !== null && (
                <div className="column">
                  <h4 className="has-text-weight-bold is-size-4">
                    {detailsPokemon.evolution.evolution.name}
                  </h4>
                  <img
                    src={detailsPokemon.evolution.evolution.imgURL}
                    alt={detailsPokemon.evolution.evolution.name}
                  />
                </div>
              )}
          </div>
        </div>
      )}
    </div>
  );
}