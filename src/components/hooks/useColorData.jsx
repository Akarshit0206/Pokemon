import { useState, useEffect } from "react";

function useColorData(color) {
  const [data, setData] = useState(null);
  useEffect(() => {
    const dataFetching = async () => {
      try {
        const res = await fetch(
          `https://pokeapi.co/api/v2/pokemon-color/${color}`,
        );
        if (!res.ok) throw new Error(`Fetching failed ${res.status}`);
        const data = await res.json();
        return data;
      } catch (error) {
        console.error(error);
        return "-999";
      }
    };

    dataFetching().then((res) => setData(res));
  }, [color]);

  return data;
}

export default useColorData;
