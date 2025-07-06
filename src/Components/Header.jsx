import React from 'react';
import logo from '../assets/DeshJure.png'
const Header = () => {
  return (
    <div className="navbar px-10 mx-auto text-black bg-white shadow-sm rounded-xl">
      <img src={logo} />
      <a className="font-bold text-xl font-[sora]">DeshJure</a>
    </div>
  );
};

export default Header;