import { Link } from "react-router-dom";

export function Pokemon(props) {
  return (
    <div className="column is-3-desktop is-4-tablet is-6-mobile">
      <Link to={`/details/${props.pokemon.pokemonId}`}>
        <div
          className="card has-text-black"
          style={{ backgroundColor: props.pokemon.color }}
        >
          <div className="card-image">
            <figure className="image is-square">
              <img src={props.pokemon.imgURL} alt={props.pokemon.name} />
            </figure>
          </div>
          <div className="card-content">
            <div className="content">
              <h3 className="title is-3 has-text-centered has-text-black">
                {props.pokemon.name}
              </h3>
              <div className="mb-0">
                <span className="has-text-weight-bold">Species : </span>
                <span>{props.pokemon.species.name}</span>
              </div>
              <div className="mb-0">
                <span className="has-text-weight-bold">Habitat : </span>
                <span>{props.pokemon.habitat.name}</span>
              </div>
              <div className="mb-0">
                <span className="has-text-weight-bold">PokeTypes : </span>
                <span>
                  {props.pokemon.poketypes.map((p) => p.name).join(",")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
