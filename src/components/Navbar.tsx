import { NavLink } from "react-router";
import { GoHome } from "react-icons/go";
import { TbBrandBlogger } from "react-icons/tb";

const Navbar = () => {
  const linkClassName = ({ isActive }: { isActive: boolean }) =>
    `inline-flex h-12 items-center justify-center rounded-full  cursor-pointer ${
      isActive
        ? "bg-amber-50/60 text-black"
        : ""
    }`;

  return (
    <main className="fixed bottom-10 left-1/2 -translate-x-1/2 z-100 bg-[#1b1b1b] rounded-full">
      <div className="flex w-fit p-2 gap-2 justify-center items-center">
        <NavLink
          to="/"
          end
          className={({ isActive }) => `${linkClassName({ isActive })} w-36`}
        >
          <span className="flex items-center justify-between w-full rounded-full gap-1">
            <div className="h-10  bg-amber-50/80 text-black ml-1 w-10 rounded-full flex justify-center items-center">
              <GoHome />
            </div>
            <div className="h-10 w-20 mr-1 overflow-hidden rounded-full">
              <video
                src="po4.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="h-full w-full object-cover"
              />
            </div>
          </span>
        </NavLink>
        <NavLink
          to="/blog"
          className={({ isActive }) => `${linkClassName({ isActive })} w-12`}
        >
          <TbBrandBlogger />
        </NavLink>
      </div>
    </main>
  );
};

export default Navbar;
