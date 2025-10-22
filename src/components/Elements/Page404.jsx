import { Link } from "react-router";

function Page404() {
  return (
    <div className="w-fit h-screen flex justify-center items-center">
      <div className="w-screen flex flex-col justify-center items-center">
        <div>
          <img
            src="https://monkeytype.com/images/monkeymeme.jpg"
            alt="monkey"
            width="auto"
          />
        </div>
        <div className="text-center m-4">
          <h1 className="text-sky-700 text-2xl font-bold ">
            404! No Such Page :(
          </h1>
          <Link to="/">
            <button className="bg-sky-500 rounded-xl w-auto m-3 p-2 text-zinc-300 font-bold">
              {"<-- Back to Home"}
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Page404;
