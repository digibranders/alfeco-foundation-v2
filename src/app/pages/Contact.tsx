import React from 'react';
import { Phone, MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FadeIn } from '../components/FadeIn';

// --- DECORATIVE SHAPES (Updated to Brand Colors) ---
// Brand Colors: Red #C1272D, Teal #48B2A9, Orange #E8AB36, Grey #7E8083

const RedStar = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 50 50" className={className} fill="#C1272D" xmlns="http://www.w3.org/2000/svg">
    <path d="M25 0 L31 19 L50 25 L31 31 L25 50 L19 31 L0 25 L19 19 Z" />
  </svg>
);

const TealCloud = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 60" className={className} fill="#48B2A9" xmlns="http://www.w3.org/2000/svg">
    <path d="M10,50 Q0,50 0,40 Q0,30 10,25 Q15,10 30,10 Q40,0 55,10 Q70,0 80,15 Q95,15 95,30 Q100,35 95,45 Q90,55 80,55 L10,55 Z" />
  </svg>
);

const OrangeBurst = ({ className }: { className?: string }) => (
   <svg viewBox="0 0 50 50" className={className} fill="#E8AB36" xmlns="http://www.w3.org/2000/svg">
     <path d="M25 10 L28 20 L38 20 L30 26 L33 36 L25 30 L17 36 L20 26 L12 20 L22 20 Z" />
   </svg>
 );

export function Contact() {
  return (
    <div className="min-h-screen bg-[#EBF3F5] text-[#1A1A1A] font-sans pt-24 pb-24 px-6 md:px-12 relative overflow-hidden">
      {/* Background Decor */}
      <TealCloud className="absolute top-20 right-[10%] w-32 h-20 opacity-50 -z-10 rotate-12" />
      <OrangeBurst className="absolute bottom-20 left-[5%] w-24 h-24 animate-spin-slow opacity-60 -z-10" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <FadeIn direction="down" className="flex flex-col md:flex-row justify-between items-end mb-16 relative">
          <div className="relative">
             <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-[0.95] text-black">
                Get In <br /> Touch
                <RedStar className="inline-block w-12 h-12 ml-4 -mt-8 animate-spin-slow" />
             </h1>
          </div>
          <p className="text-[#1A1A1A]/70 mt-6 md:mt-0 max-w-md text-right text-xl font-medium font-sans pl-6">
            We'd love to hear from you. Questions, volunteering, or just saying hello.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Contact Info Card */}
          <div className="lg:col-span-4 flex flex-col gap-6">
             <FadeIn delay={0.1} direction="right">
               <div className="bg-[#48B2A9] rounded-[32px] p-8 text-white relative overflow-hidden group hover:-translate-y-2 transition-transform duration-500">
                  <div className="absolute top-0 right-0 p-8 opacity-20 transform rotate-12 group-hover:rotate-0 transition-transform duration-500">
                     <MapPin className="w-24 h-24" />
                  </div>
                  <h3 className="text-sm font-bold uppercase tracking-widest mb-4 text-white/80">Visit Us</h3>
                  <p className="text-2xl font-black leading-tight relative z-10">
                     123 Alfeco Way,<br />
                     Industrial Park,<br />
                     Johannesburg
                  </p>
               </div>
             </FadeIn>

             <FadeIn delay={0.2} direction="right">
               <div className="bg-[#E8AB36] rounded-[32px] p-8 text-[#1A1A1A] relative overflow-hidden group hover:-translate-y-2 transition-transform duration-500">
                  <div className="absolute top-0 right-0 p-8 opacity-10 transform -rotate-12 group-hover:rotate-0 transition-transform duration-500">
                     <Phone className="w-24 h-24" />
                  </div>
                  <h3 className="text-sm font-bold uppercase tracking-widest mb-4 text-[#1A1A1A]/60">Contact</h3>
                  <div className="space-y-2 relative z-10">
                     <p className="text-xl font-black hover:underline decoration-2 underline-offset-2 cursor-pointer">
                        +27 11 123 4567
                     </p>
                     <p className="text-xl font-black hover:underline decoration-2 underline-offset-2 cursor-pointer break-all">
                        info@alfecofoundation.org
                     </p>
                  </div>
               </div>
             </FadeIn>

             <FadeIn delay={0.3} direction="right">
               <div className="bg-white rounded-[32px] p-8 border-2 border-[#1A1A1A]/5">
                 <h3 className="text-sm font-bold uppercase tracking-widest mb-6 text-[#C1272D]">Follow Us</h3>
                 <div className="flex gap-4">
                    {['Facebook', 'LinkedIn', 'Instagram'].map((social) => (
                       <a key={social} href="#" className="text-[#1A1A1A] hover:text-[#C1272D] transition-all hover:scale-110 p-2" aria-label={social}>
                          {social === 'Facebook' && (
                             <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                             </svg>
                          )}
                          {social === 'LinkedIn' && (
                             <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                                <rect x="2" y="9" width="4" height="12"></rect>
                                <circle cx="4" cy="4" r="2"></circle>
                             </svg>
                          )}
                          {social === 'Instagram' && (
                             <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
                             </svg>
                          )}
                       </a>
                    ))}
                 </div>
               </div>
             </FadeIn>
          </div>

          {/* Contact Form Card */}
          <div className="lg:col-span-8">
            <FadeIn delay={0.2} direction="left" className="h-full">
              <div className="bg-white rounded-[40px] p-8 md:p-12 border-2 border-[#1A1A1A]/5 h-full relative overflow-hidden">
                 {/* Decorative Circle */}
                 <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#C1272D]/5 rounded-full pointer-events-none"></div>

                 <h2 className="text-3xl font-black mb-8 relative z-10">Send us a message</h2>

                 <form className="space-y-8 relative z-10">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     <div className="group">
                       <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2 ml-4">First Name</label>
                       <input type="text" className="w-full bg-[#F5F5F5] rounded-full px-6 py-4 text-lg font-bold focus:bg-white focus:ring-2 focus:ring-[#C1272D] outline-none transition-all placeholder:font-normal" placeholder="John" />
                     </div>
                     <div className="group">
                       <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2 ml-4">Last Name</label>
                       <input type="text" className="w-full bg-[#F5F5F5] rounded-full px-6 py-4 text-lg font-bold focus:bg-white focus:ring-2 focus:ring-[#C1272D] outline-none transition-all placeholder:font-normal" placeholder="Doe" />
                     </div>
                   </div>
                   
                   <div className="group">
                     <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2 ml-4">Email Address</label>
                     <input type="email" className="w-full bg-[#F5F5F5] rounded-full px-6 py-4 text-lg font-bold focus:bg-white focus:ring-2 focus:ring-[#C1272D] outline-none transition-all placeholder:font-normal" placeholder="john@example.com" />
                   </div>
     
                   <div className="group">
                     <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2 ml-4">Message</label>
                     <textarea rows={4} className="w-full bg-[#F5F5F5] rounded-[32px] px-6 py-4 text-lg font-bold focus:bg-white focus:ring-2 focus:ring-[#C1272D] outline-none transition-all resize-none placeholder:font-normal" placeholder="How can we help?"></textarea>
                   </div>
     
                   <button type="submit" className="bg-[#1A1A1A] text-white font-bold py-4 px-10 rounded-full uppercase tracking-widest hover:bg-[#C1272D] transition-colors flex items-center gap-3 group translate-y-0 hover:-translate-y-1">
                     Send Message <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                   </button>
                 </form>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </div>
  );
}