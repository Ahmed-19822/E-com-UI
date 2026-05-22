import { EyeOff, Mail, Lock } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/');
  };

  return (
    <div className="flex flex-col min-h-screen px-6 pt-12 pb-8 bg-white">
      <div className="flex flex-col items-center mb-10">
        <div className="w-16 h-16 bg-[#c41e1e] rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-red-100">
          <svg
            className="w-10 h-10 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
            ></path>
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-[#c41e1e]">ShopEase</h1>
        <p className="text-gray-500 mt-1 font-medium">Welcome back!</p>
      </div>

      <form onSubmit={handleLogin} className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="email"
              placeholder="Enter your email"
              className="input-field pl-12"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="password"
              placeholder="Enter your password"
              className="input-field pl-12 pr-12"
              required
            />
            <EyeOff className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          </div>
        </div>

        <div className="flex justify-end">
          <Link to="/forget-password" title='Forget Password?' className="text-sm font-semibold text-gray-600 hover:text-[#c41e1e]">
            Forget Password?
          </Link>
        </div>

        <button type="submit" className="btn-primary shadow-lg shadow-red-200">
          Login
        </button>
      </form>

      <div className="relative my-8">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-200"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-4 bg-white text-gray-400 font-medium">or continue with</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button className="flex items-center justify-center gap-2 border border-gray-200 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
          <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="Google" />
          Google
        </button>
        <button className="flex items-center justify-center gap-2 border border-gray-200 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
          <img src="https://www.svgrepo.com/show/442930/apple.svg" className="w-5 h-5" alt="Apple" />
          Apple
        </button>
      </div>

      <div className="mt-auto text-center pt-8">
        <p className="text-gray-500 font-medium">
          Don't have an account?{' '}
          <Link to="/signup" className="text-[#c41e1e] font-bold">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
