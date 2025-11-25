import { Link } from "react-router-dom";
import { useState } from "react";
import { GiTreeBranch } from "react-icons/gi";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-green-900 text-white px-6 py-3">
      <div className="flex justify-between items-center">
        <div className="flex gap-3">
          <GiTreeBranch className="font-bold text-4xl border" />
          <p className="font-bold text-2xl">GardenHub</p>
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)}>
          ☰
        </button>

        <ul
          className={`md:flex md:space-x-6 ${
            open ? "block" : "hidden"
          } mt-3 md:mt-0`}
        >
          <li>
            <Link to="/" className="hover:text-gray-200  text-xl">Home</Link>
          </li>
          <li>
            <Link to="/about" className="hover:text-gray-200  text-xl">About</Link>
          </li>
          <li>
            <Link to="/services" className="hover:text-gray-200  text-xl">Services</Link>
          </li>
          <li>
            <Link to="/gallery" className="hover:text-gray-200 text-xl">Gallery</Link>
          </li>
          <li>
            <Link to="/contact" className="hover:text-gray-200 text-xl ">Contact</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
