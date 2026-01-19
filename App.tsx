import React, { useState, useMemo, useEffect } from 'react';
import { Menu, Search, Bell, Filter, Star } from 'lucide-react';
import Sidebar from './components/Sidebar';
import ComicCard from './components/ComicCard';
import CollectionsView from './components/CollectionsView';
import SettingsView from './components/SettingsView';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import ReaderView from './components/ReaderView';
import { Comic, User, FlaskData, ViewState } from './types';

interface AppProps {
  serverData: FlaskData;
}

// Helper to enhance raw backend data
// Now includes mock pages for the reader functionality
const enhanceComics = (rawComics: FlaskData['comics']): Comic[] => {
  const genres = ["Action", "Sci-Fi", "Noir", "Fantasy", "Horror", "Superhero"];
  
  return rawComics.map((c, index) => {
    // Mock pages: using Picsum with different seeds to simulate different panels/pages
    const pageCount = 10 + Math.floor(Math.random() * 10);
    const pages = Array.from({ length: pageCount }, (_, i) => 
      `https://picsum.photos/seed/${index}_page_${i}/800/1200`
    );

    return {
      id: index + 1,
      title: c.title,
      author: c.author,
      image: c.image,
      genre: genres[Math.floor(Math.random() * genres.length)],
      isNew: Math.random() > 0.7,
      progress: Math.random() > 0.5 ? Math.floor(Math.random() * 100) : 0,
      isFavorite: false,
      isInLibrary: false,
      rating: Number((3 + Math.random() * 2).toFixed(1)),
      pages: pages
    };
  });
};

