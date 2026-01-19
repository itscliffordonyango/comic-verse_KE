import React, { useState } from 'react';
import { ArrowRight, Zap, Eye, EyeOff, Smartphone, ArrowLeft } from 'lucide-react';

interface LoginPageProps {
  onLogin: (email: string) => void;
  onSwitchToSignup: () => void;
}

type ViewMode = 'login' | 'forgot-password';

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onSwitchToSignup }) => {
  const [view, setView] = useState<ViewMode>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Forgot Password State
  const [resetPhone, setResetPhone] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) onLogin(email);
  };

  const handleResetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (resetPhone) {
      setResetSent(true);
      // Logic to send SMS would go here
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4 font-['Lato'] bg-[url('https://www.transparenttextures.com/patterns/comic-dots.png')]">
      <div className="max-w-4xl w-full bg-white flex rounded-xl shadow-[10px_10px_0px_0px_rgba(255,255,0,1)] overflow-hidden border-4 border-black relative min-h-[500px]">
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-16 h-16 bg-blue-500 border-l-4 border-b-4 border-black z-10 flex items-center justify-center">
            <Zap className="text-white fill-yellow-400" size={32} />
        </div>

        {/* Left Panel - Visual */}
        <div className="hidden md:flex w-1/2 bg-blue-600 relative overflow-hidden items-center justify-center border-r-4 border-black">
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/comic-dots.png')] opacity-30"></div>
           <div className="relative z-10 p-8 text-center">
              <h2 className="font-['Bangers'] text-6xl text-white drop-shadow-[4px_4px_0px_rgba(0,0,0,1)] mb-4">
                ENTER THE <br/> VERSE
              </h2>
              <p className="text-yellow-300 font-bold text-xl border-2 border-black bg-black/20 p-4 rounded-lg transform -rotate-2">
                "Your collection awaits, Hero!"
              </p>
           </div>
           {/* Speed lines effect */}
           <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-black/20 to-transparent"></div>
        </div>

        {/* Right Panel - Dynamic Content */}
        <div className="w-full md:w-1/2 p-8 md:p-12 bg-white relative">
          
          {/* ----- LOGIN VIEW ----- */}
          {view === 'login' && (
            <div className="animate-in fade-in slide-in-from-right-8 duration-300">
              <div className="mb-8">
                <h1 className="font-['Bangers'] text-4xl text-black mb-2">Welcome Back!</h1>
                <p className="text-gray-600 font-bold">Please identify yourself to access the mainframe.</p>
              </div>

              <form onSubmit={handleLoginSubmit} className="space-y-6">
                <div>
                  <label className="block font-['Bangers'] text-xl mb-1">Secure ID (Email)</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-black rounded-lg focus:ring-4 focus:ring-yellow-300 focus:outline-none transition-all font-bold bg-gray-50"
                    placeholder="hero@comicverse.com"
                  />
                </div>

                <div>
                  <label className="block font-['Bangers'] text-xl mb-1">Passcode</label>
                  <div className="relative">
                    <input 
                      type={showPassword ? "text" : "password"}
                      name="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-4 py-3 border-2 border-black rounded-lg focus:ring-4 focus:ring-yellow-300 focus:outline-none transition-all font-bold bg-gray-50"
                      placeholder="••••••••"
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-gray-500 hover:text-black transition-colors"
                    >
                      {showPassword ? <EyeOff size={24} /> : <Eye size={24} />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="w-5 h-5 border-2 border-black rounded text-blue-600 focus:ring-yellow-400" />
                    <span className="font-bold text-sm text-gray-600">Stay Logged In</span>
                  </label>
                  <button 
                    type="button"
                    onClick={() => setView('forgot-password')}
                    className="font-bold text-sm text-blue-600 hover:underline"
                  >
                    Forgot Passcode?
                  </button>
                </div>

                <button 
                  type="submit"
                  className="w-full group relative bg-black text-white font-['Bangers'] text-2xl py-3 rounded-lg border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,0.3)] hover:bg-yellow-400 hover:text-black hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-all flex items-center justify-center gap-2"
                >
                  ACCESS DASHBOARD
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                </button>
              </form>

              <div className="mt-8 text-center pt-6 border-t-2 border-gray-100">
                <p className="font-bold text-gray-600">
                  New to the multiverse?{' '}
                  <button onClick={onSwitchToSignup} className="text-red-500 hover:text-red-600 underline font-black">
                    JOIN THE LEAGUE
                  </button>
                </p>
              </div>
            </div>
          )}

          {/* ----- FORGOT PASSWORD VIEW ----- */}
          {view === 'forgot-password' && (
            <div className="animate-in fade-in slide-in-from-right-8 duration-300">
               <button 
                 onClick={() => setView('login')}
                 className="flex items-center gap-2 text-gray-500 hover:text-black font-bold mb-6 group"
               >
                 <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Login
               </button>

               <div className="mb-8">
                <h1 className="font-['Bangers'] text-4xl text-red-500 mb-2">Recover Access</h1>
                <p className="text-gray-600 font-bold">Don't worry hero, we'll get you back in action.</p>
              </div>

              {!resetSent ? (
                <form onSubmit={handleResetSubmit} className="space-y-6">
                  <div>
                    <label className="block font-['Bangers'] text-xl mb-1">Comms Device (Phone Number)</label>
                    <p className="text-xs text-gray-500 mb-2 font-bold">We will send a reset code to your secure line.</p>
                    <div className="relative">
                      <Smartphone className="absolute left-3 top-3.5 text-gray-400" size={18} />
                      <input 
                        type="tel" 
                        required
                        value={resetPhone}
                        onChange={(e) => setResetPhone(e.target.value)}
                        className="w-full px-4 py-3 pl-10 border-2 border-black rounded-lg focus:ring-4 focus:ring-red-200 focus:outline-none transition-all font-bold bg-gray-50"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-red-500 text-white font-['Bangers'] text-2xl py-3 rounded-lg border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 hover:bg-red-600 transition-all"
                  >
                    SEND RECOVERY SIGNAL
                  </button>
                </form>
              ) : (
                <div className="bg-green-100 border-2 border-black p-6 rounded-lg text-center animate-in zoom-in-95 duration-300">
                  <div className="w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <Zap size={32} fill="white" />
                  </div>
                  <h3 className="font-['Bangers'] text-2xl mb-2">Signal Sent!</h3>
                  <p className="font-bold text-gray-600 mb-4">
                    Check your device ending in <span className="text-black">...{resetPhone.slice(-4)}</span> for the recovery code.
                  </p>
                  <button 
                     onClick={() => setView('login')}
                     className="text-blue-600 underline font-bold"
                  >
                    Return to Login
                  </button>
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default LoginPage;
