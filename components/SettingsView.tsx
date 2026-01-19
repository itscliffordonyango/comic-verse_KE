import React, { useState } from 'react';
import { User, Shield, Bell, Eye, Save, Lock, Smartphone, RefreshCw, Moon, Sun, CreditCard, Coffee, Check, Zap } from 'lucide-react';
import { User as UserType } from '../types';

interface SettingsViewProps {
  user: UserType;
  onUpdateUser: (u: UserType) => void;
}

type SettingsTab = 'Profile' | 'Security' | 'Notifications' | 'Appearance' | 'Subscription';

const SettingsView: React.FC<SettingsViewProps> = ({ user, onUpdateUser }) => {
  const [activeTab, setActiveTab] = useState<SettingsTab>('Profile');
  const [formData, setFormData] = useState({ ...user });
  const [isDark, setIsDark] = useState(false); // Local state for theme simulation
  const [notifSettings, setNotifSettings] = useState({
    emailAlerts: true,
    newIssues: true,
    mentions: false,
    promotions: false
  });

  // Toggle Dark Mode
  const toggleTheme = (dark: boolean) => {
    setIsDark(dark);
    if (dark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleSaveProfile = () => {
    onUpdateUser(formData);
    // Visual feedback could be added here
  };

  const randomizeAvatar = () => {
    const randomSeed = Math.random().toString(36).substring(7);
    setFormData({ ...formData, avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${randomSeed}` });
  };

  const renderContent = () => {
    switch(activeTab) {
      case 'Profile':
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
             {/* Avatar Section */}
             <div className="flex flex-col md:flex-row items-center gap-6 p-6 bg-gray-50 dark:bg-gray-800 border-2 border-black border-dashed rounded-lg">
                <div className="relative group cursor-pointer" onClick={randomizeAvatar}>
                  <div className="w-24 h-24 rounded-full border-4 border-black overflow-hidden bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:shadow-none group-hover:translate-x-1 group-hover:translate-y-1 transition-all">
                    <img src={formData.avatar} alt="Avatar" />
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                    <RefreshCw size={24} />
                  </div>
                </div>
                <div className="text-center md:text-left">
                  <h3 className="font-['Bangers'] text-2xl tracking-wide dark:text-white">SECRET IDENTITY</h3>
                  <p className="text-gray-500 dark:text-gray-400 font-bold text-sm mb-2">Tap the avatar to regenerate a new look.</p>
                  <button onClick={randomizeAvatar} className="text-blue-600 dark:text-blue-400 font-bold text-sm underline hover:text-blue-800">Roll Random Avatar</button>
                </div>
             </div>

             {/* Inputs */}
             <div className="grid gap-4">
               <div>
                  <label className="block font-['Bangers'] text-xl tracking-wide mb-1 dark:text-gray-200">Codename (Username)</label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 text-gray-400" size={20} />
                    <input 
                      type="text" 
                      value={formData.username}
                      onChange={(e) => setFormData({...formData, username: e.target.value})}
                      className="w-full pl-10 pr-4 py-2 border-2 border-black font-bold focus:ring-4 focus:ring-yellow-200 focus:outline-none dark:bg-gray-700 dark:text-white dark:border-gray-600" 
                    />
                  </div>
               </div>

               <div>
                  <label className="block font-['Bangers'] text-xl tracking-wide mb-1 dark:text-gray-200">Bio</label>
                  <textarea 
                    value={formData.bio}
                    onChange={(e) => setFormData({...formData, bio: e.target.value})}
                    rows={3}
                    className="w-full p-3 border-2 border-black font-bold focus:ring-4 focus:ring-yellow-200 focus:outline-none dark:bg-gray-700 dark:text-white dark:border-gray-600"
                  />
               </div>

               <div>
                  <label className="block font-['Bangers'] text-xl tracking-wide mb-1 dark:text-gray-200">Secure Frequency (Email)</label>
                  <div className="relative opacity-75">
                    <div className="absolute left-3 top-3 text-gray-400">@</div>
                    <input 
                      type="email" 
                      value={formData.email} 
                      disabled
                      className="w-full pl-10 pr-4 py-2 border-2 border-black font-bold bg-gray-100 dark:bg-gray-800 dark:text-gray-400 cursor-not-allowed" 
                    />
                  </div>
               </div>
             </div>
             
             <div className="flex justify-end pt-4">
                <button 
                  onClick={handleSaveProfile}
                  className="flex items-center gap-2 bg-green-500 text-white font-['Bangers'] text-xl px-6 py-2 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all"
                >
                  <Save size={20} />
                  SAVE IDENTITY
                </button>
             </div>
          </div>
        );

      case 'Security':
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
             <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-400 p-4 mb-4">
               <p className="font-bold text-yellow-800 dark:text-yellow-200 flex items-center gap-2">
                 <Lock size={18} /> Ensure your stronghold is secure, hero.
               </p>
             </div>

             <div className="space-y-4">
               <h3 className="font-['Bangers'] text-2xl border-b-2 border-black dark:border-gray-600 pb-2 dark:text-white">Change Passcode</h3>
               <div className="grid gap-3">
                 <input type="password" placeholder="Current Password" className="w-full px-4 py-2 border-2 border-black rounded dark:bg-gray-700 dark:border-gray-600" />
                 <input type="password" placeholder="New Password" className="w-full px-4 py-2 border-2 border-black rounded dark:bg-gray-700 dark:border-gray-600" />
                 <input type="password" placeholder="Confirm New Password" className="w-full px-4 py-2 border-2 border-black rounded dark:bg-gray-700 dark:border-gray-600" />
               </div>
               <button className="text-sm font-bold bg-gray-800 text-white px-4 py-2 hover:bg-black transition-colors">UPDATE PASSWORD</button>
             </div>

             <div className="pt-6">
                <h3 className="font-['Bangers'] text-2xl border-b-2 border-black dark:border-gray-600 pb-2 mb-4 dark:text-white">Two-Factor Authentication</h3>
                <div className="flex items-center justify-between p-4 border-2 border-gray-200 dark:border-gray-700 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 p-2 rounded-full border border-black">
                      <Smartphone size={24} className="text-blue-600" />
                    </div>
                    <div>
                      <p className="font-bold text-lg dark:text-white">Authenticator App</p>
                      <p className="text-sm text-gray-500">Secure your account with Google Auth</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600 border-2 border-black"></div>
                  </label>
                </div>
             </div>
          </div>
        );

      case 'Notifications':
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
             <h3 className="font-['Bangers'] text-2xl mb-4 dark:text-white">Signal Preferences</h3>
             <div className="space-y-3">
               {[
                 { id: 'newIssues', label: 'New Issue Alerts', desc: 'Get notified when followed series update' },
                 { id: 'emailAlerts', label: 'Email Digests', desc: 'Weekly summary of your reading stats' },
                 { id: 'mentions', label: 'Mentions & Replies', desc: 'When others comment on your lists' },
                 { id: 'promotions', label: 'Special Offers', desc: 'Discounts on Pro subscriptions' }
               ].map((item) => (
                 <label key={item.id} className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 border-2 border-black dark:border-gray-600 shadow-sm cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                    <div>
                      <p className="font-bold text-lg dark:text-white">{item.label}</p>
                      <p className="text-sm text-gray-500">{item.desc}</p>
                    </div>
                    <div className={`w-6 h-6 border-2 border-black flex items-center justify-center transition-colors ${notifSettings[item.id as keyof typeof notifSettings] ? 'bg-green-500 text-white' : 'bg-white dark:bg-gray-600'}`}>
                      {notifSettings[item.id as keyof typeof notifSettings] && <Check size={16} strokeWidth={4} />}
                    </div>
                    <input 
                      type="checkbox" 
                      className="hidden" 
                      checked={notifSettings[item.id as keyof typeof notifSettings]}
                      onChange={() => setNotifSettings(p => ({...p, [item.id]: !p[item.id as keyof typeof notifSettings]}))}
                    />
                 </label>
               ))}
             </div>
          </div>
        );

      case 'Appearance':
        return (
           <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
              <div>
                <h3 className="font-['Bangers'] text-2xl mb-4 dark:text-white">Visual Theme</h3>
                <div className="grid grid-cols-2 gap-4">
                   <button 
                     onClick={() => toggleTheme(false)}
                     className={`p-6 border-2 flex flex-col items-center gap-3 transition-all ${!isDark ? 'border-black bg-yellow-50 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]' : 'border-gray-200 dark:border-gray-600 text-gray-400'}`}
                   >
                     <Sun size={32} />
                     <span className="font-['Bangers'] text-xl">Day Mode</span>
                   </button>
                   <button 
                     onClick={() => toggleTheme(true)}
                     className={`p-6 border-2 flex flex-col items-center gap-3 transition-all ${isDark ? 'border-white bg-gray-800 text-white shadow-[4px_4px_0px_0px_rgba(255,255,255,0.5)]' : 'border-gray-200 dark:border-gray-600 text-gray-400'}`}
                   >
                     <Moon size={32} />
                     <span className="font-['Bangers'] text-xl">Night Mode</span>
                   </button>
                </div>
              </div>
              
              <div>
                 <h3 className="font-['Bangers'] text-2xl mb-4 dark:text-white">Reading Experience</h3>
                 <div className="p-4 border-2 border-black dark:border-gray-600 dark:text-white">
                    <div className="flex justify-between items-center mb-2">
                       <span className="font-bold">Panel Zoom</span>
                       <span className="text-sm bg-gray-200 dark:text-black px-2 rounded">100%</span>
                    </div>
                    <input type="range" className="w-full accent-blue-600" />
                 </div>
              </div>
           </div>
        );

      case 'Subscription':
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
             <div className="text-center mb-8">
               <h3 className="font-['Bangers'] text-3xl mb-2 dark:text-white">Choose Your Power Level</h3>
               <p className="text-gray-600 dark:text-gray-400 font-bold">Unlock exclusive features and support the platform.</p>
             </div>

             <div className="grid md:grid-cols-2 gap-6">
                {/* Free Tier */}
                <div className="bg-white dark:bg-gray-800 border-2 border-black dark:border-gray-600 p-6 flex flex-col">
                   <div className="mb-4">
                     <span className="bg-gray-200 text-gray-800 px-3 py-1 font-bold text-xs uppercase tracking-wider">Sidekick</span>
                   </div>
                   <h4 className="font-['Bangers'] text-4xl mb-2 dark:text-white">Free</h4>
                   <ul className="space-y-3 mb-8 flex-grow">
                     {['Unlimited Reading', 'Create 3 Collections', 'Standard Definition', 'Ad-Supported'].map(i => (
                       <li key={i} className="flex items-center gap-2 text-sm font-bold text-gray-600 dark:text-gray-400">
                         <Check size={16} /> {i}
                       </li>
                     ))}
                   </ul>
                   <button className="w-full py-3 border-2 border-gray-300 font-bold text-gray-400 cursor-not-allowed">CURRENT PLAN</button>
                </div>

                {/* Pro Tier */}
                <div className="bg-blue-600 text-white border-2 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6 flex flex-col relative overflow-hidden">
                   <div className="absolute top-0 right-0 bg-yellow-400 text-black font-['Bangers'] px-4 py-1 border-b-2 border-l-2 border-black">RECOMMENDED</div>
                   <div className="mb-4">
                     <span className="bg-blue-800 text-blue-200 px-3 py-1 font-bold text-xs uppercase tracking-wider">Superhero</span>
                   </div>
                   <h4 className="font-['Bangers'] text-4xl mb-2">$4.99 <span className="text-lg font-sans font-normal opacity-80">/mo</span></h4>
                   <ul className="space-y-3 mb-8 flex-grow">
                     {['Ad-Free Experience', 'Unlimited Collections', '4K Panel Quality', 'Early Access to New Issues', 'Support Creators'].map(i => (
                       <li key={i} className="flex items-center gap-2 text-sm font-bold">
                         <Zap size={16} className="text-yellow-400 fill-current" /> {i}
                       </li>
                     ))}
                   </ul>
                   <button className="w-full py-3 bg-yellow-400 text-black font-['Bangers'] text-xl border-2 border-black hover:bg-white hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all">
                     UPGRADE NOW
                   </button>
                </div>
             </div>

             <div className="mt-8 pt-8 border-t-2 border-gray-200 dark:border-gray-700 text-center">
                <h4 className="font-['Bangers'] text-2xl mb-4 dark:text-white">One-time Support</h4>
                <button className="inline-flex items-center gap-2 bg-yellow-400 px-6 py-3 rounded-full border-2 border-black font-bold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all">
                  <Coffee size={20} /> Buy us a coffee
                </button>
             </div>
          </div>
        );
    }
  };

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in duration-500">
      <div className="bg-white dark:bg-gray-800 border-2 border-black dark:border-gray-600 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.1)] p-6 md:p-8 relative overflow-hidden min-h-[600px] flex flex-col md:flex-row gap-8">
        
        {/* Sidebar Nav */}
        <div className="md:w-64 flex-shrink-0 space-y-2">
          <h2 className="font-['Bangers'] text-3xl mb-6 px-2 flex items-center gap-2 dark:text-white">
            <Shield className="w-6 h-6" /> SETTINGS
          </h2>
           {['Profile', 'Security', 'Notifications', 'Appearance', 'Subscription'].map((tab) => (
             <button 
              key={tab}
              onClick={() => setActiveTab(tab as SettingsTab)}
              className={`w-full text-left px-4 py-3 font-bold border-2 border-black transition-all flex items-center justify-between
                ${activeTab === tab 
                  ? 'bg-black text-white dark:bg-white dark:text-black translate-x-1 shadow-none' 
                  : 'bg-white text-black dark:bg-gray-700 dark:text-gray-200 dark:border-gray-500 hover:bg-gray-100 dark:hover:bg-gray-600 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(0,0,0,0.5)]'
                }
              `}
             >
               {tab}
               {activeTab === tab && <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>}
             </button>
           ))}
        </div>

        {/* Content Area */}
        <div className="flex-grow md:pl-8 md:border-l-2 border-gray-200 dark:border-gray-700">
           {renderContent()}
        </div>

      </div>
    </div>
  );
};

export default SettingsView;
