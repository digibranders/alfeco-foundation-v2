import { Link } from 'react-router';
import { ArrowRight, Users, Shield, Lightbulb, Zap, Leaf, Heart, HandCoins, Sparkles, Star } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';

const PILLAR_IMAGES = [
  "https://images.unsplash.com/photo-1744809482817-9a9d4fc280af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "https://images.unsplash.com/photo-1473605768212-7e1f2c756179?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "https://images.unsplash.com/photo-1688302529084-767fbc296565?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "https://images.unsplash.com/photo-1767479813249-8d8b9e212496?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "https://images.unsplash.com/photo-1653106520329-0cd3af731811?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
];

export function Pillars() {
  return (
    <div className="flex flex-col min-h-screen font-sans bg-[#EBF3F5] text-[#1A1A1A] pt-12">
      
       {/* PHILOSOPHY SECTION */}
       <section className="py-24 px-6 md:px-12 bg-[#EBF3F5] relative overflow-hidden" id="philosophy">
         <div className="absolute top-0 right-0 w-80 h-80 bg-[#E8AB36]/8 rounded-full -translate-y-1/2 pointer-events-none blur-2xl" />
         
         <div className="max-w-7xl mx-auto relative z-10">
            <FadeIn className="text-center mb-16">
               
               <h2 className="text-5xl md:text-7xl font-semibold text-[#1A1A1A] mb-6">Our Philosophy</h2>
               <p className="text-xl md:text-2xl font-bold text-[#1A1A1A]/60 max-w-3xl mx-auto">
                  At Alfeco Foundation, we believe that progress thrives where people are empowered and purpose meets compassion.
               </p>
            </FadeIn>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
               {/* Inclusivity */}
               <FadeIn delay={0.1} className="h-full">
                  <div className="h-full bg-white rounded-[40px] p-8 md:p-10 flex flex-col justify-between relative overflow-hidden group min-h-[400px] playful-card shadow-playful hover:shadow-playful-hover">
                     <div className="relative z-10">
                        <div className="flex justify-between items-start mb-8">
                           <div className="w-14 h-14 rounded-2xl bg-[#48B2A9]/10 flex items-center justify-center group-hover:bg-[#48B2A9] transition-all duration-500">
                              <Users className="w-7 h-7 text-[#48B2A9] group-hover:text-white transition-colors" />
                           </div>
                           <ArrowRight className="w-8 h-8 text-[#1A1A1A]/20 -rotate-45 group-hover:rotate-0 group-hover:text-[#48B2A9] transition-all duration-300" />
                        </div>
                        <h3 className="text-4xl font-semibold text-[#1A1A1A] mb-6">Inclusivity</h3>
                        <p className="text-gray-500 leading-relaxed text-lg font-medium">
                           Every voice matters. Every dream deserves a chance. We build environments where diversity is not just welcomed, but celebrated as our greatest strength.
                        </p>
                     </div>
                  </div>
               </FadeIn>

               <div className="lg:col-span-2 flex flex-col gap-6">
                  {/* Integrity */}
                  <FadeIn delay={0.2}>
                     <div className="bg-[#E8AB36] rounded-[40px] p-8 md:p-10 flex flex-col justify-between relative overflow-hidden group min-h-[240px] playful-card shadow-warm">
                        <div className="flex justify-between items-start w-full relative z-10 mb-4">
                           <div className="w-12 h-12 rounded-2xl bg-[#1A1A1A]/10 flex items-center justify-center">
                              <Shield className="w-6 h-6 text-[#1A1A1A]" />
                           </div>
                           <ArrowRight className="w-8 h-8 text-[#1A1A1A]/30 -rotate-45 group-hover:rotate-0 transition-all duration-300" />
                        </div>
                        <div className="relative z-10 max-w-lg">
                           <h3 className="text-3xl md:text-4xl font-semibold text-[#1A1A1A] mb-4">Integrity</h3>
                           <p className="text-[#1A1A1A]/70 text-lg font-bold">Doing right, even when unseen. Building trust through transparency.</p>
                        </div>
                     </div>
                  </FadeIn>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     {/* Innovation */}
                     <FadeIn delay={0.3}>
                        <div className="bg-white rounded-[40px] p-8 flex flex-col justify-between h-full group relative overflow-hidden min-h-[240px] playful-card shadow-playful hover:shadow-playful-hover">
                           <div className="relative z-10">
                              <div className="flex justify-between items-start mb-4">
                                 <div className="w-12 h-12 rounded-2xl bg-[#E8AB36]/10 flex items-center justify-center group-hover:bg-[#E8AB36] transition-all duration-500">
                                    <Lightbulb className="w-6 h-6 text-[#E8AB36] group-hover:text-white transition-colors" />
                                 </div>
                                 <ArrowRight className="w-8 h-8 text-[#1A1A1A]/20 -rotate-45 group-hover:rotate-0 group-hover:text-[#E8AB36] transition-all duration-300" />
                              </div>
                              <h3 className="text-2xl font-semibold text-[#1A1A1A] mb-2">Innovation</h3>
                           </div>
                           <p className="text-gray-400 font-medium text-sm relative z-10">Reimagining solutions for today's and tomorrow's challenges.</p>
                        </div>
                     </FadeIn>

                     {/* Empowerment */}
                     <FadeIn delay={0.4}>
                        <div className="bg-[#48B2A9] rounded-[40px] p-8 flex flex-col justify-between h-full group relative overflow-hidden min-h-[240px] playful-card">
                           <div className="relative z-10">
                              <div className="flex justify-between items-start mb-4">
                                 <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
                                    <Zap className="w-6 h-6 text-white" />
                                 </div>
                                 <ArrowRight className="w-8 h-8 text-white/40 -rotate-45 group-hover:rotate-0 transition-all duration-300" />
                              </div>
                              <h3 className="text-2xl font-semibold text-white mb-2">Empowerment</h3>
                           </div>
                           <p className="text-white/80 font-bold text-sm relative z-10">Enabling individuals and communities to stand tall.</p>
                        </div>
                     </FadeIn>
                  </div>

                  {/* Sustainability */}
                  <FadeIn delay={0.5}>
                     <div className="bg-[#1A1A1A] rounded-[40px] p-8 md:p-10 flex flex-col justify-between relative overflow-hidden group text-white min-h-[240px] playful-card">
                        <div className="flex justify-between items-start w-full relative z-10 mb-4">
                           <div className="w-12 h-12 rounded-2xl bg-[#48B2A9]/20 flex items-center justify-center">
                              <Leaf className="w-6 h-6 text-[#48B2A9]" />
                           </div>
                           <ArrowRight className="w-8 h-8 text-[#48B2A9]/40 -rotate-45 group-hover:rotate-0 group-hover:text-[#48B2A9] transition-all duration-300" />
                        </div>
                        <div className="relative z-10 max-w-lg">
                           <h3 className="text-3xl font-semibold mb-4">Sustainability</h3>
                           <p className="text-white/50 text-lg">Protecting our environment as we grow.</p>
                        </div>
                     </div>
                  </FadeIn>
               </div>
            </div>
         </div>
      </section>

      {/* PILLARS GRID */}
      <section className="py-24 px-6 md:px-12 bg-[#EBF3F5] relative" id="pillars">
         <div className="max-w-7xl mx-auto relative">
            <FadeIn direction="up" className="flex flex-col md:flex-row justify-between items-end mb-16 relative z-10">
               <div className="relative">
                  
                  <h2 className="text-5xl md:text-7xl font-semibold text-[#1A1A1A] relative z-10 leading-none">
                     Our Pillars
                  </h2>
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
                        className={`group relative rounded-[40px] overflow-hidden playful-card ${gridClass}`}
                     >
                        {isTall && (
                           <div className="h-full w-full relative">
                              <img src={pillar.img} alt={pillar.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                              <div className="absolute top-6 left-6 w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                                 <pillar.icon className="w-6 h-6" />
                              </div>
                              <div className="absolute bottom-0 left-0 p-8 text-white">
                                 <h3 className="text-4xl font-extrabold mb-4 leading-tight">{pillar.title}</h3>
                                 <p className="text-white/80 text-lg leading-relaxed mb-6">{pillar.desc}</p>
                              </div>
                           </div>
                        )}

                        {!isTall && !isWide && (
                           <div className="h-full w-full p-8 flex flex-col justify-between relative overflow-hidden" style={{ backgroundColor: pillar.color }}>
                              <div className="relative z-10 flex w-full justify-end">
                                 <ArrowRight className="text-white w-8 h-8 -rotate-45 group-hover:rotate-0 transition-all duration-300" />
                              </div>
                              <div className="relative z-10 mt-auto transition-transform duration-500 group-hover:-translate-y-2">
                                 <h3 className="text-3xl font-extrabold text-white mb-2 tracking-tight">{pillar.title}</h3>
                                 <p className="text-white/80 font-bold leading-tight max-w-[90%]">{pillar.desc}</p>
                              </div>
                           </div>
                        )}

                        {isWide && (
                           <div className={`h-full w-full flex flex-col ${idx === 5 ? 'md:flex-row-reverse' : 'md:flex-row'} bg-white relative overflow-hidden shadow-playful`}>
                              <div className="md:w-1/2 h-full relative overflow-hidden">
                                 <img src={pillar.img} alt={pillar.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                              </div>
                              <div className="p-8 flex flex-col justify-center md:w-1/2 z-10 relative">
                                 <h3 className="text-3xl font-extrabold text-[#1A1A1A] mb-4">{pillar.title}</h3>
                                 <p className="text-gray-500 mb-6">{pillar.desc}</p>
                              </div>
                           </div>
                        )}
                     </FadeIn>
                  );
               })}
            </div>
         </div>
      </section>
    </div>
  );
}