import { PokemonCard } from "../components.js";
import { useColorData } from "../hooks/hooks.js";
import { NavLink } from "react-router";

function ByColorCards({ color = "black" }) {
  const colorData = useColorData(color);

  if (colorData == "-999") {
    return (
      <div className="flex justify-center items-center">
        <div className="flex flex-col text-center">
          <img
            src="https://www.freeiconspng.com/uploads/pikachu-transparent-29.gif"
            width="350"
            alt="pikachu transparent hd"
            className="mt-10 m-5"
          />
          <h1 className="text-2xl text-orange-500 font-bold">
            No Such Pokemon :({" "}
          </h1>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 w-full gap-4  h-auto mx-auto mb-4 bg-zinc-800">
      {colorData
        ? colorData.pokemon_species.map((pokemon) => (
            <NavLink key={Math.random() * 898 + 1} to={`/data/${pokemon.name}`}>
              <PokemonCard pokemonName={pokemon.name} />
            </NavLink>
          ))
        : "Loading..."}
    </div>
  );
}
export default ByColorCards;