function App({ serverData }: AppProps) {
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(
    serverData.email !== "guest@comicverse.com" && serverData.email !== ""
  );
  const [authView, setAuthView] = useState<'login' | 'signup'>('login');

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [searchQuery, setSearchQuery] = useState("");
  
  // Reading State
  const [readingComic, setReadingComic] = useState<Comic | null>(null);
  
  // Master list of comics with state
  const [comics, setComics] = useState<Comic[]>([]);

  // User State
  const [user, setUser] = useState<User>({
    email: serverData.email,
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${serverData.email}`,
    username: serverData.email.split('@')[0] || "ComicHero_99",
    bio: "Just a fan reading through the multiverse.",
    isPro: false
  });

  // Initialize data
  useEffect(() => {
    setComics(enhanceComics(serverData.comics));
  }, [serverData]);

  // Actions
  const toggleFavorite = (id: number) => {
    setComics(prev => prev.map(c => c.id === id ? { ...c, isFavorite: !c.isFavorite } : c));
  };

  const toggleLibrary = (id: number) => {
    setComics(prev => prev.map(c => c.id === id ? { ...c, isInLibrary: !c.isInLibrary } : c));
  };

  const handleLogin = (email: string, username?: string) => {
    setUser(prev => ({ 
      ...prev, 
      email, 
      username: username || email.split('@')[0], 
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`
    }));
    setIsAuthenticated(true);
  };

  const handleSignup = (email: string, username: string) => {
    handleLogin(email, username);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setAuthView('login');
    setSidebarOpen(false);
  };

  // --------------------------------------------------------------------------
  // AUTHENTICATION VIEWS
  // --------------------------------------------------------------------------
  if (!isAuthenticated) {
    if (authView === 'login') {
      return <LoginPage onLogin={handleLogin} onSwitchToSignup={() => setAuthView('signup')} />;
    } else {
      return <SignupPage onSignup={handleSignup} onSwitchToLogin={() => setAuthView('login')} />;
    }
  }

  // --------------------------------------------------------------------------
  // MAIN DASHBOARD APP
  // --------------------------------------------------------------------------

  // View Filtering Logic
  const getFilteredComics = () => {
    let list = comics;

    if (currentView === 'library') {
      list = comics.filter(c => c.isInLibrary);
    } else if (currentView === 'favorites') {
      list = comics.filter(c => c.isFavorite);
    }

    if (searchQuery) {
      list = list.filter(c => 
        c.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        c.author.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return list;
  };

  const displayedComics = getFilteredComics();

  // Dashboard Specific Data
  const newArrivals = comics.filter(c => c.isNew).slice(0, 5);

  return (
    <div className="min-h-screen bg-gray-100 flex font-['Lato'] dark:bg-gray-900 dark:text-gray-100 transition-colors duration-300">
      
      {/* FULL SCREEN READER OVERLAY */}
      {readingComic && (
        <ReaderView comic={readingComic} onClose={() => setReadingComic(null)} />
      )}

      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
        currentView={currentView}
        onNavigate={(view) => {
          setCurrentView(view);
          setSearchQuery(""); // Clear search on nav
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 transition-all duration-300">
        
        {/* Header */}
        <header className="h-16 bg-white dark:bg-gray-800 dark:border-gray-700 border-b-2 border-black flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30 shadow-sm transition-colors duration-300">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded border-2 border-transparent hover:border-black transition-all"
            >
              <Menu size={24} className="dark:text-white" />
            </button>
            <h1 className="text-xl font-['Bangers'] tracking-wide lg:hidden dark:text-white">ComicVerse</h1>
            
            {/* Search Bar (Global) */}
            <div className="hidden md:flex items-center relative group">
               <div className="absolute left-0 top-0 h-full w-full bg-black rounded-full translate-x-1 translate-y-1 group-focus-within:translate-x-2 group-focus-within:translate-y-2 transition-transform dark:bg-yellow-400"></div>
               <div className="relative flex items-center z-10">
                 <Search className="absolute left-3 text-gray-500" size={18} />
                 <input 
                   type="text" 
                   placeholder={currentView === 'library' ? "Search library..." : "Find comics..."}
                   className="pl-10 pr-4 py-2 w-64 lg:w-80 border-2 border-black rounded-full focus:ring-0 focus:outline-none transition-all font-bold text-sm bg-white text-black"
                   value={searchQuery}
                   onChange={(e) => setSearchQuery(e.target.value)}
                 />
               </div>
            </div>
          </div>

          <div className="flex items-center gap-4 md:gap-6">
            <button 
              onClick={handleLogout}
              className="hidden md:block text-xs font-bold text-gray-500 hover:text-red-500 uppercase"
            >
              Log Out
            </button>

            <button className="relative p-2 hover:bg-yellow-100 dark:hover:bg-gray-700 rounded-full border-2 border-transparent hover:border-black dark:hover:border-yellow-400 transition-all group">
              <Bell size={20} className="group-hover:rotate-12 transition-transform dark:text-white" />
              <span className="absolute top-1 right-1 w-3 h-3 bg-red-500 rounded-full border border-white"></span>
            </button>
            
            <div className="flex items-center gap-3 pl-4 border-l-2 border-gray-200 dark:border-gray-600">
               <div className="hidden md:block text-right leading-tight">
                 <span className="block text-[10px] font-black tracking-wider uppercase text-gray-500 dark:text-gray-400">Logged In</span>
                 <span className="block font-bold text-sm truncate max-w-[120px] dark:text-white">{user.username}</span>
               </div>
               <img 
                 src={user.avatar} 
                 alt="User" 
                 className="w-10 h-10 rounded-full border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] bg-yellow-100 cursor-pointer hover:scale-105 transition-transform"
                 onClick={() => setCurrentView('settings')}
               />
            </div>
          </div>
        </header>

        {/* Dynamic Main Content */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#374151_1px,transparent_1px)] [background-size:20px_20px]">
          
          {/* ----- SETTINGS VIEW ----- */}
          {currentView === 'settings' && <SettingsView user={user} onUpdateUser={setUser} />}

          {/* ----- COLLECTIONS VIEW ----- */}
          {currentView === 'collections' && <CollectionsView />}

          {/* ----- DASHBOARD / LIBRARY / FAVORITES VIEWS ----- */}
          {['dashboard', 'library', 'favorites'].includes(currentView) && (
            <div className="animate-in slide-in-from-bottom-4 duration-500">
              
              {/* HERO SECTION (Only on Dashboard) */}
              {currentView === 'dashboard' && !searchQuery && (
                <>
                  <section className="mb-12 bg-blue-600 text-white rounded-xl p-6 md:p-10 border-2 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden group">
                    <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/comic-dots.png')]"></div>
                    <div className="relative z-10 max-w-2xl">
                      <span className="bg-yellow-400 text-black px-3 py-1 font-['Bangers'] text-lg border-2 border-black rotate-[-2deg] inline-block mb-4 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                        WEEKLY SPOTLIGHT
                      </span>
                      <h2 className="font-['Bangers'] text-4xl md:text-6xl mb-4 leading-none tracking-wide text-white drop-shadow-[3px_3px_0px_rgba(0,0,0,1)]">
                        THE INFINITY <br/> GAUNTLET RETURNS
                      </h2>
                      <p className="text-blue-100 text-lg md:text-xl font-bold mb-6 max-w-lg leading-relaxed">
                        Thanos is back in this limited series event. Don't miss the shocking conclusion to the cosmic saga!
                      </p>
                      <button className="bg-white text-black font-['Bangers'] text-xl px-8 py-3 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all">
                        START READING
                      </button>
                    </div>
                  </section>

                  {/* Horizontal Scroll New Arrivals */}
                  <div className="mb-10">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-2xl font-['Bangers'] tracking-wide dark:text-white">Fresh Off The Press</h2>
                      <button className="text-blue-600 dark:text-yellow-400 font-bold hover:underline text-sm">View All New</button>
                    </div>
                    <div className="flex gap-6 overflow-x-auto pb-6 -mx-4 px-4 scrollbar-hide snap-x">
                       {newArrivals.map(comic => (
                         <div key={comic.id} className="min-w-[200px] md:min-w-[220px] snap-center">
                           <ComicCard 
                             comic={comic} 
                             onToggleFavorite={toggleFavorite} 
                             onToggleLibrary={toggleLibrary} 
                             onRead={setReadingComic}
                           />
                         </div>
                       ))}
                    </div>
                  </div>
                </>
              )}

              {/* Main Grid Header */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 gap-4 border-b-2 border-gray-200 dark:border-gray-700 pb-4">
                 <div>
                    <h2 className="text-3xl font-['Bangers'] text-gray-800 dark:text-white tracking-wide">
                      {currentView === 'dashboard' ? 'Explore All Comics' : 
                       currentView === 'library' ? 'My Collection' : 'Favorite Issues'}
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400 font-bold">
                      {displayedComics.length} titles found
                    </p>
                 </div>
                 
                 {/* Filters */}
                 <div className="flex gap-2">
                    <button className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-gray-800 dark:text-white border-2 border-black dark:border-gray-600 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.2)] font-bold text-sm hover:translate-y-0.5 hover:translate-x-0.5 hover:shadow-none transition-all">
                       <Filter size={14} /> Filter
                    </button>
                 </div>
              </div>

              {/* Main Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 md:gap-8 pb-10">
                {displayedComics.map((comic) => (
                  <ComicCard 
                    key={comic.id} 
                    comic={comic} 
                    onToggleFavorite={toggleFavorite}
                    onToggleLibrary={toggleLibrary}
                    onRead={setReadingComic}
                  />
                ))}
              </div>

              {/* Empty State */}
              {displayedComics.length === 0 && (
                <div className="text-center py-20 bg-white dark:bg-gray-800 border-4 border-dashed border-gray-300 dark:border-gray-600 rounded-xl">
                  <div className="inline-block p-4 bg-gray-100 dark:bg-gray-700 rounded-full mb-4">
                     {currentView === 'favorites' ? <Star size={40} className="text-gray-400" /> : <Search size={40} className="text-gray-400" />}
                  </div>
                  <p className="font-['Bangers'] text-2xl text-gray-400">
                    {currentView === 'favorites' ? "NO FAVORITES YET!" : 
                     currentView === 'library' ? "YOUR LIBRARY IS EMPTY!" : "NO COMICS FOUND!"}
                  </p>
                  <p className="text-gray-500 dark:text-gray-400 font-bold mt-2">
                    {currentView === 'dashboard' ? "Try adjusting your search terms." : "Go explore and add some comics!"}
                  </p>
                  {currentView !== 'dashboard' && (
                    <button 
                      onClick={() => setCurrentView('dashboard')}
                      className="mt-6 bg-blue-600 text-white font-['Bangers'] px-6 py-2 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all"
                    >
                      BROWSE COMICS
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

        </main>
      </div>
    </div>
  );
}

export default App;
