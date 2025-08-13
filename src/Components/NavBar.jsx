import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "../assets/Logo.svg"
import toast from "react-hot-toast";

const Navbar = () => {

 const[logincheck,setloginCheck] = useState(false);


  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-black shadow-md px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        <div className="text-2xl font-bold text-blue-600">
          <Link to={'/'}>
            <img src={Logo} alt="" />
          </Link>
        </div>

        
        <ul className="hidden md:flex gap-8 text-white font-medium text-lg">
          <li className="hover:text-blue-600 cursor-pointer"><Link to={'/'}>Home</Link></li>
          <li className="hover:text-blue-600 cursor-pointer"><Link to={'/About'}>About</Link></li>
          <li className="hover:text-blue-600 cursor-pointer"><Link to={'/Contact'}>Contact</Link></li>
        </ul>

        
        <div className="hidden md:flex gap-4">

          { !logincheck &&
            <Link to={'/Login'}>
          <button
               
          className="px-4 py-2 border border-blue-600 text-white rounded-md hover:bg-blue-50 hover:text-black transition bg-blue-600 ">Log in</button>
          </Link>
          }

          { !logincheck &&
          <Link to={'/Signup'}>
          <button
           className="px-4 py-2 border border-blue-600 text-white rounded-md hover:bg-blue-50 hover:text-black transition bg-blue-600 ">Sign up</button>
          </Link>
          }
         
          { logincheck &&
          <Link to={'/'}>
          <button

          className="px-4 py-2 border border-blue-600 text-white rounded-md hover:bg-blue-50 hover:text-black transition bg-blue-600 ">Log Out</button>
          </Link>
          }

          { logincheck &&
          <Link to={'/Dashboard'}>
          <button className="px-4 py-2 border border-blue-600 text-white rounded-md hover:bg-blue-50 hover:text-black transition bg-blue-600 ">Dashboard</button>
          </Link>
          }
        </div>

        
        <div className="md:hidden">
          <button 
          className="bg-white"
          onClick={toggleMenu}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      
      {isOpen && (
        <div className="md:hidden mt-4 space-y-4 text-center">
          <ul className="flex flex-col gap-4 text-white text-lg font-medium">
            <li className="hover:text-blue-600 cursor-pointer"><Link to={'/'}>Home</Link></li>
            <li className="hover:text-blue-600 cursor-pointer"><Link to={'/'}>About</Link></li>
            <li className="hover:text-blue-600 cursor-pointer"><Link to={'/'}>Contact</Link></li>
          </ul>
          <div className="flex flex-col gap-3 px-6 mt-4">
            <button className="py-2 border border-blue-600 text-blue-600 rounded-md hover:bg-blue-50 transition">
              <Link to={'/Login'}>Login</Link>
            </button>
            <button className="py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
              <Link to={'/Signup'}>Signup</Link>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
