import React from 'react';
import { Comic } from '../types';
import { BookOpen, Heart, Plus, Check, Star } from 'lucide-react';

interface ComicCardProps {
  comic: Comic;
  onToggleFavorite: (id: number) => void;
  onToggleLibrary: (id: number) => void;
  onRead: (comic: Comic) => void;
}

const ComicCard: React.FC<ComicCardProps> = ({ comic, onToggleFavorite, onToggleLibrary, onRead }) => {
  return (
    <div className="group relative bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-all duration-200 flex flex-col overflow-hidden h-full">
      {/* Image Container */}
      <div 
        className="relative aspect-[2/3] overflow-hidden border-b-2 border-black bg-gray-200 cursor-pointer"
        onClick={() => onRead(comic)}
      >
        <img 
          src={comic.image} 
          alt={comic.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        
        {/* Badges */}
        <div className="absolute top-2 right-2 flex flex-col items-end gap-1">
          {comic.isNew && (
            <div className="bg-yellow-400 text-black font-['Bangers'] text-lg px-2 py-0.5 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] rotate-3">
              NEW!
            </div>
          )}
          {comic.isInLibrary && (
             <div className="bg-green-500 text-white p-1 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] -rotate-2">
               <Check size={16} strokeWidth={4} />
             </div>
          )}
        </div>
        
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-200" />
        
        {/* Read Overlay on Hover */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
           <span className="bg-white text-black font-['Bangers'] text-xl px-4 py-1 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] -rotate-3">
             READ ISSUE
           </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        <div className="mb-2">
          <div className="flex justify-between items-start mb-2">
            <span className="inline-block bg-blue-100 text-blue-800 text-[10px] px-2 py-1 rounded-full font-bold border border-black uppercase tracking-wide">
              {comic.genre}
            </span>
            <div className="flex items-center text-yellow-500">
               <Star size={12} fill="currentColor" />
               <span className="text-xs font-bold text-gray-800 ml-1">{comic.rating}</span>
            </div>
          </div>
          <h3 className="font-['Bangers'] text-xl leading-tight text-gray-900 line-clamp-2 mb-1 group-hover:text-blue-600 transition-colors">
            {comic.title}
          </h3>
          <p className="text-sm font-bold text-gray-500 uppercase tracking-wide truncate">
            {comic.author}
          </p>
        </div>

        {/* Progress Bar if started */}
        {comic.progress !== undefined && comic.progress > 0 && (
          <div className="w-full bg-gray-200 h-2 border border-black mb-4 rounded-full overflow-hidden">
            <div 
              className="bg-yellow-400 h-full border-r border-black" 
              style={{ width: `${comic.progress}%` }}
            />
          </div>
        )}

        {/* Actions */}
        <div className="mt-auto pt-3 border-t-2 border-dashed border-gray-300 flex justify-between items-center">
           <button 
             onClick={() => onRead(comic)}
             className="flex items-center gap-1 text-sm font-bold hover:text-blue-600 transition-colors"
             aria-label="Read Now"
           >
             <BookOpen size={16} /> <span className="hidden sm:inline">READ</span>
           </button>
           <div className="flex gap-2">
             <button 
               onClick={(e) => { e.stopPropagation(); onToggleFavorite(comic.id); }}
               className={`p-1.5 rounded-full border-2 border-transparent hover:border-black transition-all ${comic.isFavorite ? 'text-red-500 fill-current' : 'text-gray-400 hover:text-red-500'}`}
               aria-label="Toggle favorite"
             >
               <Heart size={18} fill={comic.isFavorite ? "currentColor" : "none"} />
             </button>
             <button 
                onClick={(e) => { e.stopPropagation(); onToggleLibrary(comic.id); }}
                className={`p-1.5 rounded-full border-2 border-transparent hover:border-black transition-all ${comic.isInLibrary ? 'text-green-600' : 'text-gray-400 hover:text-green-600'}`}
                aria-label="Toggle library"
             >
               {comic.isInLibrary ? <Check size={18} /> : <Plus size={18} />}
             </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ComicCard;
