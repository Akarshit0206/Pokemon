import { useState, useEffect } from "react";

function useAbilityData(ability) {
  const [data, setData] = useState(null);
  useEffect(() => {
    const dataFetching = async () => {
      try {
        const res = await fetch(`https://pokeapi.co/api/v2/ability/${ability}`);
        if (!res.ok) throw new Error(`Fetching failed ${res.status}`);
        const data = await res.json();
        return data;
      } catch (error) {
        console.error(error);
        return "-999";
      }
    };

    dataFetching().then((res) => setData(res));
  }, [ability]);

  return data;
}

export default useAbilityData;
