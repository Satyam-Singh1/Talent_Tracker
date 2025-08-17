import React, { useState } from 'react';
import { useAuthStore } from '../Store/authStore';
import { Eye, EyeOff, Users, Briefcase, BarChart3, Building2, Mail, Lock, User, Phone, Zap, Shield, TrendingUp } from 'lucide-react';

const LoginPage = () => {
  const { login, signup } = useAuthStore(); // ✅ Added store functions
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    role: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // ✅ Handle Input
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };
  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!isLogin) {
      if (!formData.firstName) newErrors.firstName = 'First name is required';
      if (!formData.lastName) newErrors.lastName = 'Last name is required';
      if (!formData.company) newErrors.company = 'Company is required';
      if (!formData.role) newErrors.role = 'Role is required';
      if (!formData.confirmPassword) {
        newErrors.confirmPassword = 'Please confirm your password';
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      if (isLogin) {
        await login(formData);
      } else {
        await signup(formData); 
      }
    } catch (error) {
      console.error("Auth error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 flex relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-blue-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-full blur-3xl animate-ping"></div>
      </div>

      {/* Left side branding */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 text-white relative z-10">
        {/* Header */}
        <div>
          <div className="flex items-center space-x-4 mb-16 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-2xl blur opacity-75 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative bg-gradient-to-r from-purple-500 to-cyan-500 p-4 rounded-2xl border border-white/10">
                <Building2 className="w-10 h-10 text-white" />
              </div>
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                TalentTracker
              </h1>
              <p className="text-purple-300/80 text-sm font-medium">Next-Gen ATS Platform</p>
            </div>
          </div>

          <div className="space-y-8">
            <h2 className="text-5xl font-bold leading-tight">
              Transform Your
              <br />
              <span className="bg-gradient-to-r from-purple-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Hiring Journey
              </span>
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed max-w-md">
              Streamline recruitment with AI-powered insights, advanced analytics, and seamless candidate management.
            </p>
          </div>
        </div>

        {/* Features */}
        <div className="space-y-6">
          <div className="flex items-center space-x-4 group cursor-pointer">
            <div className="p-3 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-xl border border-purple-500/20 group-hover:border-purple-500/40 transition-colors">
              <Zap className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white">Lightning Fast</h3>
              <p className="text-gray-400 text-sm">Instant candidate screening & matching</p>
            </div>
          </div>
          <div className="flex items-center space-x-4 group cursor-pointer">
            <div className="p-3 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-xl border border-cyan-500/20 group-hover:border-cyan-500/40 transition-colors">
              <Shield className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white">Secure & Compliant</h3>
              <p className="text-gray-400 text-sm">Enterprise-grade security standards</p>
            </div>
          </div>
          <div className="flex items-center space-x-4 group cursor-pointer">
            <div className="p-3 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl border border-blue-500/20 group-hover:border-blue-500/40 transition-colors">
              <TrendingUp className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white">Data-Driven</h3>
              <p className="text-gray-400 text-sm">Advanced analytics & reporting</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right side Auth Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 relative z-10">
        <div className="w-full max-w-md">
          {/* Glassmorphism card */}
          <div className="relative group">
            {/* Card glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600/50 via-cyan-600/50 to-purple-600/50 rounded-3xl blur opacity-25 group-hover:opacity-40 transition-opacity"></div>
            
            <div className="relative bg-gray-900/40 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/10">
              {/* Toggle */}
              <div className="flex mb-8 bg-gray-800/50 rounded-2xl p-1 border border-gray-700/50">
                <button
                  onClick={() => setIsLogin(true)}
                  className={`flex-1 py-3 px-6 rounded-xl text-sm font-semibold transition-all duration-300 ${
                    isLogin 
                      ? 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white shadow-lg shadow-purple-500/25' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Sign In
                </button>
                <button
                  onClick={() => setIsLogin(false)}
                  className={`flex-1 py-3 px-6 rounded-xl text-sm font-semibold transition-all duration-300 ${
                    !isLogin 
                      ? 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white shadow-lg shadow-purple-500/25' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Sign Up
                </button>
              </div>

              {/* Form */}
              <div className="space-y-5">
                {!isLogin && (
                  <>
                    {/* First + Last Name */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="relative group">
                          <User className="w-5 h-5 text-gray-400 absolute left-4 top-4 group-focus-within:text-purple-400 transition-colors" />
                          <input
                            type="text"
                            name="firstName"
                            placeholder="First Name"
                            value={formData.firstName}
                            onChange={handleInputChange}
                            className="w-full pl-12 pr-4 py-4 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:border-purple-500/50 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all backdrop-blur-sm"
                          />
                        </div>
                        {errors.firstName && <p className="text-red-400 text-sm mt-1 ml-1">{errors.firstName}</p>}
                      </div>
                      <div>
                        <div className="relative group">
                          <User className="w-5 h-5 text-gray-400 absolute left-4 top-4 group-focus-within:text-purple-400 transition-colors" />
                          <input
                            type="text"
                            name="lastName"
                            placeholder="Last Name"
                            value={formData.lastName}
                            onChange={handleInputChange}
                            className="w-full pl-12 pr-4 py-4 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:border-purple-500/50 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all backdrop-blur-sm"
                          />
                        </div>
                        {errors.lastName && <p className="text-red-400 text-sm mt-1 ml-1">{errors.lastName}</p>}
                      </div>
                    </div>

                    {/* Phone */}
                    <div className="relative group">
                      <Phone className="w-5 h-5 text-gray-400 absolute left-4 top-4 group-focus-within:text-cyan-400 transition-colors" />
                      <input
                        type="text"
                        name="phone"
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full pl-12 pr-4 py-4 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:border-cyan-500/50 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 transition-all backdrop-blur-sm"
                      />
                    </div>

                    {/* Company */}
                    <div className="relative group">
                      <Building2 className="w-5 h-5 text-gray-400 absolute left-4 top-4 group-focus-within:text-blue-400 transition-colors" />
                      <input
                        type="text"
                        name="company"
                        placeholder="Company Name"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="w-full pl-12 pr-4 py-4 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:border-blue-500/50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all backdrop-blur-sm"
                      />
                    </div>
                    {errors.company && <p className="text-red-400 text-sm mt-1 ml-1">{errors.company}</p>}

                    {/* Role */}
                    <div className="relative group">
                      <Briefcase className="w-5 h-5 text-gray-400 absolute left-4 top-4 group-focus-within:text-green-400 transition-colors" />
                      <input
                        type="text"
                        name="role"
                        placeholder="Job Title"
                        value={formData.role}
                        onChange={handleInputChange}
                        className="w-full pl-12 pr-4 py-4 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:border-green-500/50 focus:outline-none focus:ring-2 focus:ring-green-500/20 transition-all backdrop-blur-sm"
                      />
                    </div>
                    {errors.role && <p className="text-red-400 text-sm mt-1 ml-1">{errors.role}</p>}
                  </>
                )}

                {/* Email */}
                <div className="relative group">
                  <Mail className="w-5 h-5 text-gray-400 absolute left-4 top-4 group-focus-within:text-purple-400 transition-colors" />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full pl-12 pr-4 py-4 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:border-purple-500/50 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all backdrop-blur-sm"
                  />
                </div>
                {errors.email && <p className="text-red-400 text-sm mt-1 ml-1">{errors.email}</p>}

                {/* Password */}
                <div className="relative group">
                  <Lock className="w-5 h-5 text-gray-400 absolute left-4 top-4 group-focus-within:text-cyan-400 transition-colors" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full pl-12 pr-12 py-4 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:border-cyan-500/50 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 transition-all backdrop-blur-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-4 text-gray-400 hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {errors.password && <p className="text-red-400 text-sm mt-1 ml-1">{errors.password}</p>}

                {/* Confirm Password */}
                {!isLogin && (
                  <div className="relative group">
                    <Lock className="w-5 h-5 text-gray-400 absolute left-4 top-4 group-focus-within:text-blue-400 transition-colors" />
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      name="confirmPassword"
                      placeholder="Confirm Password"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      className="w-full pl-12 pr-12 py-4 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:border-blue-500/50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all backdrop-blur-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-4 top-4 text-gray-400 hover:text-white transition-colors"
                    >
                      {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                )}
                {errors.confirmPassword && <p className="text-red-400 text-sm mt-1 ml-1">{errors.confirmPassword}</p>}

                {/* Submit Button */}
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={isLoading}
                  className="relative w-full py-4 mt-8 group overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-xl opacity-90 group-hover:opacity-100 transition-opacity"></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-xl blur group-hover:blur-md transition-all"></div>
                  <span className="relative z-10 text-white font-semibold text-lg">
                    {isLoading ? (
                      <div className="flex items-center justify-center space-x-2">
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        <span>Processing...</span>
                      </div>
                    ) : (
                      isLogin ? 'Sign In' : 'Create Account'
                    )}
                  </span>
                </button>
              </div>

              {/* Footer text */}
              <p className="text-center text-gray-400 text-sm mt-6">
                By continuing, you agree to our Terms of Service and Privacy Policy
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;