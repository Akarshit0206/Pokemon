import { useState, useEffect } from "react";

function usePokemonData(pokemon) {
  const [data, setData] = useState({});
  useEffect(() => {
    const dataFetching = async () => {
      try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`);
        if (!res.ok) throw new Error(`Fetching failed ${res.status}`);
        const data = await res.json();
        return data;
      } catch (error) {
        console.error(error);
        return "-999";
      }
    };

    dataFetching().then((res) => setData(res));
  }, [pokemon]);
  return data;
}

export default usePokemonData;
