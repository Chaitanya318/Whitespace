
function Navbar() {
  return (
    <nav className="mx-auto flex max-w-340 flex-wrap items-center justify-between gap-5 px-6 py-6 text-white lg:px-10">

      
    <div className="flex items-center">
    <img
    src="/logo.png"
    alt="Whitepace Logo"
    className="h-7 w-auto object-contain"
    />
   </div>

      <div className="flex flex-wrap items-center gap-6 text-sm">
        <a href="#products">Products ⏷</a>
        <a href="#solutions">Solutions ⏷</a>
        <a href="#resources">Resources ⏷</a>
        <a href="#pricing">Pricing ⏷</a>
      </div>

      <div className="flex items-center gap-3">
        <button className="rounded-md bg-yellow-200 px-6 py-3 text-sm text-blue-950">
          Login
        </button>

        <button className="rounded-md bg-sky-500 px-5 py-3 text-sm text-white hover:bg-sky-600">
          Try Whitepace free →
        </button>
      </div>

    </nav>
  );
}

export default Navbar;
