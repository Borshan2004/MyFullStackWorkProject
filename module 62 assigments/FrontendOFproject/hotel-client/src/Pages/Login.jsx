import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';
import { AuthContext } from '../AuthOperation/AuthContext';

const Login = () => {

  const {EmailPasswordLogin,LoginwithGoogle}= useContext(AuthContext)

  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    console.log(password,email)

    EmailPasswordLogin(email,password)
    .then(res=>{
      console.log(res);
      toast.success('Welcome back to OceanStay!');


    })

    // Logic for Firebase/Node backend goes here
    
  };
 

  const handleGoogleLogin = () => {
    LoginwithGoogle()
    .then(res=>{
      console.log(res);
      toast.success('Logging in with Google...');
    })
    .catch(error=>{
      console.log(error);
      toast.error(error.message);
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <Toaster position="top-right" />
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 border-t-4 border-brand-navy">
        <h2 className="text-3xl font-bold text-brand-dark text-center mb-6">Login</h2>
        
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Email Address</label>
            <input 
              name="email" 
              type="email" 
              required 
              className="mt-1 w-full px-4 py-2 border rounded-md focus:ring-[var(--color-brand-lapis)] focus:border-[var(--color-brand-lapis)] outline-none"
              placeholder="ocean@stay.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input 
              name="password" 
              type="password" 
              required 
              className="mt-1 w-full px-4 py-2 border rounded-md focus:ring-[var(--color-brand-lapis)] focus:border-[var(--color-brand-lapis)] outline-none"
              placeholder="••••••••"
            />
          </div>
          <button className="w-full bg-[var(--color-brand-navy)] hover:bg-[var(--color-brand-dark)] text-white py-2 rounded-md transition-colors font-semibold">
            Sign In
          </button>
        </form>

        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-gray-300"></span></div>
            <div className="relative flex justify-center text-sm"><span className="px-2 bg-white text-gray-500">Or continue with</span></div>
          </div>
          <button 
            onClick={handleGoogleLogin}
            className="mt-4 w-full flex justify-center items-center gap-2 border border-gray-300 py-2 rounded-md hover:bg-gray-50 transition-all"
          >
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/1280px-Google_2015_logo.svg.png" alt="google" className="w-20 h-5" />
           
          </button>
        </div>

        <p className="mt-8 text-center text-sm text-gray-600">
          New to OceanStay? <Link to="/register" className="text-[var(--color-brand-lapis)] font-bold hover:underline">Create an account</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;