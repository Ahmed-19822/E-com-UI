import { EyeOff } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Signup = () => {
  const navigate = useNavigate();

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/');
  };

  return (
    <div className="flex flex-col min-h-screen px-6 pt-12 pb-8 bg-white">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900">Create Account</h1>
        <p className="text-gray-500 mt-1 font-medium">Welcome! Please sign up to continue</p>
      </div>

      <form onSubmit={handleSignup} className="space-y-5">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            className="input-field"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            className="input-field"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
          <div className="relative">
            <input
              type="password"
              placeholder="Create a password"
              className="input-field pr-12"
              required
            />
            <EyeOff className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Confirm Password</label>
          <div className="relative">
            <input
              type="password"
              placeholder="Confirm your password"
              className="input-field pr-12"
              required
            />
            <EyeOff className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          </div>
        </div>

        <div className="flex items-start gap-3 py-2">
          <input
            type="checkbox"
            className="mt-1 w-4 h-4 text-[#c41e1e] border-gray-300 rounded focus:ring-[#c41e1e]"
            id="terms"
            required
          />
          <label htmlFor="terms" className="text-sm text-gray-500 leading-tight">
            I agree to the <span className="text-gray-900 font-semibold">Terms & Conditions</span> and <span className="text-gray-900 font-semibold">Privacy Policy</span>
          </label>
        </div>

        <button type="submit" className="btn-primary shadow-lg shadow-red-200 mt-4">
          Sign Up
        </button>
      </form>

      <div className="mt-auto text-center pt-8">
        <p className="text-gray-500 font-medium">
          Already have an account?{' '}
          <Link to="/login" className="text-[#c41e1e] font-bold">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
