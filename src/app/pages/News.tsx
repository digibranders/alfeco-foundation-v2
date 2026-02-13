import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ChevronDown, Calendar, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FadeIn } from '../components/FadeIn';
import { NEWS_ITEMS } from '../data/news';

export function News() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (filterRef.current && !filterRef.current.contains(event.target as Node)) {
        setIsFilterOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const filteredNews = activeFilter === "All" 
    ? NEWS_ITEMS 
    : NEWS_ITEMS.filter(item => item.category === activeFilter);

  return (
    <div className="min-h-screen bg-[#EBF3F5] pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <FadeIn className="mb-16 text-center">
            <h1 className="text-6xl md:text-8xl font-black text-[#1A1A1A] mb-6">
                News & <span className="text-[#48B2A9]">Events</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 font-medium max-w-3xl mx-auto">
                Stories of impact, community updates, and upcoming opportunities to get involved.
            </p>
        </FadeIn>

        {/* Filter Bar */}
        <FadeIn delay={0.1} className="flex justify-center mb-12 relative z-20">
            <div className="relative" ref={filterRef}>
                <button 
                    onClick={() => setIsFilterOpen(!isFilterOpen)}
                    className="flex items-center gap-3 bg-white hover:bg-[#E8AB36] hover:text-white transition-colors duration-300 px-8 py-4 rounded-full font-bold text-[#1A1A1A] min-w-[240px] justify-between shadow-lg hover:shadow-xl"
                >
                    <span className="flex items-center gap-2">
                        <Filter className="w-5 h-5" />
                        Filter: {activeFilter}
                    </span>
                    <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isFilterOpen ? 'rotate-180' : ''}`} />
                </button>

                {isFilterOpen && (
                    <div className="absolute top-full left-0 right-0 mt-3 bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-200">
                        {["All", "News", "Events", "Impact Stories"].map((category) => (
                        <button
                            key={category}
                            onClick={() => {
                                setActiveFilter(category);
                                setIsFilterOpen(false);
                            }}
                            className={`w-full text-left px-8 py-4 font-bold transition-colors ${
                                activeFilter === category 
                                    ? 'bg-[#E8AB36] text-white' 
                                    : 'text-[#1A1A1A] hover:bg-gray-50'
                            }`}
                        >
                            {category}
                        </button>
                        ))}
                    </div>
                )}
            </div>
        </FadeIn>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             {filteredNews.map((item, idx) => (
                <FadeIn key={item.id} delay={idx * 0.1}>
                   <a 
                      href={`/news/${item.id}`} // Mock link to detail
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group bg-white rounded-[40px] overflow-hidden h-full flex flex-col hover:shadow-xl transition-all duration-500 block"
                   >
                      <div className="relative aspect-[4/3] overflow-hidden">
                         <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                         <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest text-[#1A1A1A]">
                            {item.category}
                         </div>
                         <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <span className="bg-white text-black px-6 py-2 rounded-full font-bold uppercase text-sm tracking-widest transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                Read Story
                            </span>
                         </div>
                      </div>
                      <div className="p-8 flex flex-col flex-grow">
                         <div className="flex items-center gap-2 text-[#C1272D] font-bold text-sm mb-3">
                            <Calendar className="w-4 h-4" />
                            <span>{item.date}</span>
                         </div>
                         <h3 className="text-2xl font-black text-[#1A1A1A] mb-3 leading-tight group-hover:text-[#48B2A9] transition-colors">
                            {item.title}
                         </h3>
                         <p className="text-gray-600 font-medium mb-6 line-clamp-3">
                            {item.excerpt}
                         </p>
                         <div className="mt-auto flex items-center gap-2 text-[#1A1A1A] font-bold uppercase tracking-widest text-sm hover:gap-4 transition-all group-hover:text-[#C1272D]">
                            Read More <ArrowRight className="w-4 h-4" />
                         </div>
                      </div>
                   </a>
                </FadeIn>
             ))}
        </div>
      </div>
    </div>
  );
}