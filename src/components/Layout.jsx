import { Outlet } from "react-router";
import { Header } from "./components.js";

function Layout() {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
}

export default Layout;
