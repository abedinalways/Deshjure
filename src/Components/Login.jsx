import React from 'react';
import lottie from '../assets/login.json'
import Lottie from 'lottie-react';
const Login = () => {
  return (
    <div className='flex p-8 mx-auto'>
      <div className='flex-1 '>
        <form className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4 mx-auto">
          <legend className="fieldset-legend">Login</legend>

          <label className="label">Email</label>
          <input type="email" className="input" placeholder="Email" />

          <label className="label">Password</label>
          <input type="password" className="input" placeholder="Password" />

          <button className="btn btn-neutral mt-4">Login</button>
        </form>
      </div>
      <div className='flex-1 '>
        <Lottie
          animationData={lottie}
          autoPlay
          loop={true}
          className="w-[40%]"
        />
      </div>
    </div>
  );
};

export default Login;