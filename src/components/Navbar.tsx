const Navbar = () => {
  return (
    <main className="border-b border-dotted border-(--color-border) z-50 w-screen h-[6vh] top-0 fixed bg-black/10 backdrop-blur-sm justify-center flex items-center ">
      <section className=" w-full sm:w-full md:w-full lg:w-[78vw] xl:w-[66vw] 2xl:w-[45vw] h-full px-2 text-header">
        <div className="lg:border h-full lg:border-t-0 px-3 lg:border-b-0 lg:border-dotted border-(--color-border) flex justify-start items-center">
          <p className="text-amber-50">VTSL</p>
        </div>
      </section>
    </main>
  );
};

export default Navbar;
