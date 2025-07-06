import React from 'react';
import { Outlet } from 'react-router';
import Header from '../Components/Header';

const AuthLayout = () => {
  return (
    <div className='bg-gray-400 min-h-screen'>
      <Header/>
      <Outlet/>
    </div>
  );
};

export default AuthLayout;