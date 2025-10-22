import { NavLink } from "react-router";
import { useRandomPokemonsData } from "../hooks/hooks.js";

function Home() {
  const pokeData = useRandomPokemonsData();
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 w-full gap-4  h-auto mx-auto mb-4 bg-zinc-800">
      {pokeData.map((pokemonInfo) => (
        <NavLink to={`/data/${pokemonInfo.name}`} key={pokemonInfo.id}>
          <div className="group relative z-1 overflow-hidden m-5 mt-8 ml-8 mb-6 bg-zinc-700 shadow-2xl md:w-[120px] lg:w-[150px] h-auto max-h-[178px] font-bold text-black text-center rounded-xl transition-all duration-300 hover:rotate-1 hover:scale-105 hover:max-h-[300px] ease-in-out ">
            <div className=" absolute -inset-y-30 inset-x-13 -z-1 w-full h-full  bg-orange-500  rounded-full group-hover:inset-x-1.25 group-hover:rounded-br-none transition-all ease-in-out duration-700"></div>
            <img
              src={
                pokemonInfo.sprites
                  ? pokemonInfo.sprites.other["official-artwork"].front_default
                  : "Loading..."
              }
              alt={pokemonInfo.name}
              className="w-full h-auto z-5 "
            />
            <div>
              <h2 className="text-white font-semibold text-xl">
                {pokemonInfo ? pokemonInfo.name : "Loading..."}
              </h2>
              <div className="hidden transition-discrete ease-in-out duration-250 text-teal-200 opacity-0 group-hover:block group-hover:opacity-100 mt-2">
                <h2>
                  Ability:{" "}
                  <span className="uppercase text-orange-500">
                    {pokemonInfo.abilities
                      ? pokemonInfo.abilities[0].ability.name
                      : "Loading..."}
                  </span>
                </h2>
                <h2>
                  weight(kg):{" "}
                  <span className="uppercase text-orange-500">
                    {pokemonInfo ? pokemonInfo.weight / 10 : "Loading..."}
                  </span>
                </h2>
              </div>
            </div>
          </div>
        </NavLink>
      ))}
    </div>
  );
}
export default Home;
