import { useParams } from "react-router";
import { usePokemonData } from "../hooks/hooks.js";

const useGetPokemonName = () => {
  const params = useParams();
  return params.pokemonName;
};
function PokemonDetails({ pokemonName = useGetPokemonName() }) {
  const data = usePokemonData(pokemonName);
  if (data == "-999")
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
  return (
    <div className="flex justify-center items-center">
      <div className="grid grid-cols-1 gap-4 text-center md:grid-cols-2 w-7/10 h-auto  m-5 p-10 shadow-xl shadow-black border-1 border-emerald-300 rounded-2xl bg-neutral-800">
        <div className="text-center flex justify-center items-center">
          <img
            src={
              data.sprites
                ? data.sprites.other["showdown"].back_default
                : "Loading..."
            }
            alt={data.name}
            className="w-[200px] h-auto"
          />
        </div>
        <div className="">
          <h1 className="text-white text-2xl md:text-4xl lg:text-5xl font-bold capitalize">
            {data.name}
          </h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 w-full mt-8 text-sky-200 font-semibold text-xl">
            {data.types
              ? data.types.map((ele) => (
                  <div
                    key={ele.slot}
                    className="bg-sky-600 rounded-full w-auto"
                  >
                    <h1>{ele.type.name}</h1>
                  </div>
                ))
              : "Loading..."}
          </div>
          <div className="features grid grid-cols-3 gap-4 w-full mt-2 md:mt-5">
            <div>
              <h2 className="text-gray-700 font-semibold text-lg">Height</h2>
              <p className=" text-white text-xl md:text-2xl">
                {data.height / 10} m
              </p>
            </div>
            <div>
              <h2 className="text-gray-700 font-semibold text-lg md:text-xl">
                Weight
              </h2>
              <p className=" text-white text-xl md:text-2xl">
                {data.weight / 10} kg
              </p>
            </div>
            <div>
              <h2 className="text-gray-700 font-semibold text-lg md:text-xl">
                Exp.
              </h2>
              <p className=" text-white text-xl md:text-2xl">
                {data.base_experience} xp
              </p>
            </div>
          </div>
          <div className="mt-5 text-left">
            <h1 className="text-white text-lg">Abilities:-</h1>
            <div className="grid grid-cols-3 gap-2 w-full mt-3 text-white font-semibold">
              {data.abilities
                ? data.abilities.map((ele) => (
                    <div
                      key={ele.slot}
                      className="text-center bg-gray-600 rounded-full w-auto p-1"
                    >
                      <h1>{ele.ability.name}</h1>
                    </div>
                  ))
                : "Loading..."}
            </div>
          </div>
          <div className="mt-6">
            <h1 className="text-left text-blue-600 text-xl font-bold mb-4">
              Stats
            </h1>
            <div>
              {data.stats
                ? data.stats.map((stat) => (
                    <div key={stat.stat.name}>
                      <div className="uppercase flex justify-between text-white md:text-lg text-sm font-semibold">
                        <span>{stat.stat.name}</span>
                        <span>{stat.base_stat}</span>
                      </div>
                      <div className="w-full bg-gray-600 rounded-full h-2">
                        <div
                          className="h-2 bg-blue-600 rounded-full transition-all duration-500"
                          style={{ width: `${Math.min(100, stat.base_stat)}%` }}
                        ></div>
                      </div>
                    </div>
                  ))
                : "Loading.."}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PokemonDetails;
