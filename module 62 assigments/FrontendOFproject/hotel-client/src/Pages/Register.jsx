import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';
import { AuthContext } from '../AuthOperation/AuthContext';

const Register = () => {

  const {EmailPasswordRegistar} = useContext(AuthContext);

  const handleRegister = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    //const photo = e.target.photoURL.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    // Password Validation Logic
    if (password.length < 6) {
      return toast.error('Password must be at least 6 characters long.');
    }
    if (!/[A-Z]/.test(password)) {
      return toast.error('Password must contain at least one uppercase letter.');
    }
    if (!/[a-z]/.test(password)) {
      return toast.error('Password must contain at least one lowercase letter.');
    }

    EmailPasswordRegistar(email, password)
    .then(res=>{
       console.log(res)
      toast.success(`Account created for ${name}!`)
    })
    .catch(error=>{
      console.log(error)
      toast.error(error.message)
    })

    // // If validation passes
    // toast.success(`Account created for ${name}!`);
    // console.log({ name, photo, email, password });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12">
      <Toaster position="top-right" />
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 border-t-4 border-[var(--color-brand-lapis)]">
        <h2 className="text-3xl font-bold text-[var(--color-brand-dark)] text-center mb-6">Register</h2>
        
        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Full Name</label>
            <input name="name" type="text" required className="mt-1 w-full px-4 py-2 border rounded-md focus:ring-[var(--color-brand-sky)] outline-none" placeholder="John Doe" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Photo URL</label>
            <input name="photoURL" type="text" required className="mt-1 w-full px-4 py-2 border rounded-md focus:ring-[var(--color-brand-sky)] outline-none" placeholder="https://image.link" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input name="email" type="email" required className="mt-1 w-full px-4 py-2 border rounded-md focus:ring-[var(--color-brand-sky)] outline-none" placeholder="name@example.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input name="password" type="password" required className="mt-1 w-full px-4 py-2 border rounded-md focus:ring-[var(--color-brand-sky)] outline-none" placeholder="••••••••" />
          </div>
          
          <button className="w-full bg-[var(--color-brand-lapis)] hover:bg-[var(--color-brand-navy)] text-white py-2 rounded-md transition-colors font-semibold mt-2">
            Create Account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Already have an account? <Link to="/login" className="text-[var(--color-brand-navy)] font-bold hover:underline">Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;