import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { ArrowRight, CheckCircle2, Heart, Users, Leaf, Lightbulb, Menu, User, HandCoins, HeartHandshake, Sparkles, Star, Globe, Shield, Zap, ChevronDown, Calendar, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import CountUp from 'react-countup';
import { FadeIn } from '../components/FadeIn';

// --- ASSETS ---
const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1588712133121-05bf81cf3e47?auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1694286066815-4e17284d61ab?auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1632215863153-0dae7657d0a9?auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1607109792980-a507686ae731?auto=format&fit=crop&w=1920&q=80',
];

const PILLAR_IMAGES = [
  "https://images.unsplash.com/photo-1744809482817-9a9d4fc280af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "https://images.unsplash.com/photo-1473605768212-7e1f2c756179?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "https://images.unsplash.com/photo-1688302529084-767fbc296565?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "https://images.unsplash.com/photo-1767479813249-8d8b9e212496?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "https://images.unsplash.com/photo-1653106520329-0cd3af731811?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
];

// --- DECORATIVE SHAPES ---
const TealCloud = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 60" className={className} fill="#48B2A9" xmlns="http://www.w3.org/2000/svg">
    <path d="M10,50 Q0,50 0,40 Q0,30 10,25 Q15,10 30,10 Q40,0 55,10 Q70,0 80,15 Q95,15 95,30 Q100,35 95,45 Q90,55 80,55 L10,55 Z" />
  </svg>
);

const RedStar = ({ className }: { className?: string }) => (
  null
);

const LoopedLine = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 300 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 80 C 10 20, 60 20, 60 80 C 60 140, 110 20, 110 80 C 110 140, 160 20, 160 80 C 160 140, 210 20, 210 80" stroke="black" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const OrangeBurst = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 50 50" className={className} fill="#E8AB36" xmlns="http://www.w3.org/2000/svg">
    <path d="M25 10 L28 20 L38 20 L30 26 L33 36 L25 30 L17 36 L20 26 L12 20 L22 20 Z" />
  </svg>
);

const TealHook = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" stroke="#48B2A9" strokeWidth="12" strokeLinecap="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 20 L20 60 C 20 85, 80 85, 80 60" />
  </svg>
);

const TealPixels = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 50 50" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="5" y="20" width="18" height="18" fill="#48B2A9" />
    <rect x="25" y="0" width="18" height="18" fill="#48B2A9" />
  </svg>
);

const ProgressBar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  return <motion.div className="fixed top-0 left-0 right-0 h-2 bg-[#C1272D] z-50 origin-left" style={{ scaleX }} />;
};

import { NEWS_ITEMS } from '../data/news';

