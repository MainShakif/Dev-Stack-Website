import { RxHamburgerMenu } from "react-icons/rx";
import logo from "../assets/logo-text.png";

const NavBar = () => {
  return (
    <nav className="border-b border-amber-100 sticky top-0 z-50">
      <div className="navbar bg-base-100 max-w-7xl mx-auto py-2">
        {/* hamburger */}
        <RxHamburgerMenu className="block md:hidden" />
        <div className="navbar-start">
          <img className="w-34 hidden md:block" src={logo} />
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 font-semibold">
            <li>
              <a className="text-[#DB2777]">Home</a>
            </li>
            <li>
              <a>Technologies</a>
            </li>
            <li>
              <a>Projects</a>
            </li>
            <li>
              <a>About </a>
            </li>
            <li>
              <a>Contact</a>
            </li>
          </ul>
        </div>
        <div className="navbar-end flex gap-5">
          <button className=" bg-white outline-0 font-bold">Sign In</button>
          <button className="btn btn-error rounded-3xl py-2 px-7.5 font-bold">
            Sign Up
          </button>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
