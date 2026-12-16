import { Outlet } from "react-router";
import Navbar from "./components/Navbar";

const Layout = () => {
  return (
    <main className="h-screen w-screen flex justify-center text-(--color-bold-text) leading-relaxed">
      <section className="w-full sm:w-full md:w-full lg:w-[78vw] xl:w-[66vw] 2xl:w-[45vw] p-2 pt-0">
        <Navbar />
        <Outlet />
      </section>
    </main>
  );
};

export default Layout;


