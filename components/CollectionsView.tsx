import React from 'react';
import { Layers, ArrowRight } from 'lucide-react';

const CollectionsView: React.FC = () => {
  const collections = [
    { id: 1, title: "Summer Event 2024", count: 12, color: "bg-red-500" },
    { id: 2, title: "The Dark Knight Saga", count: 8, color: "bg-gray-800" },
    { id: 3, title: "Indie Gems", count: 24, color: "bg-purple-500" },
    { id: 4, title: "Must Read Classics", count: 50, color: "bg-blue-500" },
    { id: 5, title: "Sci-Fi Epics", count: 15, color: "bg-green-500" },
    { id: 6, title: "Weekend Binge", count: 6, color: "bg-yellow-400" },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-end gap-4 border-b-2 border-black pb-4">
        <Layers size={40} className="text-blue-600" />
        <div>
          <h2 className="font-['Bangers'] text-3xl md:text-4xl leading-none">Your Collections</h2>
          <p className="font-bold text-gray-500">Curated stacks and reading lists</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {collections.map((col) => (
          <div key={col.id} className="group relative">
            {/* Stack Effect Layers */}
            <div className="absolute top-0 left-0 w-full h-full bg-white border-2 border-black translate-x-2 translate-y-2 z-0 rounded-lg"></div>
            <div className="absolute top-0 left-0 w-full h-full bg-white border-2 border-black translate-x-1 translate-y-1 z-10 rounded-lg"></div>
            
            {/* Main Card */}
            <div className="relative z-20 bg-white border-2 border-black rounded-lg p-6 hover:-translate-y-1 transition-transform cursor-pointer overflow-hidden">
               <div className={`absolute -right-6 -top-6 w-24 h-24 ${col.color} rounded-full border-2 border-black opacity-20 group-hover:scale-150 transition-transform duration-500`}></div>
               
               <div className="flex justify-between items-start mb-10">
                 <div className="bg-black text-white px-2 py-1 font-['Bangers'] tracking-widest text-sm rounded">BOX #{col.id}</div>
                 <span className="font-bold text-2xl text-gray-400 group-hover:text-black transition-colors">{col.count} Items</span>
               </div>

               <h3 className="font-['Bangers'] text-3xl mb-2 group-hover:text-blue-600 transition-colors">{col.title}</h3>
               
               <div className="flex items-center gap-2 text-sm font-bold mt-4 opacity-60 group-hover:opacity-100 transition-opacity">
                 <span>OPEN BOX</span>
                 <ArrowRight size={16} />
               </div>
            </div>
          </div>
        ))}

        {/* Add New Collection */}
        <div className="relative flex items-center justify-center border-4 border-dashed border-gray-300 rounded-lg p-6 min-h-[200px] hover:border-blue-400 hover:bg-blue-50 transition-colors cursor-pointer">
          <div className="text-center text-gray-400 hover:text-blue-500">
            <Layers size={48} className="mx-auto mb-2" />
            <span className="font-['Bangers'] text-xl">Create New Collection</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollectionsView;
