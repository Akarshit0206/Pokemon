import { useRef, useState } from "react";
import { ByAbilityCards } from "../components.js";
import { NavLink } from "react-router";

function ByAbility() {
  const inputRef = useRef(null);
  const [userInput, setUserInput] = useState("blaze");
  const [canRender, setCanRender] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (inputRef.current.value.trim() != "") {
      setCanRender(true);
      setUserInput(inputRef.current.value);
    }
  }
  return (
    <div className="flex justify-center items-center">
      <div className="w-full h-auto flex justify-center items-center flex-col m-10">
        <form className="w-full h-auto flex justify-center items-center">
          <div className="w-6/10 h-auto m-3 flex justify-center items-center">
            <input
              type="text"
              ref={inputRef}
              placeholder="Enter Pokemon Ability"
              className="bg-white w-3/5 h-auto text-xl rounded-l-lg p-2 border-none"
            />
            <button
              type="submit"
              className="w-auto text-xl rounded-r-lg bg-orange-400 py-2 p-2 text-white font-bold"
              onClick={handleSubmit}
            >
              <img
                src="https://www.freeiconspng.com/uploads/search-icon-png-14.png"
                width="28"
                alt="Search Size Icon"
              />
            </button>
          </div>
        </form>
        <div className="w-full">
          {canRender ? (
            <ByAbilityCards ability={userInput} />
          ) : (
            <div className="flex justify-center align-center">
              <img
                src="https://www.freeiconspng.com/uploads/render-pokemon-png-1.png"
                width="350"
                alt="pikachu transparent hd"
                className="mt-10"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
export default ByAbility;
