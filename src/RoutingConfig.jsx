import React from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import {
  Layout,
  Home,
  ByName,
  ByAbility,
  ByColor,
  PokemonDetails,
  PokemonCard,
  Page404,
} from "./components/components.js";

function RoutingConfig() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element=<Layout />>
          <Route path="" element=<Home /> />
          <Route path="home" element=<Home /> />
          <Route path="data/:pokemonName" element=<PokemonDetails /> />
          <Route path="search-by-name" element=<ByName /> />
          <Route path="search-by-ability" element=<ByAbility /> />
          <Route path="search-by-color" element=<ByColor /> />
        </Route>
        <Route path="*" element=<Page404 /> />
      </Routes>
    </BrowserRouter>
  );
}

export default RoutingConfig;
