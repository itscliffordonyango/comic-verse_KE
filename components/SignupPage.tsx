import React, { useState } from 'react';
import { ArrowRight, Shield, Star, Calendar, Phone, User, Lock, Mail } from 'lucide-react';

interface SignupPageProps {
  onSignup: (email: string, username: string) => void;
  onSwitchToLogin: () => void;
}

const SignupPage: React.FC<SignupPageProps> = ({ onSignup, onSwitchToLogin }) => {
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
    dob: '',
    gender: 'prefer-not-to-say',
    phone: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Basic validation check
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    if (formData.email && formData.username) {
      onSignup(formData.email, formData.username);
    }
  };

  return (
    <div className="min-h-screen bg-yellow-400 flex items-center justify-center p-4 font-['Lato'] bg-[radial-gradient(#000000_1px,transparent_1px)] [background-size:16px_16px]">
      <div className="max-w-6xl w-full bg-white flex flex-row-reverse rounded-xl shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] overflow-hidden border-4 border-black relative">
        
        {/* Decorative Badge */}
        <div className="absolute top-6 left-6 z-20 hidden md:block">
           <div className="bg-red-500 text-white font-['Bangers'] px-4 py-2 text-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] -rotate-6">
             FREE TRIAL!
           </div>
        </div>

        {/* Right Panel - Visual */}
        <div className="hidden lg:flex w-4/12 bg-black relative overflow-hidden flex-col items-center justify-center border-l-4 border-black p-8">
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20"></div>
           
           <Shield className="text-white w-24 h-24 mb-6" strokeWidth={1.5} />
           
           <h2 className="font-['Bangers'] text-5xl text-center text-white leading-none mb-6">
             CREATE YOUR <br/> <span className="text-yellow-400">ORIGIN STORY</span>
           </h2>

           <ul className="space-y-4 text-left">
             {['Unlimited Digital Access', 'Exclusive Creator Content', 'HD Panel View Mode', 'Community Events'].map((item, i) => (
               <li key={i} className="flex items-center gap-3 text-white font-bold text-lg">
                 <Star className="fill-yellow-400 text-yellow-400" size={20} />
                 {item}
               </li>
             ))}
           </ul>
        </div>

        {/* Left Panel - Form */}
        <div className="w-full lg:w-8/12 p-8 md:p-12 bg-white">
          <div className="mb-6 border-b-2 border-gray-100 pb-4">
            <h1 className="font-['Bangers'] text-5xl text-black mb-2">Join the Squad</h1>
            <p className="text-gray-600 font-bold text-lg">Start your adventure today. Complete your hero profile below.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Row 1: Email & Username */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-['Bangers'] text-xl mb-1">Secure ID (Email)</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3.5 text-gray-400" size={18} />
                  <input 
                    type="email" 
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 border-2 border-black rounded bg-blue-50 focus:ring-4 focus:ring-blue-200 focus:outline-none transition-all font-bold"
                    placeholder="hero@comicverse.com"
                  />
                </div>
              </div>
              <div>
                <label className="block font-['Bangers'] text-xl mb-1">Codename (Username)</label>
                <div className="relative">
                  <User className="absolute left-3 top-3.5 text-gray-400" size={18} />
                  <input 
                    type="text" 
                    name="username"
                    required
                    value={formData.username}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 border-2 border-black rounded focus:ring-4 focus:ring-blue-200 focus:outline-none transition-all font-bold"
                    placeholder="Spidey_99"
                  />
                </div>
              </div>
            </div>

            {/* Row 2: Password & Confirm */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-['Bangers'] text-xl mb-1">Secret Code</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3.5 text-gray-400" size={18} />
                  <input 
                    type="password" 
                    name="password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 border-2 border-black rounded focus:ring-4 focus:ring-blue-200 focus:outline-none transition-all font-bold"
                    placeholder="Min 8 chars"
                  />
                </div>
              </div>
              <div>
                <label className="block font-['Bangers'] text-xl mb-1">Confirm Code</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3.5 text-gray-400" size={18} />
                  <input 
                    type="password" 
                    name="confirmPassword"
                    required
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 border-2 border-black rounded focus:ring-4 focus:ring-blue-200 focus:outline-none transition-all font-bold"
                    placeholder="Repeat code"
                  />
                </div>
              </div>
            </div>

            {/* Row 3: DOB, Gender, Phone */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block font-['Bangers'] text-xl mb-1">Origin Date (DOB)</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3.5 text-gray-400" size={18} />
                  <input 
                    type="date" 
                    name="dob"
                    required
                    value={formData.dob}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 border-2 border-black rounded focus:ring-4 focus:ring-blue-200 focus:outline-none transition-all font-bold text-gray-600"
                  />
                </div>
              </div>
              
              <div>
                <label className="block font-['Bangers'] text-xl mb-1">Identity</label>
                <select 
                  name="gender" 
                  value={formData.gender}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-black rounded focus:ring-4 focus:ring-blue-200 focus:outline-none transition-all font-bold bg-white"
                >
                  <option value="prefer-not-to-say">Prefer not to say</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="non-binary">Non-binary</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block font-['Bangers'] text-xl mb-1">Comms (Phone)</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3.5 text-gray-400" size={18} />
                  <input 
                    type="tel" 
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 border-2 border-black rounded focus:ring-4 focus:ring-blue-200 focus:outline-none transition-all font-bold"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>
            </div>

            <div className="p-4 bg-gray-50 border-2 border-dashed border-gray-300 rounded text-sm text-gray-600 font-bold">
              By clicking below, you agree to our <a href="#" className="text-black underline">Terms of Service</a> and pledge to use your powers for good.
            </div>

            <button 
              type="submit"
              className="w-full bg-red-500 text-white font-['Bangers'] text-3xl py-4 rounded border-2 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 hover:bg-red-600 transition-all flex items-center justify-center gap-2"
            >
              ACTIVATE ACCOUNT <ArrowRight className="w-6 h-6" />
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="font-bold text-gray-600">
              Already have an identity?{' '}
              <button onClick={onSwitchToLogin} className="text-blue-600 hover:text-blue-800 underline font-black">
                LOG IN HERE
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
