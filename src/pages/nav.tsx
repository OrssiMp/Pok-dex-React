import {  Link } from "react-router-dom";
const Nav: FunctionComponent=({children})=>{
    return(
              <div>
        <nav className="flex ">
          <Link to="/">Home</Link>
          {children}
          {/* {POKEMONS.map(p => (
            <Link to={"pokemons/"+p.id} className="flex gap- bg-red-500 w-full">pok-{p.name}</Link>
          ))} */}
        </nav>
      </div>
    )
}
export default Nav