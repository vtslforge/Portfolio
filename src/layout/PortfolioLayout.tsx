import { Suspense, lazy } from "react";
import Loader from "../components/Loader";

const Navbar = lazy(() => import("../components/Navbar"));
const HomePage = lazy(() => import("../pages/HomePage"));

const PortfolioLayout = () => {
  return (
    <main className="h-screen w-screen flex justify-center text-(--color-bold-text) leading-relaxed">
      <Suspense fallback={<Loader/>}>
        <Navbar />
        <section className="w-full sm:w-full md:w-full lg:w-[78vw] xl:w-[66vw] 2xl:w-[45vw] p-2 pt-0 mt-[6vh]">
          <HomePage />
        </section>
      </Suspense>
    </main>
  );
};

export default PortfolioLayout;
