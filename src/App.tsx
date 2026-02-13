// import React from "react";

// export default class App extends React.Component {
//    name:string ="React"
//    render(): React.ReactNode {
//      return <h1>hello avec class {this.name}</h1>
//    }
// }
import { type FunctionComponent } from "react";
import "./App.css";
import PokemonList from "./pages/pokemon-list";
import { BrowserRouter as Router, Route, Routes as Switch, Link } from "react-router-dom";
import PokemonDetail from "./pages/pokemon-detail";
import PageNotFound from "./pages/404";
import PokemonEdit from "./pages/pokemon-edit";
// import POKEMONS from "./models/mock-pokemon";
// import PokemonDetail from "./pages/pokemon-detail";




/**
 * Composant racine du Pokédex.
 *
 * Affiche le titre de l'application ainsi que
 * le nombre de pokémons disponibles dans la liste `POKEMONS`.
 *
 * @returns Le JSX représentant la page principale.
 */
const App: FunctionComponent = () => {
  return (
    <Router>
      <div>
        <nav className="flex ">
          <Link to="/">Home</Link>
          {/* {POKEMONS.map(p => (
            <Link to={"pokemons/"+p.id} className="flex gap- bg-red-500 w-full">pok-{p.name}</Link>
          ))} */}
        </nav>
      </div>
      {/**
       * routage 
       * @example
       * <BrowserRoutes>
       * <Routes>
      *   <Route index element={<StepOne />} />
          <Route path="step-2" element={<StepTwo />} />
          <Route path="step-3" element={<StepThree />} />
        </Routes>
        </BrowserRoutes>

       */}
      <Switch>
        <Route path="/" element={<PokemonList />} />
        <Route path="/pokemons/:id" element={<PokemonDetail />} />
        <Route path="/pokemons/edit/:id" element={<PokemonEdit/>}/>
        <Route path="*" element={<PageNotFound />} />
      </Switch>
    </Router>
  );
};

export default App;
