import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

const Layout = () => {
  return (
    <div className=" relative flex flex-col min-h-screen h-full w-full overflow-auto">
      <Navbar />
      <main className=" mt-20 flex-grow p-4 lg:p-8 h-full w-full overflow-hidden flex flex-col gap-5 md:gap-10">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
