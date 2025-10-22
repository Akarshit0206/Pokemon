import { useState, useEffect } from "react";

function usePokemonData() {
  const [pokeData, setPokeData] = useState([]);

  useEffect(() => {
    const pokemons = [];
    const added = new Set();
    while (pokemons.length != 40) {
      const randomNo = Math.floor(Math.random() * 898 + 1);
      if (!added.has(randomNo)) pokemons.push(randomNo);
      added.add(randomNo);
    }
    const dataFetching = pokemons.map(async (pokemon) => {
      try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`);
        if (!res.ok) throw new Error("Faild to fetch data");
        const data = await res.json();
        return data;
      } catch (error) {
        console.error(error);
        return "Invalid url";
      }
    });
    const dataSaving = async () => {
      const allData = await Promise.all(dataFetching);
      setPokeData(allData);
    };
    dataSaving();
  }, []);

  return pokeData;
}

export default usePokemonData;