export function Home() {
  // Use first 3 items for Home page preview
  const recentNews = NEWS_ITEMS.slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen font-sans bg-[#EBF3F5] text-[#1A1A1A] overflow-x-hidden selection:bg-[#E8AB36] selection:text-black">
      <ProgressBar />

      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center px-6 md:px-12 py-12 bg-[#EBF3F5]">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          
          <FadeIn direction="right" className="relative pt-12 pb-24">
            <div className="text-7xl font-serif font-black absolute -top-4 left-0 leading-none opacity-50">“</div>
            
            <div className="relative z-10">
              <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-[0.95] mb-4 text-black">
                Empowering <br />
                Communities. <br/>
                <span className="text-[#48B2A9]">Inspiring Change.</span>
                <RedStar className="inline-block w-12 h-12 md:w-16 md:h-16 ml-2 -mt-4 animate-spin-slow" />
              </h1>
              
              <TealCloud className="absolute -top-12 right-0 w-32 h-20 md:w-48 md:h-28 -z-10 rotate-12" />
            </div>

            <p className="font-sans text-gray-800 text-lg md:text-xl tracking-tight mt-6 font-medium">
              Born from Purpose, Nurtured by Family, Driven by Passion.
            </p>

            <div className="absolute bottom-0 left-0 w-full max-w-md pointer-events-none">
               <LoopedLine className="w-full h-24" />
               <OrangeBurst className="absolute top-2 left-12 w-12 h-12 animate-pulse" />
            </div>
          </FadeIn>

          <FadeIn direction="left" className="relative">
             <div className="grid grid-cols-2 gap-4">
                <div className="relative aspect-[4/5] bg-[#48B2A9] rounded-[32px] overflow-hidden group">
                  <img src={HERO_IMAGES[0]} alt="Diverse" className="w-full h-full object-cover mix-blend-normal group-hover:scale-110 transition-transform duration-500" />
                </div>
                
                <div className="relative aspect-[4/5] bg-[#E8AB36] rounded-[32px] overflow-hidden mt-12 group">
                   <img src={HERO_IMAGES[1]} alt="Diverse" className="w-full h-full object-cover mix-blend-normal group-hover:scale-110 transition-transform duration-500" />
                </div>

                <div className="relative aspect-[4/5] bg-[#C1272D] rounded-[32px] overflow-hidden -mt-12 group">
                   <img src={HERO_IMAGES[2]} alt="Diverse" className="w-full h-full object-cover mix-blend-normal group-hover:scale-110 transition-transform duration-500" />
                </div>

                <div className="relative aspect-[4/5] bg-[#48B2A9] rounded-[32px] overflow-hidden group">
                   <img src={HERO_IMAGES[3]} alt="Diverse" className="w-full h-full object-cover mix-blend-normal group-hover:scale-110 transition-transform duration-500" />
                   <TealHook className="absolute -bottom-8 -right-8 w-24 h-24" />
                </div>
             </div>
          </FadeIn>

        </div>
      </section>

      {/* ORIGIN STORY SECTION */}
      

      {/* PHILOSOPHY SECTION */}
      <section className="py-24 px-6 md:px-12 bg-[#EBF3F5] relative overflow-hidden" id="philosophy">
         <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-40 rounded-bl-full pointer-events-none"></div>
         
         <div className="max-w-7xl mx-auto relative z-10">
            <FadeIn className="text-center mb-16">
               <h2 className="text-5xl md:text-7xl font-black text-[#1A1A1A] mb-6">Our Philosophy</h2>
               <p className="text-xl md:text-2xl font-bold text-[#1A1A1A]/80 max-w-3xl mx-auto">
                  At Alfeco Foundation, we believe that progress thrives where people are empowered and purpose meets compassion.
               </p>
            </FadeIn>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
               {/* Left Column - Tall Card */}
               <FadeIn delay={0.1} className="h-full">
                  <div className="h-full bg-white rounded-[40px] p-8 md:p-10 flex flex-col justify-between relative overflow-hidden group min-h-[400px]">
                     <div className="relative z-10">
                        <div className="flex justify-between items-start mb-8">
                           <Users className="w-12 h-12 text-[#48B2A9] group-hover:scale-110 transition-transform duration-500" />
                           <ArrowRight className="w-8 h-8 text-[#1A1A1A] -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                        </div>
                        <h3 className="text-4xl font-black text-[#1A1A1A] mb-6">Inclusivity</h3>
                        <p className="text-gray-600 leading-relaxed text-lg font-medium">
                           Every voice matters. Every dream deserves a chance. We build environments where diversity is not just welcomed, but celebrated as our greatest strength.
                        </p>
                     </div>
                     <Users className="w-64 h-64 text-[#48B2A9]/10 absolute -right-12 -bottom-24 rotate-12 group-hover:rotate-0 transition-transform duration-500 pointer-events-none" />
                  </div>
               </FadeIn>

               {/* Right Column - Grid Mix */}
               <div className="lg:col-span-2 flex flex-col gap-6">
                  {/* Top Wide Card - Orange */}
                  <FadeIn delay={0.2}>
                     <div className="bg-[#E8AB36] rounded-[40px] p-8 md:p-10 flex flex-col justify-between relative overflow-hidden group min-h-[240px]">
                        <div className="flex justify-between items-start w-full relative z-10 mb-4">
                           <Shield className="w-10 h-10 text-[#1A1A1A] group-hover:scale-110 transition-transform duration-500" />
                           <ArrowRight className="w-8 h-8 text-[#1A1A1A] -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                        </div>
                        <div className="relative z-10 max-w-lg">
                           <h3 className="text-3xl md:text-4xl font-black text-[#1A1A1A] mb-4">Integrity</h3>
                           <p className="text-[#1A1A1A]/80 text-lg font-bold">Doing right, even when unseen. Building trust through transparency.</p>
                        </div>
                        <Shield className="w-64 h-64 text-white/20 absolute -right-12 -bottom-24 rotate-12 group-hover:rotate-0 transition-transform duration-500 pointer-events-none" />
                     </div>
                  </FadeIn>

                  {/* Middle Row - Split */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     {/* Innovation - White */}
                     <FadeIn delay={0.3}>
                        <div className="bg-white rounded-[40px] p-8 flex flex-col justify-between h-full group relative overflow-hidden min-h-[240px]">
                           <div className="relative z-10">
                              <div className="flex justify-between items-start mb-4">
                                 <Lightbulb className="w-10 h-10 text-[#E8AB36] group-hover:scale-110 transition-transform duration-500" />
                                 <ArrowRight className="w-8 h-8 text-[#1A1A1A] -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                              </div>
                              <h3 className="text-2xl font-black text-[#1A1A1A] mb-2 mx-[0px] mt-[0px] mb-[8px]">Innovation</h3>
                           </div>
                           <p className="text-gray-500 font-medium text-sm relative z-10">Reimagining solutions for tomorrow's challenges.</p>
                           <Lightbulb className="w-48 h-48 text-[#E8AB36]/10 absolute -right-8 -bottom-12 rotate-12 group-hover:rotate-0 transition-transform duration-500 pointer-events-none" />
                        </div>
                     </FadeIn>

                     {/* Empowerment - Teal */}
                     <FadeIn delay={0.4}>
                        <div className="bg-[#48B2A9] rounded-[40px] p-8 flex flex-col justify-between h-full group relative overflow-hidden min-h-[240px]">
                           <div className="relative z-10">
                              <div className="flex justify-between items-start mb-4">
                                 <Zap className="w-10 h-10 text-white group-hover:scale-110 transition-transform duration-500" />
                                 <ArrowRight className="w-8 h-8 text-white/70 -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                              </div>
                              <h3 className="text-2xl font-black text-white mb-2">Empowerment</h3>
                           </div>
                           <p className="text-white/90 font-bold text-sm relative z-10">Enabling individuals and communities to stand tall.</p>
                           <Zap className="w-48 h-48 text-white/20 absolute -right-8 -bottom-12 rotate-12 group-hover:rotate-0 transition-transform duration-500 pointer-events-none" />
                        </div>
                     </FadeIn>
                  </div>

                  {/* Bottom Wide Card - Black */}
                  <FadeIn delay={0.5}>
                     <div className="bg-[#1A1A1A] rounded-[40px] p-8 md:p-10 flex flex-col justify-between relative overflow-hidden group text-white min-h-[240px]">
                        <div className="flex justify-between items-start w-full relative z-10 mb-4">
                           <Leaf className="w-10 h-10 text-[#48B2A9] group-hover:scale-110 transition-transform duration-500" />
                           <ArrowRight className="w-8 h-8 text-[#48B2A9] -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                        </div>
                        <div className="relative z-10 max-w-lg">
                           <h3 className="text-3xl font-black mb-4">Sustainability</h3>
                           <p className="text-white/60 text-lg">Protecting our environment as we grow. Ensuring a greener future for all generations.</p>
                        </div>
                        <Leaf className="w-64 h-64 text-[#48B2A9]/20 absolute -right-12 -bottom-24 rotate-12 group-hover:rotate-0 transition-transform duration-500 pointer-events-none" />
                     </div>
                  </FadeIn>
               </div>
            </div>
         </div>
      </section>

      {/* VISION & MISSION SECTION */}
      <section className="py-24 px-6 md:px-12 bg-[#EBF3F5] relative overflow-hidden">
         <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* VISION */}
            <FadeIn direction="right" className="bg-white rounded-[40px] p-8 md:p-12 border border-gray-100 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-[#48B2A9] opacity-10 rounded-bl-full"></div>
               <h3 className="text-sm font-bold uppercase tracking-widest text-[#48B2A9] mb-4">Our Vision</h3>
               <h2 className="text-4xl md:text-5xl font-black text-[#1A1A1A] mb-6 leading-tight">Growth Through Development</h2>
               <div className="space-y-4 text-gray-700">
                  <p>
                     At the Alfeco Foundation, our vision — Growth Through Development — is rooted in passion, partnership and people. We believe true growth is not measured only in numbers, but in lives strengthened, leaders nurtured and communities uplifted.
                  </p>
                  <p>
                     Through education, empowerment and environmental stewardship, we create pathways where individuals are supported to grow with confidence, dignity and purpose. By working hand in hand with communities, partners and changemakers, we foster collaboration that unlocks potential and builds leadership at every level.
                  </p>
               </div>
            </FadeIn>

            {/* MISSION */}
            <FadeIn direction="left" className="bg-[#1A1A1A] rounded-[40px] p-8 md:p-12 text-white relative overflow-hidden">
               <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#C1272D] opacity-20 rounded-tr-full"></div>
               <h3 className="text-sm font-bold uppercase tracking-widest text-[#E8AB36] mb-4">Our Mission</h3>
               <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">The Impossible Done Simply</h2>
               <div className="space-y-4 text-white/80">
                  <p>
                     At the Alfeco Foundation, our mission is to turn purpose into action — empowering communities through compassion, collaboration and practical solutions that create lasting impact.
                  </p>
                  <p>
                     Guided by our belief that “the impossible can be done simply,” we approach every challenge with humility, determination and a positive mindset. We exist to support people, develop leadership skills, inspire confidence and create opportunities that allow individuals and communities to rise.
                  </p>
               </div>
            </FadeIn>
         </div>
      </section>

      {/* PILLARS */}
      <section className="py-32 px-6 md:px-12 bg-[#EBF3F5] relative" id="pillars">
         <div className="max-w-7xl mx-auto relative">
            <FadeIn direction="up" className="flex flex-col md:flex-row justify-between items-end mb-16 relative z-10">
               <div className="relative">
                  <h2 className="text-5xl md:text-7xl font-black text-[#1A1A1A] relative z-10 leading-none">
                     Our <span className="italic">Pillars</span>
                  </h2>
                  <RedStar className="absolute -top-10 -right-12 w-20 h-20 animate-spin-slow hidden md:block" />
               </div>
               <div className="flex items-center gap-3 mt-8 md:mt-0 bg-white border-2 border-[#1A1A1A] px-6 py-2 rounded-full">
                  
                  <p className="text-lg font-bold uppercase tracking-widest text-[#1A1A1A]">
                     Anchored in Impact
                  </p>
               </div>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[280px]">
               {[
                 { title: "Education & Development", img: PILLAR_IMAGES[0], color: "#48B2A9", desc: "Empowering minds through quality education, skills development and mentorship.", icon: Lightbulb },
                 { title: "Food Security", img: PILLAR_IMAGES[1], color: "#E8AB36", desc: "Sustainable agriculture, nutrition programmes and food initiatives.", icon: Leaf },
                 { title: "Women & Youth", img: PILLAR_IMAGES[2], color: "#C1272D", desc: "Supporting entrepreneurship, leadership development and financial inclusion.", icon: Users },
                 { title: "Conservation", img: PILLAR_IMAGES[3], color: "#48B2A9", desc: "Protecting our planet through renewable energy and green manufacturing.", icon: Leaf },
                 { title: "Alfeco Aid", img: PILLAR_IMAGES[4], color: "#E8AB36", desc: "Rapid response and disaster relief.", icon: Heart },
                 { title: "Social Support", img: PILLAR_IMAGES[5], color: "#C1272D", desc: "Uplifting vulnerable populations and bridging the gap.", icon: HandCoins },
               ].map((pillar, idx) => {
                  const isTall = idx === 0;
                  const isWide = idx === 3 || idx === 5;
                  const gridClass = isTall ? "md:row-span-2" : isWide ? "md:col-span-2" : "";
                  
                  return (
                     <FadeIn 
                        key={idx}
                        delay={idx * 0.1}
                        className={`group relative rounded-[40px] overflow-hidden ${gridClass}`}
                     >
                        {isTall && (
                           <div className="h-full w-full relative">
                              <img src={pillar.img} alt={pillar.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90" />
                              <div className="absolute top-6 left-6 bg-white/20 backdrop-blur-md border border-white/30 p-3 rounded-full text-white">
                                 <pillar.icon className="w-6 h-6" />
                              </div>
                              <div className="absolute bottom-0 left-0 p-8 text-white">
                                 <h3 className="text-4xl font-black mb-4 leading-tight">{pillar.title}</h3>
                                 <p className="text-white/90 text-lg leading-relaxed mb-6">{pillar.desc}</p>
                                 <Link to="/impact" className="inline-block bg-white text-black font-bold py-3 px-8 rounded-full hover:bg-[#E8AB36] transition-colors">
                                    Explore
                                 </Link>
                              </div>
                           </div>
                        )}

                        {!isTall && !isWide && (
                           <div className="h-full w-full p-8 flex flex-col justify-between relative overflow-hidden" style={{ backgroundColor: pillar.color }}>
                              <div className="absolute -right-6 -bottom-12 text-black opacity-10 transform -rotate-12 group-hover:scale-110 group-hover:rotate-0 transition-all duration-700 pointer-events-none">
                                 <pillar.icon className="w-64 h-64" strokeWidth={1.5} />
                              </div>
                              <div className="relative z-10 flex w-full justify-end">
                                 <ArrowRight className="text-white w-8 h-8 -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                              </div>
                              <div className="relative z-10 mt-auto transition-transform duration-500 group-hover:-translate-y-2">
                                 <h3 className="text-3xl font-black text-white mb-2 tracking-tight">{pillar.title}</h3>
                                 <p className="text-white font-bold leading-tight max-w-[90%] opacity-90">{pillar.desc}</p>
                              </div>
                           </div>
                        )}

                        {isWide && (
                           <div className={`h-full w-full flex flex-col ${idx === 5 ? 'md:flex-row-reverse' : 'md:flex-row'} bg-[#FFF] relative overflow-hidden border-2 border-[#1A1A1A]/5`}>
                              <div className="md:w-1/2 h-full relative overflow-hidden">
                                 <div className={`absolute inset-0 opacity-20`} style={{ backgroundColor: pillar.color }}></div>
                                 <img src={pillar.img} alt={pillar.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                              </div>
                              <div className="p-8 flex flex-col justify-center md:w-1/2 z-10 relative">
                                 <h3 className="text-3xl font-black text-[#1A1A1A] mb-4">{pillar.title}</h3>
                                 <p className="text-gray-600 mb-6">{pillar.desc}</p>
                                 <Link to="/impact" className="text-sm font-bold uppercase tracking-widest underline decoration-2 underline-offset-4 hover:text-[#C1272D] transition-colors self-start">
                                    Read More
                                 </Link>
                              </div>
                           </div>
                        )}
                     </FadeIn>
                  );
               })}
            </div>
         </div>
      </section>

      {/* IMPACT STATS */}
      <section className="py-32 bg-[#1A1A1A] text-white px-6 md:px-12 relative overflow-hidden rounded-t-[60px] -mt-16">
        <div className="absolute -left-32 top-1/2 w-96 h-96 rounded-full bg-white opacity-10"></div>
        
        <FadeIn className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pt-8">
            {[
              { icon: User, color: "bg-[#E8AB36]", number: "232K", label: "Lives Impacted" },
              { icon: HandCoins, color: "bg-[#C1272D]", number: "99M+", label: "Donations Raised" },
              { icon: HeartHandshake, color: "bg-[#48B2A9]", number: "132K", label: "Volunteers" },
              { icon: Users, color: "bg-[#7E8083]", number: "35K+", label: "Community Partners" },
            ].map((stat, index) => {
              const num = parseInt(stat.number.replace(/[^0-9]/g, ""), 10);
              const suffix = stat.number.replace(/[0-9]/g, "");
              const Icon = stat.icon;
              
              return (
                <div key={stat.label} className="flex items-center gap-4 group">
                  <div className={`w-16 h-16 rounded-full ${stat.color} flex items-center justify-center shrink-0 border-2 border-white group-hover:scale-110 transition-transform`}>
                    <Icon className="text-white w-8 h-8" />
                  </div>
                  <div className="h-12 w-px bg-white/20"></div>
                  <div className="flex flex-col">
                    <div className="text-3xl font-bold text-[#EBF3F5]">
                      <CountUp 
                        end={num} 
                        duration={2.5} 
                        suffix={suffix} 
                        separator="," 
                        enableScrollSpy 
                        scrollSpyOnce 
                      />
                    </div>
                    <div className="text-sm font-medium text-white/60">{stat.label}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </FadeIn>
      </section>

      {/* NEWS & EVENTS */}
      

      {/* CTA SECTION */}
      <section className="py-32 px-6 md:px-12 bg-[#C1272D] text-white text-center relative overflow-hidden rounded-t-[60px] -mt-16">
        <div className="absolute top-10 left-10 w-48 h-24 text-white opacity-20">
           <svg viewBox="0 0 200 60" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round">
             <path d="M10 30 C 40 10, 60 50, 90 30 C 120 10, 140 50, 170 30" />
           </svg>
        </div>
        
        <FadeIn direction="up" className="max-w-3xl mx-auto relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold mb-12">Ready to make a difference?</h2>
          <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
            
            <Link 
              to="/contact" 
              className="inline-block bg-transparent text-white font-bold py-5 px-14 uppercase tracking-widest border-2 border-white min-w-[200px] rounded-full transition-all duration-300 hover:bg-white hover:text-[#C1272D] hover:scale-105"
            >
              Donate Now
            </Link>

            <Link 
              to="/contact" 
              className="inline-block bg-transparent text-white font-bold py-5 px-14 uppercase tracking-widest border-2 border-white min-w-[200px] rounded-full transition-all duration-300 hover:bg-white hover:text-[#C1272D] hover:scale-105"
            >
              Volunteer
            </Link>
          </div>
        </FadeIn>
      </section>

      {/* FOOTER */}
      
    </div>
  );
}