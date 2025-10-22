import { NavLink } from "react-router";
import ash from "../../assets/ash.png";
import charmander from "../../assets/charmander.png";

function Header() {
  return (
    <div className="flex justify-center items-center">
      <div className="container flex flex-wrap w-4/5">
        <div className="flex flex-wrap rounded-2xl p-2 pr-6 mx-auto w-full shadow-md shadow-red-400 ">
          <div className="logo mx-auto sm:my-auto md:mx-5">
            <NavLink to="/">
              <img
                className="w-50 h-auto mt-5 mx-auto"
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/International_Pok%C3%A9mon_logo.svg/404px-International_Pok%C3%A9mon_logo.svg.png"
                alt="Pokemon"
              />
            </NavLink>
          </div>
          <div className="flex flex-grow flex-col justify-evenly uppercase w-auto mt-3 rounded-xl p-1 px-7 mb-2">
            <h3 className="font-semibold text-xl text-slate-400 decoration-solid decoration-red-400 mx-auto mb-2">
              Search Pokemon by:-
            </h3>
            <div>
              <nav className="flex flex-wrap align-center justify-evenly border-red-700 w-full decoration-solid rounded-b-2xl text-yellow-100 ">
                <NavLink to="/" className="group">
                  <div className=" text-center w-auto  p-2 border-2 border-neutral-500 shadow-stone-300 hover:bg-yellow-500 hover:border-red-700 rounded-xl m-3 group-[.active]:bg-orange-500 group-[.active]:shadow-sm">
                    <img
                      src="https://www.freeiconspng.com/uploads/pokemon-ball-png-1.png"
                      alt="Pokemon ball png"
                      className="w-10 m-2"
                    />
                    <h3>Home</h3>
                  </div>
                </NavLink>
                <NavLink to="search-by-name" className="group">
                  <div className=" text-center w-auto  p-2 border-2 border-neutral-500 shadow-stone-300 hover:bg-yellow-500 hover:border-red-700 rounded-xl m-3 group-[.active]:bg-orange-500 group-[.active]:shadow-sm">
                    <img
                      src="https://www.freeiconspng.com/uploads/pikachu-transparent-17.png"
                      alt=" Pikachu png"
                      className="w-10 m-2"
                    />
                    <h3>Name</h3>
                  </div>
                </NavLink>
                <NavLink to="search-by-ability" className="group">
                  <div className=" text-center w-auto  p-2 border-2 border-neutral-500 shadow-stone-300 hover:bg-yellow-500 hover:border-red-700 rounded-xl m-3 group-[.active]:bg-orange-500 group-[.active]:shadow-sm">
                    <img
                      src={charmander}
                      alt=" charmender png"
                      className="w-10 m-2"
                    />
                    <h3>Ability</h3>
                  </div>
                </NavLink>
                <NavLink to="search-by-color" className="group">
                  <div className=" text-center w-auto  p-2 border-2 border-neutral-500 shadow-stone-300 hover:bg-yellow-500 hover:border-red-700 rounded-xl m-3 group-[.active]:bg-orange-500 group-[.active]:shadow-sm">
                    <img src={ash} alt=" ash png" className="w-10 m-2" />
                    <h3>Color</h3>
                  </div>
                </NavLink>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;
