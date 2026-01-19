import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Maximize } from 'lucide-react';
import { Comic } from '../types';

interface ReaderViewProps {
  comic: Comic;
  onClose: () => void;
}

const ReaderView: React.FC<ReaderViewProps> = ({ comic, onClose }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [zoomLevel, setZoomLevel] = useState(1);
  const totalPages = comic.pages ? comic.pages.length : 0;

  // Reset scroll on page change
  useEffect(() => {
    const pageContainer = document.getElementById('page-container');
    if (pageContainer) pageContainer.scrollTop = 0;
  }, [currentPage]);

  const handleNext = () => {
    if (currentPage < totalPages - 1) setCurrentPage(p => p + 1);
  };

  const handlePrev = () => {
    if (currentPage > 0) setCurrentPage(p => p - 1);
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') handleNext();
    if (e.key === 'ArrowLeft') handlePrev();
    if (e.key === 'Escape') onClose();
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPage]);

  if (!comic.pages || comic.pages.length === 0) {
    return (
      <div className="fixed inset-0 z-50 bg-black flex items-center justify-center text-white">
        <p>Error: No pages loaded for this comic.</p>
        <button onClick={onClose} className="ml-4 underline">Go Back</button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-[#1a1a1a] flex flex-col h-screen w-screen animate-in fade-in duration-300 font-['Lato']">
      
      {/* Top Toolbar */}
      <div className="h-16 bg-black border-b border-gray-800 flex items-center justify-between px-4 z-20 shadow-lg">
        <div className="flex items-center gap-4">
           <button 
             onClick={onClose}
             className="text-gray-400 hover:text-white transition-colors flex items-center gap-1 font-bold"
           >
             <X size={20} /> <span className="hidden sm:inline">CLOSE</span>
           </button>
           <div className="h-6 w-px bg-gray-700 mx-2"></div>
           <h2 className="text-white font-['Bangers'] text-xl tracking-wide line-clamp-1">
             {comic.title}
           </h2>
        </div>

        <div className="flex items-center gap-4 text-white">
           <div className="hidden md:flex items-center gap-2 bg-gray-800 rounded-lg px-2 py-1">
              <button onClick={() => setZoomLevel(z => Math.max(0.5, z - 0.1))} className="p-1 hover:text-blue-400"><ZoomOut size={16} /></button>
              <span className="text-xs font-mono w-12 text-center">{Math.round(zoomLevel * 100)}%</span>
              <button onClick={() => setZoomLevel(z => Math.min(2, z + 0.1))} className="p-1 hover:text-blue-400"><ZoomIn size={16} /></button>
           </div>
           <span className="font-bold text-gray-400 text-sm">
             Page <span className="text-white">{currentPage + 1}</span> / {totalPages}
           </span>
        </div>
      </div>

      {/* Main Content Area */}
      <div id="page-container" className="flex-1 overflow-auto flex justify-center bg-[#111] relative select-none">
        
        {/* Navigation Overlays (Click zones) */}
        <div className="absolute inset-y-0 left-0 w-1/6 z-10 cursor-w-resize group" onClick={handlePrev}>
            <div className="h-full w-full flex items-center justify-start pl-4 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-r from-black/50 to-transparent">
               <ChevronLeft className="text-white w-12 h-12 drop-shadow-lg" />
            </div>
        </div>
        <div className="absolute inset-y-0 right-0 w-1/6 z-10 cursor-e-resize group" onClick={handleNext}>
            <div className="h-full w-full flex items-center justify-end pr-4 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-l from-black/50 to-transparent">
               <ChevronRight className="text-white w-12 h-12 drop-shadow-lg" />
            </div>
        </div>

        {/* The Page Image */}
        <div className="py-8 px-4 transition-transform duration-200 ease-out origin-top" style={{ transform: `scale(${zoomLevel})` }}>
          <img 
            src={comic.pages[currentPage]} 
            alt={`Page ${currentPage + 1}`} 
            className="max-w-full h-auto md:h-[calc(100vh-100px)] shadow-[0px_0px_50px_rgba(0,0,0,0.5)] bg-white"
          />
        </div>
      </div>

      {/* Bottom Navigation Bar (Mobile friendly) */}
      <div className="h-16 bg-black border-t border-gray-800 flex items-center justify-center gap-6 z-20">
         <button 
           onClick={handlePrev}
           disabled={currentPage === 0}
           className="p-2 rounded-full bg-gray-800 text-white disabled:opacity-30 hover:bg-blue-600 transition-colors"
         >
           <ChevronLeft size={24} />
         </button>

         {/* Scrubber (Visual only for mock) */}
         <div className="w-64 h-1 bg-gray-700 rounded-full relative overflow-hidden hidden sm:block">
            <div 
              className="absolute top-0 left-0 h-full bg-blue-500 transition-all duration-300"
              style={{ width: `${((currentPage + 1) / totalPages) * 100}%` }}
            ></div>
         </div>

         <button 
           onClick={handleNext}
           disabled={currentPage === totalPages - 1}
           className="p-2 rounded-full bg-gray-800 text-white disabled:opacity-30 hover:bg-blue-600 transition-colors"
         >
           <ChevronRight size={24} />
         </button>
      </div>

    </div>
  );
};

export default ReaderView;
