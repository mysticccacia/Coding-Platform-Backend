import React from 'react'
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';
import { logoutUser } from '../store/Slicer/authSlice';
import { FiLogIn } from "react-icons/fi";
import { CiSettings } from "react-icons/ci";
import { CgProfile } from "react-icons/cg";

const Navbar = () => {

     const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser()).unwrap(); // triggers logout
      navigate("/login"); // redirect after logout
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <div className="navbar bg-zinc-900 shadow-sm">
  <div className="flex-1">
    <a className="px-5 font-bold text-green-700 text-2xl">CodingRoom</a>
  </div>
  <div className="flex gap-2">
    <input type="text" placeholder="Search" className="border-none bg-zinc-800 w-[300px] rounded-md px-2" />
    <div className="dropdown dropdown-end">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
        <div className="w-10 rounded-full">
          <img
            alt="Tailwind CSS Navbar component"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7VxDe4wzr6eLzRrpRXsqUl1pgSst3Q1XytA&s://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
        </div>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 font-bold rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li>
          <a className="justify-between">
           <span className='flex items-center gap-2'><CgProfile /> Profile</span>
            <span className="badge">New</span>
          </a>
        </li>
        <li><a><CiSettings /> Settings</a></li>
        <li><a onClick={handleLogout} ><FiLogIn /> Logout</a></li>
      </ul>
    </div>
  </div>
</div>
  )
}

export default Navbar