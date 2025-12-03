import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <nav className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">

        <div className="text-xl font-semibold text-gray-800">
          Employee Leave System
        </div>

        <button
          className="md:hidden text-gray-700"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

        <ul className="hidden md:flex gap-6 text-gray-700">
          <li className="cursor-pointer hover:text-blue-600" onClick={() => scrollTo("home")}>Home</li>
          <li className="cursor-pointer hover:text-blue-600" onClick={() => scrollTo("about")}>About</li>
          <li className="cursor-pointer hover:text-blue-600" onClick={() => scrollTo("contact")}>Contact</li>
        </ul>
      </div>

      {open && (
        <ul className="md:hidden bg-white border-t shadow-inner px-4 py-3 space-y-3 text-gray-700">
          <li onClick={() => scrollTo("home")}>Home</li>
          <li onClick={() => scrollTo("about")}>About</li>
          <li onClick={() => scrollTo("contact")}>Contact</li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
