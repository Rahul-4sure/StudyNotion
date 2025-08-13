import { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, ArrowRight, Github, Chrome } from 'lucide-react';

export default function CreativeLoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const [formdata, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleSubmit = () => {
    console.log(formdata);
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-800">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-gray-600 rounded-full mix-blend-screen filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-gray-500 rounded-full mix-blend-screen filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-gray-700 rounded-full mix-blend-screen filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-2 h-2 bg-white rounded-full opacity-10 animate-pulse`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-md">
          {/* Main login card */}
          <div className="backdrop-blur-lg bg-black/40 rounded-3xl border border-gray-700/50 shadow-2xl p-8 relative overflow-hidden">
            {/* Card glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-gray-800/10 to-gray-600/10 rounded-3xl blur-xl"></div>
            
            <div className="relative z-10">
              {/* Logo/Brand */}
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-gray-700 to-gray-600 rounded-full mb-4 shadow-lg border border-gray-600/30">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <div className="w-4 h-4 bg-gradient-to-r from-gray-700 to-gray-500 rounded-full"></div>
                  </div>
                </div>
                <h1 className="text-3xl font-bold  mb-2 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                  Welcome Back
                </h1>
                <p className="text-gray-400">Sign in to continue your journey</p>
              </div>

              {/* Login Form */}
              <div className="space-y-6">
                {/* Email Field */}
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-500" />
                  </div>
                  <input
                    type="email"
                    value={formdata.email}
                    onChange={(e) => setFormData({ ...formdata, email: e.target.value })}
                    placeholder="Enter your email"
                    className="w-full pl-12 pr-4 py-4 bg-black/30 backdrop-blur-md border border-gray-700/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent transition-all duration-300 hover:bg-black/40 hover:border-gray-600/50"
                    required
                  />
                </div>

                {/* Password Field */}
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-500" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={formdata.password}
                    onChange={(e) => setFormData({ ...formdata, password: e.target.value })}
                    placeholder="Enter your password"
                    className="w-full pl-12 pr-12 py-4 bg-black/30 backdrop-blur-md border border-gray-700/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent transition-all duration-300 hover:bg-black/40 hover:border-gray-600/50"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-500 hover:text-gray-300 transition-colors"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>

                Remember me and Forgot password
                <div className="flex items-center justify-between text-sm">
                  {/* <label className="flex items-center text-gray-400 hover:text-gray-300 cursor-pointer">
                    <input type="checkbox" className="sr-only" />
                    <div className="relative">
                      <div className="w-4 h-4 bg-black/50 rounded border border-gray-600/50"></div>
                      <div className="absolute inset-0 w-4 h-4 bg-gray-600 rounded opacity-0 peer-checked:opacity-100 transition-opacity"></div>
                    </div>
                    <span className="ml-2">Remember me</span>
                  </label> */}
                  <a href="#" className="text-gray-300 hover:text-white transition-colors">
                    Forgot password?
                  </a>
                </div>

                {/* Login Button */}
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={isLoading}
                  className="w-full group relative bg-gradient-to-r from-gray-800 to-gray-700 text-white py-4 px-6 rounded-xl font-semibold shadow-lg hover:shadow-xl hover:from-gray-700 hover:to-gray-600 transform hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 focus:ring-offset-transparent disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none border border-gray-600/30"
                >
                  <span className="flex items-center justify-center">
                    {isLoading ? (
                      <div className="w-6 h-6 border-2 border-gray-400/30 border-t-gray-200 rounded-full animate-spin"></div>
                    ) : (
                      <>
                        Log In
                        <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </span>
                </button>
              </div>

              {/* Divider */}
              <div className="flex items-center my-6">
                <div className="flex-1 border-t border-gray-700/50"></div>
                <div className="px-4 text-gray-500 text-sm">Or continue with</div>
                <div className="flex-1 border-t border-gray-700/50"></div>
              </div>

              {/* Social Login */}
              <div className="grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center px-4 py-3 bg-black/30 backdrop-blur-md border border-gray-700/50 rounded-xl text-white hover:bg-black/40 hover:border-gray-600/50 transition-all duration-300 group">
                  <Github className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" />
                  GitHub
                </button>
                <button className="flex items-center justify-center px-4 py-3 bg-black/30 backdrop-blur-md border border-gray-700/50 rounded-xl text-white hover:bg-black/40 hover:border-gray-600/50 transition-all duration-300 group">
                  <Chrome className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" />
                  Google
                </button>
              </div>

              {/* Sign up link */}
              <div className="text-center mt-6">
                <p className="text-gray-400">
                  Don't have an account?{' '}
                  <a href="#" className="text-gray-300 hover:text-white font-semibold transition-colors hover:underline">
                    Sign up now
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Bottom floating elements */}
          <div className="flex justify-center mt-8 space-x-2">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="w-2 h-2 bg-gray-500/50 rounded-full animate-pulse"
                style={{ animationDelay: `${i * 0.3}s` }}
              ></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}