import React, { useContext } from 'react';
import { RxDropdownMenu } from "react-icons/rx";
import { Link } from 'react-router';
import { AuthContext } from '../AuthOperation/AuthContext';


const Navbar = () => {
  const { userA,Emailpasslogout } = useContext(AuthContext);

  const logout = () => {
    Emailpasslogout();
  }

  return (
    <div >
      <div className="navbar  md:w-full mx-auto px-4 md:px-6 bg-brand-dark text-white ">
      
      <div className="navbar-start gap-2">
        {/* Mobile Dropdown */}
        <div className="dropdown ">
          <div tabIndex={0} role="button" className="btn btn-ghost bg-brand-dark hover:border-brand-navy  text-brand-sky">
            <RxDropdownMenu size={20} />
          </div>
          <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-10 p-2 shadow bg-brand-lapis rounded-box w-52">
            <li><a href="/">Home</a></li>
            <li><a href="/rooms">Rooms</a></li>
            {userA && <li><Link to="/mybookings">My Bookings</Link></li>}
          </ul>
        </div>
        <a className="text-xl font-bold tracking-tight cursor-pointer">
          Ocean<span className="text-brand-sky">Stay</span>
        </a>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-2">
          <li><a href="/" className="hover:text-brand-sky transition-colors">Home</a></li>
          <li><a href="/rooms" className="hover:text-brand-sky transition-colors">Rooms</a></li>
          {/* Conditional Link */}
          {userA && (
            <li><Link to="/mybookings" className="hover:text-brand-sky transition-colors">My Bookings</Link></li>
          )}
        </ul>
      </div>

      <div className="navbar-end ">
        {userA ? (
          <button onClick={logout} className="btn border-none bg-brand-lapis hover:bg-brand-navy text-white">Logout</button>) : (
          <Link to="/login"><button className="btn border-none bg-brand-lapis hover:bg-brand-navy text-white">Login</button></Link>
        )}
      </div>
    </div>
    </div>
    
  );
};

export default Navbar;